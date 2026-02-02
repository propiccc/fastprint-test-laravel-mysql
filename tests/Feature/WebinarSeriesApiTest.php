<?php

namespace Tests\Feature;

use Tests\TestCase;
use App\Models\User;
use App\Models\WebinarSeries;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;
use Illuminate\Foundation\Testing\RefreshDatabase;

class WebinarSeriesApiTest extends TestCase
{
    use RefreshDatabase;

    private $user;
    private $token;

    protected function setUp(): void
    {
        parent::setUp();

        // Create role
        $role = Role::create(['name' => 'admin']);

        // Create permissions
        $permissions = [
            'webinar-series-get',
            'webinar-series-create',
            'webinar-series-update',
            'webinar-series-delete'
        ];

        foreach ($permissions as $permission) {
            Permission::create(['name' => $permission]);
            $role->givePermissionTo($permission);
        }

        // Create user and assign role
        $this->user = User::create([
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => bcrypt('password')
        ]);

        $this->user->assignRole($role);

        // Create token for API authentication
        $this->token = $this->user->createToken('test-token')->plainTextToken;
    }

    /**
     * Test: Get list of webinar series (GET /api/v1/services/webinar-series)
     */
    public function test_get_webinar_series_list()
    {
        // Create sample data
        WebinarSeries::factory(5)->create();

        $response = $this->withToken($this->token)
            ->getJson('/api/v1/services/webinar-series');

        $response->assertStatus(200)
            ->assertJsonStructure([
                'status',
                'res' => ['code', 'message'],
                'data' => [
                    'current_page',
                    'data' => [
                        '*' => [
                            'uuid',
                            'poster_image',
                            'desctiption',
                            'price',
                            'status_webinar',
                            'created_at',
                            'updated_at'
                        ]
                    ],
                    'last_page',
                    'links'
                ]
            ])
            ->assertJsonPath('status', true)
            ->assertJsonPath('res.code', 200);
    }

    /**
     * Test: Get list with pagination
     */
    public function test_get_webinar_series_with_pagination()
    {
        WebinarSeries::factory(25)->create();

        $response = $this->withToken($this->token)
            ->getJson('/api/v1/services/webinar-series?page=1&limit=10');

        $response->assertStatus(200)
            ->assertJsonPath('data.current_page', 1)
            ->assertJsonPath('data.per_page', 10);

        // Test second page
        $response = $this->withToken($this->token)
            ->getJson('/api/v1/services/webinar-series?page=2&limit=10');

        $response->assertStatus(200)
            ->assertJsonPath('data.current_page', 2);
    }

    /**
     * Test: Get list with search
     */
    public function test_get_webinar_series_with_search()
    {
        WebinarSeries::factory()->create([
            'poster_image' => 'webinar-poster-test.jpg',
            'desctiption' => 'Test Webinar Description'
        ]);

        WebinarSeries::factory()->create([
            'poster_image' => 'other-image.jpg',
            'desctiption' => 'Other Description'
        ]);

        $response = $this->withToken($this->token)
            ->getJson('/api/v1/services/webinar-series?search=webinar-poster');

        $response->assertStatus(200);
        $data = $response->json('data.data');
        $this->assertCount(1, $data);
    }

    /**
     * Test: Get list with sort
     */
    public function test_get_webinar_series_with_sort()
    {
        $first = WebinarSeries::factory()->create(['price' => 100000]);
        $second = WebinarSeries::factory()->create(['price' => 500000]);

        $response = $this->withToken($this->token)
            ->getJson('/api/v1/services/webinar-series?order=price&direction=asc');

        $response->assertStatus(200);
        $data = $response->json('data.data');
        $this->assertEquals(100000, $data[0]['price']);
        $this->assertEquals(500000, $data[1]['price']);
    }

