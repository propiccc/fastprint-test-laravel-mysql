<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;

class Architecture extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'app:arc
    {--name=}
    {--type=}
    {--model=}
    {--controller=}
    {--migration=}
    {--seeder=}
    {--all}
    ';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = '
    Generate architecture components based on specified options.
    Options:
    --name: Base name for the components if with --all.
    --all: Generate all components (model, controller) but --name is required.
    --type: Type of architecture to generate (e.g., api, livewire).
    --model: Name of the model to create.
    --controller: Name of the controller to create.
    --migration: With Migration or not (y/n, yes/no).
    --seed: Name of the seeder to create.

    example simple arc: php artisan app:arc --type=api --name=customer | result : (Controller: CustomerController, Model : Customer)
    example custom arc: php artisan app:arc --type=api --controller=customer (Result: CustomerController) --model=customer (Result: Customer) --seeder=Customer
    ';
    /**
     * Execute the console command.
     */
    public function handle()
    {
        $type = $this->option('type');
        $all = $this->option('all');

        $seeder = Str::studly($this->option('seeder'));
        $name = Str::studly($this->option('name'));
        $model = Str::studly($this->option('model'));
        $controller = Str::studly($this->option('controller'));

        if (empty($type))
            return $this->error("Type is required. (api, livewire)");

        if (empty($name) && $all)
            return $this->error("When --all is used, --name is required.");


        if ($all) {
            $data = [
                'type' => $type,
                'model' => $name,
                'controller' => $name,
            ];
            $migration = $this->ask('With Migration? (y/n)?', 'n');
            $data['migration'] = $migration;
        } else {
            $data = [
                'type' => $type,
                'model' => $model,
                'controller' => $controller,
            ];
            $migration = $this->ask('With Migration? (y/n)?', 'n');
            $data['migration'] = $migration;
        }

        $this->validateFlag($data);
        $this->ModelTemplate($data);
        $this->ControllerTemplate($data);
    }


    public function validateFlag($data)
    {
        if (!isset($data['model']) || empty($data['model']))
            return $this->error("Model name is required when Custom is used.");
        if (!isset($data['controller']) || empty($data['controller']))
            return $this->error("Controller name is required when Custom is used.");
    }

    public function ControllerTemplate($data)
    {
        // Check if file exists
        if (is_file(app_path() . '//Http/Controllers/' . $data['controller'] . 'Controller.php')) {
            return $this->info('Controller Create Error ---> File Sudah Ada');
        }

        $stub = File::get(app_path('//Stubs/crud/api-controller.stub'));
        $content = str_replace(
            ['{{class_name}}', '{{model}}'],
            [$data['controller'], $data['model']],
            $stub
        );

        $path = app_path("Http/Controllers/{$data['controller']}Controller.php");
        File::put($path, $content);

        $this->info('Controller Created Successfully');

    }

    public function ModelTemplate($data)
    {

        if (isset($data['migration']) && $data['migration'] == 'y') {
            $this->call('make:model', [
                'name' => $data['model'],
                '--migration' => true,
            ]);
        } else {
            $this->call('make:model', [
                'name' => $data['model'],
            ]);
        }
    }
}
