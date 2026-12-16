<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Gift extends Model
{
    protected $fillable = [
        'slug',
        'template_id',
        'template_name',
        'app_title',
        'config',
    ];

    protected $casts = [
        'config' => 'array',
    ];
}