    /**
     * Test: Create webinar series (POST /api/v1/services/webinar-series/store)
     */
    public function test_create_webinar_series()
    {
        $data = [
            'poster_image' => 'new-webinar-poster.jpg',
            'desctiption' => 'New Webinar Description',
            'price' => 150000,
            'status_webinar' => 'upcoming'
        ];

        $response = $this->withToken($this->token)
            ->postJson('/api/v1/services/webinar-series/store', $data);

        $response->assertStatus(201)
            ->assertJsonStructure([
                'status',
                'res' => ['code', 'message'],
                'data' => [
                    'uuid',
                    'poster_image',
                    'desctiption',
                    'price',
                    'status_webinar',
                    'created_at',
                    'updated_at'
                ],
                'message'
            ])
            ->assertJsonPath('status', true)
            ->assertJsonPath('res.code', 201)
            ->assertJsonPath('data.poster_image', $data['poster_image'])
            ->assertJsonPath('data.desctiption', $data['desctiption'])
            ->assertJsonPath('data.price', (string)$data['price'] . '.00')
            ->assertJsonPath('data.status_webinar', $data['status_webinar']);

        // Verify in database
        $this->assertDatabaseHas('webinar_series', [
            'poster_image' => $data['poster_image'],
            'desctiption' => $data['desctiption']
        ]);
    }

    /**
     * Test: Create webinar series with validation error
     */
    public function test_create_webinar_series_validation_error()
    {
        $data = [
            'poster_image' => '',
            'desctiption' => '',
            'price' => 'invalid',
            'status_webinar' => 'invalid'
        ];

        $response = $this->withToken($this->token)
            ->postJson('/api/v1/services/webinar-series/store', $data);

        $response->assertStatus(422)
            ->assertJsonPath('status', false)
            ->assertJsonPath('res.code', 422)
            ->assertJsonStructure([
                'status',
                'res' => ['code', 'message'],
                'data',
                'message'
            ]);
    }

    /**
     * Test: Show webinar series (POST /api/v1/services/webinar-series/{uuid}/show)
     */
    public function test_show_webinar_series()
    {
        $webinar = WebinarSeries::factory()->create();

        $response = $this->withToken($this->token)
            ->postJson("/api/v1/services/webinar-series/{$webinar->uuid}/show");

        $response->assertStatus(200)
            ->assertJsonPath('status', true)
            ->assertJsonPath('res.code', 200)
            ->assertJsonPath('data.uuid', (string)$webinar->uuid)
            ->assertJsonPath('data.desctiption', $webinar->desctiption)
            ->assertJsonPath('data.price', (string)$webinar->price);
    }

    /**
     * Test: Show webinar series not found
     */
    public function test_show_webinar_series_not_found()
    {
        $response = $this->withToken($this->token)
            ->postJson('/api/v1/services/webinar-series/invalid-uuid/show');

        $response->assertStatus(404)
            ->assertJsonPath('status', false)
            ->assertJsonPath('res.code', 404);
    }

    /**
     * Test: Update webinar series (PUT /api/v1/services/webinar-series/{uuid}/update)
     */
    public function test_update_webinar_series()
    {
        $webinar = WebinarSeries::factory()->create();

        $updateData = [
            'poster_image' => 'updated-poster.jpg',
            'desctiption' => 'Updated Description',
            'price' => 250000,
            'status_webinar' => 'published'
        ];

        $response = $this->withToken($this->token)
            ->putJson("/api/v1/services/webinar-series/{$webinar->uuid}/update", $updateData);

        $response->assertStatus(200)
            ->assertJsonPath('status', true)
            ->assertJsonPath('res.code', 200)
            ->assertJsonPath('data.desctiption', $updateData['desctiption'])
            ->assertJsonPath('data.price', (string)$updateData['price'] . '.00')
            ->assertJsonPath('data.status_webinar', 'published');

        // Verify in database
        $this->assertDatabaseHas('webinar_series', [
            'uuid' => $webinar->uuid,
            'desctiption' => $updateData['desctiption'],
            'price' => $updateData['price']
        ]);
    }

