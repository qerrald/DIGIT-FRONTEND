# 01 — Revisi ERD Database & UML Class Diagram (DIGIT — Gaya Referensi `CONTOH`)

> **Cara Impor ke draw.io:** **Arrange → Insert → Advanced → Mermaid...** → tempel salah satu blok kode `mermaid` di bawah ini → klik **Insert**.
>
> **Penyesuaian Gaya dari `CONTOH` (`ERD.pdf` & `LAPORAN PEMODELAN UML UMKM ASSISTANT.docx` — Gambar 2):**
> - **Tema warna monokrom akademik:** latar putih `#FFFFFF`, kotak tabel/kelas putih `#FFFFFF`, header & garis hitam `#000000`, teks hitam `#000000`.
> - **ERD (`ERD.pdf`):** nama tabel diawali kode Data Store (**`D1_ROLES`**, **`D1_USERS`**, ..., **`D7_STUDENT_REPORTS`**), indikator **`PK`**, **`FK`**, **`UK`** (UQ) dan penanda **`(N)`** untuk kolom nullable, disertai diagram kotak **Keterangan & Aturan Penting** terpisah agar bisa ditempatkan di pojok kiri atas kanvas draw.io persis seperti `ERD.pdf`.
> - **Class Diagram (`Gambar 2`):** memakai stereotype **`<<Entity D1>>`..`<<Entity D7>>`**, **`<<Role>>`** dengan relasi pewarisan (`<|--`) ke `User`, **`<<Service>>`** untuk middleware/scope/controller, penanda `PK`/`FK`/`UQ` pada atribut, serta multiplicity UML lengkap.

---

