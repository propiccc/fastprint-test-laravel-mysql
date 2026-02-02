<?php

namespace App\Models;

use App\Traits\Uuid;
use Illuminate\Database\Eloquent\Model;

class Category extends Model
{
    use Uuid;
    protected $primaryKey = 'id_category';
    protected $fillable = ['nama_kategory'];


}
