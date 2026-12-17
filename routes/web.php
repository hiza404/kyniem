<?php

use Illuminate\Support\Facades\Route;

Route::view('/', 'app');
Route::view('/editor', 'app');
Route::view('/{any}', 'app')->where('any', '^(?!api|storage|assets|font|models|musics|uploads|valentine|wedding|noel-dlove|trungthuv2|galaxy|loveplanet|teachersday|happybirthday|viewer\.html|boysday-viewer\.html|photobouquet-viewer\.html|silkgarden-viewer\.html|photobouquet-noel\.html|noel-v2\.html).*$');