## 1A. ERD Database Relasional MySQL (`digit_tk` — 11 Tabel Bisnis / D1–D7)

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#FFFFFF', 'primaryTextColor': '#000000', 'primaryBorderColor': '#000000', 'lineColor': '#000000', 'secondaryColor': '#FFFFFF', 'tertiaryColor': '#FFFFFF', 'attributeBackgroundColorOdd': '#FFFFFF', 'attributeBackgroundColorEven': '#FFFFFF', 'background': '#FFFFFF', 'fontFamily': 'Arial, Helvetica, sans-serif'}}}%%
erDiagram
    D1_ROLES {
        tinyint role_id PK "1=Admin, 2=Guru, 3=Ortu, 4=Kepsek"
        varchar role_name "varchar(50)"
        varchar description "varchar(255)"
    }

    D1_USERS {
        bigint user_id PK
        tinyint role_id FK "Ref D1_ROLES (RESTRICT)"
        varchar full_name "varchar(120)"
        varchar username UK "varchar(60)"
        varchar email UK "varchar(120)"
        varchar password_hash "varchar(255) Bcrypt"
        enum status "pending|active|inactive|rejected"
        boolean must_change_password "default false"
        varchar teacher_class "varchar(30) kelas aktif Guru"
        tinyint failed_attempts "0..3"
        timestamp locked_until "(N) kunci 15 menit"
        timestamp created_at
        timestamp updated_at
    }

    D1_ADMINS {
        bigint admin_id PK
        bigint user_id FK,UK "Ref D1_USERS (CASCADE)"
        varchar nip "varchar(50)"
        varchar position "varchar(100)"
        timestamp created_at
        timestamp updated_at
    }

    D2_STUDENTS {
        bigint student_id PK
        varchar student_number UK "varchar(30) NIS unik"
        varchar full_name "varchar(120)"
        date birth_date
        enum gender "male|female"
        varchar class_name "varchar(30) TK A / TK B"
        enum status "active|inactive"
        varchar photo_url "varchar(255) <= 500 KB"
        timestamp created_at
        timestamp updated_at
    }

    D2_STUDENT_GUARDIANS {
        bigint student_id PK,FK "Ref D2_STUDENTS (CASCADE)"
        bigint user_id PK,FK "Ref D1_USERS (CASCADE)"
        enum relationship "father|mother|guardian"
        timestamp created_at
        timestamp updated_at
    }

    D3_DEVELOPMENT {
        bigint development_id PK
        bigint student_id FK "Ref D2_STUDENTS (RESTRICT)"
        bigint created_by FK "Ref D1_USERS (RESTRICT)"
        bigint verified_by FK "(N) Ref D1_USERS (SET NULL)"
        date record_date
        varchar development_aspect "varchar(40) 7 aspek baku"
        text assessment
        enum verification_status "pending|approved|revision"
        text revision_note "(N)"
        timestamp created_at
        timestamp updated_at
    }

    D4_ATTENDANCE {
        bigint attendance_id PK
        bigint student_id FK,UK "Ref D2_STUDENTS (RESTRICT)"
        bigint recorded_by FK "Ref D1_USERS (RESTRICT)"
        date attendance_date UK "Unik per student_id"
        enum attendance_status "present|excused|sick|absent"
        varchar notes "varchar(255)"
        timestamp created_at
        timestamp updated_at
    }

    D5_ACTIVITIES {
        bigint activity_id PK
        bigint created_by FK "Ref D1_USERS (RESTRICT)"
        varchar activity_name "varchar(150)"
        date activity_date
        text description "(N)"
        varchar class_name "varchar(30)"
        timestamp created_at
        timestamp updated_at
    }

    D6_PORTFOLIOS {
        bigint portfolio_id PK
        bigint activity_id FK "Ref D5_ACTIVITIES (RESTRICT)"
        bigint student_id FK "(N) XOR class_name (RESTRICT)"
        varchar class_name "(N) XOR student_id"
        bigint uploaded_by FK "Ref D1_USERS (RESTRICT)"
        bigint verified_by FK "(N) Ref D1_USERS (SET NULL)"
        varchar title "varchar(150)"
        text description "(N)"
        varchar file_path "varchar(255) /storage/portfolios/UUID"
        varchar file_name "varchar(180)"
        varchar file_type "image/jpeg|png|webp"
        int file_size "Maks 5 MB"
        timestamp uploaded_at
        enum verification_status "pending|approved|revision"
        text revision_note "(N)"
        timestamp created_at
        timestamp updated_at
    }

    D6_COMMENTS {
        bigint comment_id PK
        bigint portfolio_id FK "Ref D6_PORTFOLIOS (CASCADE)"
        bigint user_id FK "Ref D1_USERS (CASCADE)"
        bigint parent_id FK "(N) Ref D6_COMMENTS root (CASCADE)"
        varchar reply_to_name "varchar(120)"
        text body
        timestamp created_at
        timestamp updated_at
    }

    D7_STUDENT_REPORTS {
        bigint report_id PK
        bigint student_id FK,UK "Ref D2_STUDENTS (RESTRICT)"
        bigint teacher_id FK "Ref D1_USERS (RESTRICT)"
        bigint verified_by FK "(N) Ref D1_USERS (SET NULL)"
        varchar class_name "varchar(30)"
        varchar semester UK "Unik per student_id"
        enum status "draft|pending|approved|revision"
        json scores "Skor 1-10 untuk 7 aspek"
        json snapshot "Rekap data semester"
        text revision_note "(N)"
        timestamp submitted_at "(N)"
        timestamp verified_at "(N)"
        timestamp created_at
        timestamp updated_at
    }

    D1_ROLES ||--o{ D1_USERS : "role_id"
    D1_USERS ||--o| D1_ADMINS : "user_id"
    D1_USERS ||--o{ D2_STUDENT_GUARDIANS : "user_id"
    D2_STUDENTS ||--o{ D2_STUDENT_GUARDIANS : "student_id"
    D2_STUDENTS ||--o{ D3_DEVELOPMENT : "student_id"
    D1_USERS ||--o{ D3_DEVELOPMENT : "created_by / verified_by"
    D2_STUDENTS ||--o{ D4_ATTENDANCE : "student_id"
    D1_USERS ||--o{ D4_ATTENDANCE : "recorded_by"
    D1_USERS ||--o{ D5_ACTIVITIES : "created_by"
    D5_ACTIVITIES ||--o{ D6_PORTFOLIOS : "activity_id"
    D2_STUDENTS |o--o{ D6_PORTFOLIOS : "student_id (XOR)"
    D1_USERS ||--o{ D6_PORTFOLIOS : "uploaded_by / verified_by"
    D6_PORTFOLIOS ||--o{ D6_COMMENTS : "portfolio_id"
    D1_USERS ||--o{ D6_COMMENTS : "user_id"
    D6_COMMENTS |o--o{ D6_COMMENTS : "parent_id"
    D2_STUDENTS ||--o{ D7_STUDENT_REPORTS : "student_id"
    D1_USERS ||--o{ D7_STUDENT_REPORTS : "teacher_id / verified_by"
```

---

## 1B. Kotak Keterangan & Aturan Penting ERD *(Tempel di Pojok Kiri Atas Kanvas ERD draw.io seperti `ERD.pdf`)*

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#FFFFFF', 'primaryTextColor': '#000000', 'primaryBorderColor': '#000000', 'lineColor': '#000000', 'background': '#FFFFFF', 'fontFamily': 'Arial, Helvetica, sans-serif'}}}%%
flowchart TB
    classDef infoBox fill:#FFFFFF,stroke:#000000,stroke-width:1.5px,color:#000000,text-align:left

    Ket["<b>Keterangan</b><br/>PK = Primary Key<br/>FK = Foreign Key<br/>UK = Unique Key (UQ)<br/>(N) = Boleh kosong (NULL)<br/>|| = Tepat satu (1)<br/>|o = Nol atau satu (0..1)<br/>o{ = Nol atau banyak (0..*)"]:::infoBox

    Aturan["<b>Aturan Penting Database DIGIT</b><br/>1. 7 Data Store (D1-D7) terbagi menjadi 11 tabel fisik MySQL.<br/>2. D2_STUDENTS dilarang dihapus jika masih punya relasi di D3, D4, D6, atau D7.<br/>3. D4_ATTENDANCE unik per (student_id, attendance_date).<br/>4. D6_PORTFOLIOS wajib target XOR: tepat satu antara student_id ATAU class_name.<br/>5. Verifikasi D3, D6, dan D7 oleh Kepala Sekolah ketat hanya dari status PENDING.<br/>6. D7_STUDENT_REPORTS unik per (student_id, semester) berisi skor 1-10 & snapshot."]:::infoBox

    Ket ~~~ Aturan
```

---

## 2. UML Class Diagram Sistem DIGIT *(Gaya Monokrom + Stereotype `CONTOH` Gambar 2)*

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#FFFFFF', 'primaryTextColor': '#000000', 'primaryBorderColor': '#000000', 'lineColor': '#000000', 'secondaryColor': '#FFFFFF', 'tertiaryColor': '#FFFFFF', 'background': '#FFFFFF', 'fontFamily': 'Arial, Helvetica, sans-serif'}}}%%
classDiagram
    class User {
        <<Entity D1>>
        -int user_id PK
        -int role_id FK
        -string full_name
        -string username UQ
        -string email UQ
        -string password_hash
        -string status
        -bool must_change_password
        -string teacher_class
        -int failed_attempts
        -DateTime locked_until
        +login(string identifier, string password) JsonResponse
        +register(array data) JsonResponse
        +changePassword(string current, string baru) JsonResponse
        +isLocked() bool
    }

    class Admin {
        <<Role>>
        -int admin_id PK
        -int user_id FK
        -string nip
        -string position
        +storeAccount(array data) JsonResponse
        +updateAccount(int id, array data) JsonResponse
        +setStatus(int id, string status) JsonResponse
        +unlock(int id) JsonResponse
        +manageAllStudents(array data) JsonResponse
    }

    class Guru {
        <<Role>>
        +string teacher_class
        +setTeacherClass(string kelas) JsonResponse
        +manageClassStudents(array data) JsonResponse
        +recordAttendance(array data) JsonResponse
        +batchAttendance(array items) JsonResponse
        +saveDevelopment(array data) JsonResponse
        +manageActivitiesAndPortfolios(array data) JsonResponse
        +saveDraftAndSubmitClassReport(string semester) JsonResponse
    }

    class OrangTua {
        <<Role>>
        +string relationship
        +viewChildAttendance() array
        +viewApprovedDevelopment() array
        +viewApprovedPortfoliosAndComment(int portfolioId, string body) JsonResponse
        +viewAndPrintApprovedReport(string semester) array
    }

    class KepalaSekolah {
        <<Role>>
        +verifyDevelopment(int id, string decision, string note) JsonResponse
        +verifyPortfolio(int id, string decision, string note) JsonResponse
        +verifyStudentReport(int id, string decision, string note) JsonResponse
        +generateSchoolReport(string jenis, date dari, date sampai) string
    }

    class Student {
        <<Entity D2>>
        -int student_id PK
        -string student_number UQ
        -string full_name
        -Date birth_date
        -string gender
        -string class_name
        -string status
        -string photo_url
        +store(array data) JsonResponse
        +update(int id, array data) JsonResponse
        +destroy(int id) JsonResponse
    }

    class StudentGuardian {
        <<Entity D2>>
        -int student_id PK
        -int user_id PK
        -string relationship
        +linkGuardian(int studentId, int userId, string rel) void
    }

    class Development {
        <<Entity D3>>
        -int development_id PK
        -int student_id FK
        -int created_by FK
        -int verified_by FK
        -Date record_date
        -string development_aspect
        -string assessment
        -string verification_status
        -string revision_note
        +store(array data) JsonResponse
        +update(int id, array data) JsonResponse
        +verify(int id, string decision, string note) JsonResponse
    }

    class Attendance {
        <<Entity D4>>
        -int attendance_id PK
        -int student_id FK
        -int recorded_by FK
        -Date attendance_date
        -string attendance_status
        -string notes
        +store(array data) JsonResponse
        +update(int id, array data) JsonResponse
        +batch(Date date, array items) JsonResponse
    }

    class Activity {
        <<Entity D5>>
        -int activity_id PK
        -int created_by FK
        -string activity_name
        -Date activity_date
        -string description
        -string class_name
        +store(array data) JsonResponse
        +update(int id, array data) JsonResponse
    }

    class Portfolio {
        <<Entity D6>>
        -int portfolio_id PK
        -int activity_id FK
        -int student_id FK
        -string class_name
        -int uploaded_by FK
        -int verified_by FK
        -string title
        -string file_path
        -string file_type
        -int file_size
        -string verification_status
        -string revision_note
        +store(array data) JsonResponse
        +update(int id, array data) JsonResponse
        +destroy(int id) JsonResponse
        +verify(int id, string decision, string note) JsonResponse
    }

    class Comment {
        <<Entity D6>>
        -int comment_id PK
        -int portfolio_id FK
        -int user_id FK
        -int parent_id FK
        -string reply_to_name
        -string body
        +store(int portfolioId, string body, int parentId) JsonResponse
    }

    class StudentReport {
        <<Entity D7>>
        -int report_id PK
        -int student_id FK
        -int teacher_id FK
        -int verified_by FK
        -string class_name
        -string semester
        -string status
        -array scores
        -array snapshot
        -string revision_note
        +saveDraft(int studentId, string semester, array scores) JsonResponse
        +submitClass(string semester) JsonResponse
        +verify(int id, string decision, string note) JsonResponse
    }

    class DigitScopeService {
        <<Service 1.2 & 6.0>>
        +array ASPECTS
        +array HOME_ROUTES
        +homeFor(int roleId) string
        +childIds(User u) array
        +allowedStudentIds(User u) array
        +bootstrap(User u) array
        +deletePublicUrl(string url) void
    }

    User <|-- Admin
    User <|-- Guru
    User <|-- OrangTua
    User <|-- KepalaSekolah

    User "1" --> "0..*" StudentGuardian : menjadi wali
    Student "1" *-- "0..*" StudentGuardian : memiliki wali
    Student "1" --> "0..*" Development : memiliki catatan
    Student "1" --> "0..*" Attendance : memiliki absensi
    Activity "1" *-- "0..*" Portfolio : mengelompokkan karya
    Student "0..1" --> "0..*" Portfolio : target individu
    Portfolio "1" *-- "0..*" Comment : utas diskusi
    Comment "0..1" --> "0..*" Comment : membalas
    Student "1" --> "0..*" StudentReport : rapor semester

    DigitScopeService ..> User : filter peran
    DigitScopeService ..> Student : scope siswa
    DigitScopeService ..> Development : filter approved
    DigitScopeService ..> Portfolio : filter approved
    DigitScopeService ..> StudentReport : filter approved
```
