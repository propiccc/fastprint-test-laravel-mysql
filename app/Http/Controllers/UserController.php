<?php

namespace App\Http\Controllers;

use Exception;
use App\Models\User;
use App\Helpers\RestApi;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Validator;

class UserController extends Controller
{
    public function Get(Request $request)
    {
        try {
            $data = User::query();
            if (!empty($request['search'])) {
                $data = $data->where('name', 'LIKE', '%' . $request['search'] . '%')
                    ->orWhere('email', 'LIKE', '%' . $request['search'] . '%');
            }
            $data = $data->orderBy(isset($request['order']) && !empty($request['order']) ? $request['order'] : 'created_at', isset($request['direction']) ? $request['direction'] : 'desc')->paginate(!empty($request["limit"]) ? $request["limit"] : 10);
            return RestApi::success($data, 200);
        } catch (Exception $exception) {
            return RestApi::error($exception->getMessage() .  'Line : ' . $exception->getLine());
        }
    }

    public function Store(Request $request)
    {

        $messageSet = [];
        $validation = Validator::make($request->all(), [
            'username' => ['required', 'string', 'min:4', 'unique:users,name'],
            'email' => ['required', 'email', 'unique:users,email'],
            'password' => ['required', 'confirmed']
        ], $messageSet);

        if ($validation->fails()) {
            return RestApi::error('Validation Error', 422, $validation->errors()->messages());
        }

        $FormData = $validation->validate();
        DB::beginTransaction();
        try {
            $data = User::create([
                'name' => $FormData['username'],
                'email' => $FormData['email'],
                'password' => Hash::make($FormData['password'])
            ]);

            DB::commit();
            return RestApi::success($data, 201, "Berhasil Di Create");
        } catch (Exception $exception) {
            DB::rollBack();
            return RestApi::error($exception->getMessage());
        }
    }

    public function Show($uuid)
    {
        DB::beginTransaction();
        try {
            $data = User::where('uuid', $uuid)->first();
            if (empty($data)) {
                return RestApi::error('Data Tidak Ada', 404);
            }
            return RestApi::success($data, 200);
        } catch (Exception $exception) {
            return RestApi::error($exception->getMessage());
        }
    }



    public function Update(Request $request, $uuid)
    {

        $data = User::where('uuid', $uuid)->first();
        if (empty($data)) {
            return RestApi::error('Tidak Ada Data', 404);
        }

        $messageSet = [];
        $validation = Validator::make($request->all(), [
            'username' => ['required', 'string', 'min:4', 'unique:users,name,' . $data->id],
            'email' => ['required', 'email', 'unique:users,email,' . $data->id],
            'password' => ['nullable', 'confirmed']
        ], $messageSet);

        if ($validation->fails()) {
            return RestApi::error('Validation Error', 422, $validation->errors()->messages());
        }

        $FormData = $validation->validate();


        DB::beginTransaction();
        try {

            $Upd = [
                'name' => $FormData['username'],
                'email' => $FormData['email'],
            ];

            if (!empty($FormData['password'])) {
                $Upd['password'] = Hash::make($FormData['password']);
            }

            $data->update($Upd);

            DB::commit();
            return RestApi::success($data, 200, "Berhasil Di Update");
        } catch (Exception $exception) {
            DB::rollBack();
            return RestApi::error($exception->getMessage());
        }
    }

    public function Destroy($uuid)
    {

        $data = User::where('uuid', $uuid)->first();
        if (empty($data)) {
            return RestApi::error('Tidak Ada Data');
        }

        DB::beginTransaction();
        try {
            $data->delete();
            DB::commit();
            return RestApi::success(null, 200, "Data Berhasil Di Delete");
        } catch (Exception $exception) {
            DB::rollBack();
            return RestApi::error($exception->getMessage());
        }
    }
}