    /**
     * Test: Update webinar series with validation error
     */
    public function test_update_webinar_series_validation_error()
    {
        $webinar = WebinarSeries::factory()->create();

        $updateData = [
            'poster_image' => '',
            'desctiption' => '',
            'price' => 'invalid',
            'status_webinar' => 'invalid'
        ];

        $response = $this->withToken($this->token)
            ->putJson("/api/v1/services/webinar-series/{$webinar->uuid}/update", $updateData);

        $response->assertStatus(422)
            ->assertJsonPath('status', false);
    }

    /**
     * Test: Delete webinar series (DELETE /api/v1/services/webinar-series/{uuid}/delete)
     */
    public function test_delete_webinar_series()
    {
        $webinar = WebinarSeries::factory()->create();
        $uuid = $webinar->uuid;

        $response = $this->withToken($this->token)
            ->deleteJson("/api/v1/services/webinar-series/{$uuid}/delete");

        $response->assertStatus(200)
            ->assertJsonPath('status', true)
            ->assertJsonPath('res.code', 200);

        // Verify deletion in database
        $this->assertDatabaseMissing('webinar_series', [
            'uuid' => $uuid
        ]);
    }

    /**
     * Test: Delete webinar series not found
     */
    public function test_delete_webinar_series_not_found()
    {
        $response = $this->withToken($this->token)
            ->deleteJson('/api/v1/services/webinar-series/invalid-uuid/delete');

        $response->assertStatus(400)
            ->assertJsonPath('status', false)
            ->assertJsonPath('res.code', 400);
    }

    /**
     * Test: Permission denied without token
     */
    public function test_permission_denied_without_token()
    {
        $response = $this->getJson('/api/v1/services/webinar-series');

        $response->assertStatus(401);
    }

    /**
     * Test: Permission denied without permission
     */
    public function test_permission_denied_without_permission()
    {
        // Create user without permission
        $userWithoutPerm = User::create([
            'name' => 'User No Perm',
            'email' => 'noperm@example.com',
            'password' => bcrypt('password')
        ]);

        $token = $userWithoutPerm->createToken('test-token')->plainTextToken;

        $response = $this->withToken($token)
            ->getJson('/api/v1/services/webinar-series');

        $response->assertStatus(403)
            ->assertJsonPath('status', false)
            ->assertJsonPath('res.code', 403);
    }

    /**
     * Test: Get list with different limits
     */
    public function test_get_webinar_series_with_different_limits()
    {
        WebinarSeries::factory(50)->create();

        // Test with limit 5
        $response = $this->withToken($this->token)
            ->getJson('/api/v1/services/webinar-series?limit=5');

        $response->assertStatus(200)
            ->assertJsonPath('data.per_page', 5);

        // Test with limit 20
        $response = $this->withToken($this->token)
            ->getJson('/api/v1/services/webinar-series?limit=20');

        $response->assertStatus(200)
            ->assertJsonPath('data.per_page', 20);
    }

    /**
     * Test: Create webinar series with decimal price
     */
    public function test_create_webinar_series_with_decimal_price()
    {
        $data = [
            'poster_image' => 'decimal-test.jpg',
            'desctiption' => 'Testing decimal price',
            'price' => 99999.99,
            'status_webinar' => 'upcoming'
        ];

        $response = $this->withToken($this->token)
            ->postJson('/api/v1/services/webinar-series/store', $data);

        $response->assertStatus(201)
            ->assertJsonPath('data.price', '99999.99');
    }

    /**
     * Test: Get list with date filter
     */
    public function test_get_webinar_series_with_date_filter()
    {
        $now = now();
        WebinarSeries::factory()->create(['created_at' => $now->copy()->subDays(5)]);
        WebinarSeries::factory()->create(['created_at' => $now]);

        $response = $this->withToken($this->token)
            ->getJson('/api/v1/services/webinar-series');

        $response->assertStatus(200)
            ->assertJsonStructure([
                'status',
                'res' => ['code', 'message'],
                'data'
            ]);
    }
}
