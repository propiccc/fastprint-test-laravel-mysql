<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\AccessMenu;
use Illuminate\Support\Str;


class MenuSeeder extends Seeder
{
    public function run(): void
    {
        // AccessMenu::create([
        //     'uuid' => Str::uuid(),
        //     'name' => 'Dashboard',
        //     'icon' => 'ChartBarIcon',
        //     'url' => '/',
        //     'type' => 'menu',
        //     'parent_id' => 0,
        //     'active' => 'dashboard',
        //     'can' => null,
        //     'created_at' => now(),
        //     'updated_at' => now(),
        // ]);

        // $system = AccessMenu::create([
        //     'uuid' => Str::uuid(),
        //     'name' => 'System Management',
        //     'icon' => 'Cog6ToothIcon',
        //     'url' => null,
        //     'type' => 'head',
        //     'parent_id' => 0,
        //     'active' => 'system',
        //     'can' => null,
        //     'created_at' => now(),
        //     'updated_at' => now(),
        // ]);

        // $childMenus = [
        //     [
        //         'uuid' => Str::uuid(),
        //         'name' => 'User',
        //         'icon' => 'UsersIcon',
        //         'url' => '/system/master/user',
        //         'type' => 'menu',
        //         'parent_id' => $system->id,
        //         'active' => 'user',
        //         'can' => 'user-menu',
        //     ],
        //     [
        //         'uuid' => Str::uuid(),
        //         'name' => 'Roles',
        //         'icon' => 'UserGroupIcon',
        //         'url' => '/system/master/roles',
        //         'type' => 'menu',
        //         'parent_id' => $system->id,
        //         'active' => 'role',
        //         'can' => 'role-menu',
        //     ],
        //     [
        //         'uuid' => Str::uuid(),
        //         'name' => 'Permission',
        //         'icon' => 'KeyIcon',
        //         'url' => '/system/master/permissions',
        //         'type' => 'menu',
        //         'parent_id' => $system->id,
        //         'active' => 'permission',
        //         'can' => 'permission-menu',
        //     ],
        //     [
        //         'uuid' => Str::uuid(),
        //         'name' => 'Access Menu',
        //         'url' => '/system/master/access_menus',
        //         'type' => 'menu',
        //         'icon' => 'Bars3Icon',
        //         'parent_id' => $system->id,
        //         'active' => 'access_menu',
        //         'can' => 'access-menu-menu',
        //     ],
        // ];

        // foreach ($childMenus as $menu) {
        //     AccessMenu::create(array_merge($menu, [
        //         'created_at' => now(),p
        //         'updated_at' => now(),
        //     ]));
        // }

        $data = [
            // ? Dashboard
            [
                'name' => 'Dashboard',
                'icon' => 'ChartBarIcon',
                'url' => '/system/dashboard',
                'type' => 'menu',
                'parent_id' => 0,
                'active' => 'dashboard',
                'can' => null,
            ],
            // ? Master
            [
                'name' => 'System Management',
                'icon' => "Cog6ToothIcon",
                'url' => null,
                'type' => 'head',
                'parent_id' => 0,
                'active' => 'system',
                'can' => null,
            ],
            [
                'name' => 'User',
                'icon' => "",
                'url' => '/system/master/user',
                'type' => 'menu',
                'parent_id' => 2,
                'active' => '/system/master/user',
                'can' => 'user-menu',
            ],
            [
                'name' => 'Roles',
                'icon' => "",
                'url' => '/system/master/roles',
                'type' => 'menu',
                'parent_id' => 2,
                'active' => '/system/master/roles',
                'can' => 'role-menu',
            ],
            [
                'name' => 'Permission',
                'icon' => "",
                'url' => '/system/master/permissions',
                'type' => 'menu',
                'parent_id' => 2,
                'active' => '/system/master/permissions',
                'can' => 'permission-menu',
            ],
            [
                'name' => 'Access Menu',
                'url' => '/system/master/access_menus',
                'type' => 'menu',
                'icon' => "",
                'parent_id' => 2,
                'active' => '/system/master/access_menus',
                'can' => 'access-menu-menu',
            ],
            [
                'name' => 'Category',
                'url' => '/system/category',
                'type' => 'menu',
                'icon' => "",
                'parent_id' => 0,
                'active' => '/system/master/access_menus',
                'can' => 'category-menu',
            ],
            [
                'name' => 'Status',
                'url' => '/system/status',
                'type' => 'menu',
                'icon' => "",
                'parent_id' => 0,
                'active' => '/system/master/access_menus',
                'can' => 'status-menu',
            ],
            [
                'name' => 'Product',
                'url' => '/system/product',
                'type' => 'menu',
                'icon' => "",
                'parent_id' => 0,
                'active' => '/system/master/access_menus',
                'can' => 'product-menu',
            ],

        ];



        foreach ($data as $item) {
            AccessMenu::create($item);
        }
    }
}
