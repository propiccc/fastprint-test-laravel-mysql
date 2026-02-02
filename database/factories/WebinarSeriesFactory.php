<?php

namespace Database\Factories;

use App\Models\WebinarSeries;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

class WebinarSeriesFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string
     */
    protected $model = WebinarSeries::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'uuid' => Str::uuid(),
            'poster_image' => $this->faker->imageUrl(640, 480, 'webinar', true),
            'desctiption' => $this->faker->paragraph(),
            'price' => $this->faker->numberBetween(50000, 500000),
            'status_webinar' => $this->faker->randomElement(['upcoming', 'published']),
        ];
    }

    /**
     * State: upcoming webinar
     */
    public function upcoming(): static
    {
        return $this->state(fn (array $attributes) => [
            'status_webinar' => 'upcoming',
        ]);
    }

    /**
     * State: published webinar
     */
    public function published(): static
    {
        return $this->state(fn (array $attributes) => [
            'status_webinar' => 'published',
        ]);
    }
}
