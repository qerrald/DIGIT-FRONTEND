<?php

namespace App\Http\Controllers;

use App\Support\DigitScope;
use Illuminate\Support\Facades\Auth;

class PageController extends Controller
{
    public function landing()
    {
        $user = Auth::user();
        $authDest = ($user && $user->status === 'active')
            ? ($user->must_change_password ? '/ubah-sandi' : DigitScope::homeFor((int) $user->role_id))
            : null;

        return view('pages.index', ['authDest' => $authDest]);
    }

    public function login()
    {
        $user = Auth::user();
        if ($user && $user->status === 'active') {
            return redirect($user->must_change_password ? '/ubah-sandi' : DigitScope::homeFor((int) $user->role_id));
        }

        return view('pages.login');
    }

    public function register()
    {
        $user = Auth::user();
        if ($user && $user->status === 'active') {
            return redirect($user->must_change_password ? '/ubah-sandi' : DigitScope::homeFor((int) $user->role_id));
        }

        return view('pages.daftar');
    }

    public function show(string $view)
    {
        $user = Auth::user();

        return view('pages.' . $view, [
            'bootstrapJson' => DigitScope::bootstrap($user),
        ]);
    }
}
