<?php

namespace App\Http\Controllers;

use Exception;
use App\Helpers\RestApi;
use App\Models\AccessMenu;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class AccessMenuController extends Controller
{
    protected $perm = [
        'get' => 'access-menu-get',
        'create' => 'access-menu-create',
        'update' => 'access-menu-update',
        'delete' => 'access-menu-delete',
    ];

    public function Get(Request $request)
    {
        if (!Auth::user()->can($this->perm['get'])) {
            return RestApi::error("no access", 403);
        }

        try {
            $data = AccessMenu::query();
            if (!empty($request['search'])) {
                $data = $data->where('name', 'LIKE', '%' . $request['search'] . '%')
                    ->orWhere('url', 'LIKE', '%' . $request['search'] . '%');
            }
            $data = $data->orderBy(isset($request['order']) && !empty($request['order']) ? $request['order'] : 'created_at', isset($request['direction']) ? $request['direction'] : 'desc')->paginate(!empty($request["limit"]) ? $request["limit"] : 10);
            return RestApi::success($data, 200);
        } catch (Exception $exception) {
            return RestApi::error($exception->getMessage() .  'Line : ' . $exception->getLine());
        }
    }

    public function Store(Request $request)
    {
        if (!Auth::user()->can($this->perm['create'])) {
            return RestApi::error("no access", 403);
        }

        $messageSet = [];

        // Dynamic validation based on type
        $rules = [
            'name' => ['required', 'min:4', 'unique:access_menus,name'],
            'active' => ['nullable', 'string'],
            'type' => ['required', 'string', 'in:head,menu'],
            'icon' => ['required', 'string'],
            'can' => ['nullable', 'string'],
            'parent' => ['nullable', 'integer', 'exists:access_menus,id'],
        ];

        // Add URL validation only if type is 'menu'
        if ($request->input('type') === 'menu') {
            $rules['url'] = ['required', 'string'];
        } else {
            $rules['url'] = ['nullable', 'string'];
        }

        $validation = Validator::make($request->all(), $rules, $messageSet);

        if ($validation->fails()) {
            return RestApi::error('Validation Error', 422, $validation->errors()->messages());
        }

        $validation = $validation->validated();
        DB::beginTransaction();
        try {

            if (!empty($validation['parent'])) {
                $parent = AccessMenu::where('id', $validation['parent'])->first();
                if ($parent && $parent->type == 'menu') {
                    $parent->update([
                        'type' => 'head'
                    ]);
                }
            }

            if ($validation['type'] == 'head') {
                $data = AccessMenu::create([
                    'name' => $validation['name'],
                    'url' => null,
                    'icon' => $validation['icon'],
                    'can' => null,
                    'active' => null,
                    'type' => 'head',
                    'parent_id' => isset($validation['parent']) && $validation['parent'] != 0 ? $validation['parent'] : 0,
                ]);
            } else {
                $data = AccessMenu::create([
                    'name' => $validation['name'],
                    'url' => $validation['url'],
                    'icon' => $validation['icon'],
                    'type' => 'menu',
                    'active' => $validation['active'] ?? null,
                    'can' => isset($validation['can']) && $validation['can'] != "public" ? $validation['can'] : null,
                    'parent_id' => isset($validation['parent']) && $validation['parent'] != 0 ? $validation['parent'] : 0,
                ]);
            }
            DB::commit();
            return RestApi::success($data, 201, "Berhasil Di Create");
        } catch (Exception $exception) {
            DB::rollBack();
            return RestApi::error($exception->getMessage());
        }
    }

    public function Show($uuid)
    {
        if (!Auth::user()->can($this->perm['update'])) {
            return RestApi::error("no access", 403);
        }

        try {
            $data = AccessMenu::where('uuid', $uuid)->first();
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
        if (!Auth::user()->can($this->perm['update'])) {
            return RestApi::error("no access", 403);
        }

        $data = AccessMenu::where('uuid', $uuid)->first();
        if (empty($data)) {
            return RestApi::error('Tidak Ada Data', 404);
        }

        $messageSet = [];

        // Dynamic validation based on type
        $rules = [
            'name' => ['required', 'min:4', 'unique:access_menus,name,' . $data->uuid . ',uuid'],
            'active' => ['nullable', 'string'],
            'type' => ['required', 'string', 'in:head,menu'],
            'icon' => ['required', 'string'],
            'can' => ['nullable', 'string'],
            'parent' => ['nullable', 'integer', 'exists:access_menus,id'],
        ];

        // Add URL validation only if type is 'menu'
        if ($request->input('type') === 'menu') {
            $rules['url'] = ['required', 'string'];
        } else {
            $rules['url'] = ['nullable', 'string'];
        }

        $validation = Validator::make($request->all(), $rules, $messageSet);

        if ($validation->fails()) {
            return RestApi::error('Validation Error', 422, $validation->errors()->messages());
        }

        $validated = $validation->validated();

        DB::beginTransaction();
        try {
            // Cek parent loop
            if (!empty($validated['parent'])) {
                $parent = AccessMenu::find($validated['parent']);
                if (!$parent) {
                    return RestApi::error('Parent not found', 404);
                }

                // Cek loop: parent tidak boleh diri sendiri atau anaknya
                if ($validated['parent'] == $data->id || $parent->parent_id == $data->id) {
                    return RestApi::error('Parent Cannot Same!', 400);
                }
            }

            // Update parent dulu jika perlu
            if (!empty($validated['parent'])) {
                $parent = AccessMenu::find($validated['parent']);
                if ($parent && $parent->type === 'menu') {
                    $parent->update(['type' => 'head']);
                }
            }

            // Update data menu
            if ($validated['type'] === 'head') {
                $data->update([
                    'name' => $validated['name'],
                    'url' => null,
                    'icon' => $validated['icon'],
                    'can' => null,
                    'active' => null,
                    'type' => 'head',
                    'parent_id' => $validated['parent'] ?? 0,
                ]);
            } else {
                $data->update([
                    'name' => $validated['name'],
                    'url' => $validated['url'],
                    'icon' => $validated['icon'],
                    'type' => 'menu',
                    'active' => $validated['active'] ?? null,
                    'can' => isset($validated['can']) && $validated['can'] !== "public" ? $validated['can'] : null,
                    'parent_id' => $validated['parent'] ?? 0,
                ]);
            }

            DB::commit();
            return RestApi::success($data, 200, "Berhasil Di Update");
        } catch (Exception $exception) {
            DB::rollBack();
            return RestApi::error($exception->getMessage());
        }
    }

    public static function gettMenu($menus)
    {

        $permissions = Auth::user()->permissions->pluck('name')->toArray();
        $data = [];
        foreach ($menus as $menu) {

            if(!empty($menu->can) && !in_array($menu->can, $permissions)){
                continue;
            }

            $mn = [
                'id' => $menu->id,
                'uuid' => $menu->uuid,
                'name' => $menu->name,
                'icon' => $menu->icon,
                'path' => $menu->url,
                'url' => $menu->url,
                'type' => $menu->type,
                'parent_id' => $menu->parent_id,
                'active' => $menu->active,
                'can' => $menu->can,
            ];

            if (count($menu->children) > 0) {
                $mn['children'] = self::gettMenu($menu->children);
            }

            $data[] = $mn;
        }

        return $data;
    }

    public function Destroy($uuid)
    {
        if (!Auth::user()->can($this->perm['delete'])) {
            return RestApi::error("no access", 403);
        }

        $data = AccessMenu::with('children')->where('uuid', $uuid)->first();
        if (empty($data)) {
            return RestApi::error('Tidak Ada Data');
        }

        DB::beginTransaction();
        try {
            if (count($data->children) > 0) {
                return RestApi::error('Cannot Delete Because Has A Children Menu !!!', 400);
            }
            $data->delete();
            DB::commit();
            return RestApi::success(null, 200, "Data Berhasil Di Delete");
        } catch (Exception $exception) {
            DB::rollBack();
            return RestApi::error($exception->getMessage());
        }
    }
}
