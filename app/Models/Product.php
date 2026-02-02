<?php

namespace App\Models;

use App\Traits\Uuid;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    use Uuid;
    protected $primaryKey = 'id_product';
    protected $guarded = ['id_product'];


    public function status()
    {
        return $this->hasOne(Status::class, 'id_status', 'status_id');
    }

    public function category()
    {
        return $this->hasOne(Category::class, 'id_category', 'category_id');
    }

}
