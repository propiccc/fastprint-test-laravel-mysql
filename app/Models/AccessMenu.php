<?php

namespace App\Models;

use App\Traits\Uuid;
use Illuminate\Support\Str;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class AccessMenu extends Model
{
    use HasFactory,Uuid;
    protected $guarded = ['id', 'uuid'];

    public function children(){
        return $this->hasMany(AccessMenu::class, 'parent_id', 'id');
    }


    protected $casts = [
        'parent_id' => 'integer',
    ];

    /**
     * Boot the model.
    */
    // protected static function boot()
    // {
    //     parent::boot();

    //     static::creating(function ($model) {
    //         if (empty($model->uuid)) {
    //             $model->uuid = Str::uuid();
    //         }
    //     });
    // }

    /**
     * Get the route key for the model.
    */
    public function getRouteKeyName()
    {
        return 'uuid';
    }

    public function parent()
    {
        return $this->belongsTo(AccessMenu::class, 'parent_id');
    }

    public function allChildren()
    {
        return $this->children()->with('allChildren');
    }

    // /**
    //  * Scope to get menu items with their children in hierarchical order.
    //  */
    // public function scopeHierarchical($query)
    // {
    //     return $query->with(['children' => function ($query) {
    //         $query->orderBy('name');
    //     }])
    //     ->where('parent_id', 0)
    //     ->orderBy('name');
    // }

    // /**
    //  * Scope to get only head type menus.
    //  */
    // public function scopeHeads($query)
    // {
    //     return $query->where('type', 'head');
    // }

    // /**
    //  * Scope to get only menu type items.
    //  */
    // public function scopeMenus($query)
    // {
    //     return $query->where('type', 'menu');
    // }

    // /**
    //  * Scope to get root menus (parent_id = 0).
    //  */
    // public function scopeRoots($query)
    // {
    //     return $query->where('parent_id', 0);
    // }

    // /**
    //  * Check if this menu has children.
    //  */
    // public function hasChildren()
    // {
    //     return $this->children()->exists();
    // }

    // /**
    //  * Get formatted menu data for API responses.
    //  */
    // public function toMenuArray()
    // {
    //     return [
    //         'id' => $this->id,
    //         'uuid' => $this->uuid,
    //         'name' => $this->name,
    //         'icon' => $this->icon,
    //         'url' => $this->url,
    //         'path' => $this->url, // alias for compatibility
    //         'type' => $this->type,
    //         'parent_id' => $this->parent_id,
    //         'active' => $this->active,
    //         'can' => $this->can,
    //         'children' => $this->children->map(function ($child) {
    //             return $child->toMenuArray();
    //         }),
    //     ];
    // }
}
