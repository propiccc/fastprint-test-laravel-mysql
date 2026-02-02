<?php

namespace Database\Seeders;

use App\Models\Tags;
use App\Models\User;
use App\Models\Posts;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Database\Seeders\MenuSeeder;
use Spatie\Permission\Models\Role;
use Database\Seeders\JobsPortalSeeder;
use Spatie\Permission\Models\Permission;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {

        $role1 = Role::create([
            'name' => 'admin'
        ]);

        $user = User::create([
            'name' => 'admin',
            'email' => 'test@example.com',
            'password' => 'admin@123',
        ]);

        $user->assignRole('admin');

        $perName = [
            'user',
            'role',
            'permission',
            'access-menu',
            'category',
            'status',
            'product'
        ];

        $perType = [
            'menu',
            'get',
            'create',
            'update',
            'delete'
        ];

        foreach ($perName as $key) {

            foreach ($perType as $item) {
                $perm = Permission::create(['name' => $key . '-' . $item]);
                $role1->givePermissionTo($perm);
                $user->givePermissionTo($perm);
            }
        }

        $this->call(MenuSeeder::class);
        $this->call(ProductSeeder::class);
        // User::factory(1000)->create();
    }
}
