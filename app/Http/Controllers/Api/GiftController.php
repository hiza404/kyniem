<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Gift;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class GiftController extends Controller
{
    public function index(): JsonResponse
    {
        $gifts = Gift::query()
            ->latest()
            ->limit(50)
            ->get(['slug', 'template_id', 'template_name', 'app_title', 'created_at'])
            ->map(fn (Gift $g) => [
                'id' => $g->slug,
                'appTitle' => $g->app_title,
                'templateId' => $g->template_id,
                'templateName' => $g->template_name ?: 'Tùy chỉnh',
                'viewerPath' => match ($g->template_id) {
                    'boysday' => '/boysday-viewer.html',
                    'photobouquet' => '/photobouquet-viewer.html',
                    'silkgarden' => '/silkgarden-viewer.html',
                    'valentine' => '/valentine/index.html',
                    'noel-dlove' => '/noel-dlove/index.html',
                    'photobouquet-noel' => '/photobouquet-noel.html',
                    'noel' => '/noel-v2.html',
                    'trungthuv2' => '/trungthuv2/index.html',
                    'galaxy' => '/galaxy/index.html',
                    'loveplannet' => '/loveplanet/index.html',
                    'teachersday' => '/teachersday/index.html',
                    'happybirthday' => '/happybirthday/index.html',
                    default => '/viewer.html',
                },
                'createdAt' => $g->created_at?->toIso8601String(),
            ]);

        return response()->json([
            'success' => true,
            'data' => $gifts,
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'appTitle' => ['required', 'string', 'max:200'],
            'templateId' => ['nullable', 'string', 'max:64'],
            'templateName' => ['nullable', 'string', 'max:120'],
            'enablePasscode' => ['boolean'],
            'passcode' => ['nullable', 'string', 'max:16'],
            'passcodeTitle' => ['nullable', 'string', 'max:120'],
            'passcodeSubtitle' => ['nullable', 'string', 'max:200'],
            'enableMorphEffect' => ['boolean'],
            'morphTexts' => ['nullable', 'array'],
            'morphTexts.*' => ['string', 'max:120'],
            'particleImage' => ['nullable', 'string', 'max:500'],
            'enableSphere' => ['boolean'],
            'enableSphereFlyingImages' => ['boolean'],
            'sphereImages' => ['nullable', 'array'],
            'sphereImages.*' => ['string', 'max:500'],
            'enableLetter' => ['boolean'],
            'letter' => ['nullable', 'array'],
            'bgMusic' => ['nullable', 'string', 'max:500'],
            'bgVolume' => ['nullable', 'numeric', 'min:0', 'max:1'],
        ]);

        $slug = strtolower(Str::random(10));
        while (Gift::where('slug', $slug)->exists()) {
            $slug = strtolower(Str::random(10));
        }

        $config = array_merge($request->all(), [
            'websiteId' => $slug,
            'appTitle' => $data['appTitle'],
        ]);

        $gift = Gift::create([
            'slug' => $slug,
            'template_id' => $data['templateId'] ?? null,
            'template_name' => $data['templateName'] ?? 'Tùy chỉnh',
            'app_title' => $data['appTitle'],
            'config' => $config,
        ]);

        $viewerFile = match ($data['templateId'] ?? null) {
            'boysday' => 'boysday-viewer.html',
            'photobouquet' => 'photobouquet-viewer.html',
            'silkgarden' => 'silkgarden-viewer.html',
            'valentine' => 'valentine/index.html',
            'noel-dlove' => 'noel-dlove/index.html',
            'photobouquet-noel' => 'photobouquet-noel.html',
            'noel' => 'noel-v2.html',
            'trungthuv2' => 'trungthuv2/index.html',
            'galaxy' => 'galaxy/index.html',
            'loveplannet' => 'loveplanet/index.html',
            'teachersday' => 'teachersday/index.html',
            'happybirthday' => 'happybirthday/index.html',
            default => 'viewer.html',
        };

        return response()->json([
            'success' => true,
            'id' => $gift->slug,
            'url' => "{$viewerFile}?id={$gift->slug}",
        ], 201);
    }

    public function show(string $slug): JsonResponse
    {
        $gift = Gift::where('slug', $slug)->first();

        if (! $gift) {
            return response()->json([
                'success' => false,
                'message' => 'Không tìm thấy món quà.',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $gift->config,
        ]);
    }

    public function upload(Request $request): JsonResponse
    {
        $request->validate([
            'file' => [
                'required',
                'file',
                'max:51200', // 50MB
                'mimes:jpg,jpeg,png,webp,gif,mp4,webm,mov,mp3,wav,ogg,m4a',
            ],
        ]);

        $file = $request->file('file');
        $path = $file->store('uploads', 'public');

        return response()->json([
            'success' => true,
            'url' => '/storage/' . $path,
            'filename' => $file->getClientOriginalName(),
        ]);
    }
}
