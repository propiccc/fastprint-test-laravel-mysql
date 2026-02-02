<?php

namespace App\Http\Controllers\Auth;

use App\Models\User;
use App\Helpers\RestApi;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use Spatie\Permission\Models\Role;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'username' => ['required', 'string', 'min:2'],
            'email' => ['required', 'email', 'min:4', 'unique:users,email'],
            'password' => ['required', 'confirmed'],
        ]);


        if ($validator->fails()) {
            return RestApi::error("Validation Errors", 422, [
                'errors' => $validator->errors()->messages()
            ]);
        }

        DB::beginTransaction();
        try {

            $data = User::create([
                'name' => $request->username,
                'email' => $request->email,
                'password' => Hash::make($request->password),
            ]);

            DB::commit();
            return RestApi::success($data, 201, 'Success');
        } catch (\Throwable $exception) {
            DB::rollBack();
            return RestApi::error($exception->getMessage(), 500);
        }
    }

    public function login(Request $request)
    {
        $messageSet = [];
        $validation = Validator::make($request->all(), [
            'username' => ['required', 'string', 'min:4'],
            'password' => ['required', 'min:1']
        ], $messageSet);

        if ($validation->fails()) {
            return RestApi::error('Validation Error', 422, $validation->errors()->messages());
        }

        try {
            $user = User::where('name', $request->username)
                ->orWhere('email', $request->username)
                ->first();

            if (!isset($user->id)) {
                return RestApi::error('Username/Email/Password, Anda Salah', 404);
            }

            if (isset($user->id) && Hash::check($request->password, $user->password)) {

                $success['token'] = $user->createToken('auth_token')->plainTextToken;
                $success['user'] = $user;

                return RestApi::success($success, 200);
            } else {
                return RestApi::error('Failed While Autorize !!!', 400);
            }
        } catch (\Throwable $exception) {
            return RestApi::error($exception->getMessage(), 500);
        }
    }

    public function checkUser()
    {
        return RestApi::success(['auth' => Auth::check(), 'user' => Auth::user()]);
    }

    public function logout(Request $request)
    {
        try {
            $user = $request->user();

            // If using token-based auth (Laravel Sanctum), revoke the current access token
            if ($user) {
                // If there's a current access token (sanctum), delete it
                if (method_exists($user, 'currentAccessToken') && $request->bearerToken()) {
                    $current = $user->currentAccessToken();
                    if ($current) {
                        $current->delete();
                    }
                } else {
                    // Fallback: delete all tokens for the user (optional)
                    if (method_exists($user, 'tokens')) {
                        $user->tokens()->delete();
                    }
                }
            }

            // Also log out of the session if applicable
            // Auth::logout();

            return RestApi::success(['message' => 'Successfully logged out'], 200);
        } catch (\Throwable $exception) {
            return RestApi::error($exception->getMessage(), 500);
        }
    }

    public function getPermission()
    {
        try {
            // $permissions = Auth::user()->permissions;
            $permissions = Auth::guard('api')->user()->getPermissionsViaRoles();
            return RestApi::success($permissions, 200, 'Permission Data');
        } catch (\Throwable $exception) {
            return RestApi::error($exception->getMessage(), $exception->getCode());
        }
    }
    public function getRole()
    {
        try {
            $roles = Auth::user()->roles;
            return RestApi::success($roles, 200, 'Permission Data');
        } catch (\Throwable $exception) {
            return RestApi::error($exception->getMessage(), $exception->getCode());
        }
    }
}
