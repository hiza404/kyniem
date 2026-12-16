<?php

use App\Http\Controllers\Api\GiftController;
use Illuminate\Support\Facades\Route;

Route::get('/gifts', [GiftController::class, 'index']);
Route::post('/gifts', [GiftController::class, 'store']);
Route::get('/gifts/{slug}', [GiftController::class, 'show']);
Route::post('/upload', [GiftController::class, 'upload']);
