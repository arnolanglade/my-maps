<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\MapGallery;

final class ExifData
{
    /**
     * @param array{COMPUTED: array{Height: int, Width: int}, DateTimeOriginal: string, Orientation: int} $exifData
     */
    public function __construct(private array $exifData)
    {
    }

    public function width(): int
    {
        return $this->exifData['COMPUTED'][$this->isPortraitAsset() ? 'Height' : 'Width'];
    }

    public function height(): int
    {
        return $this->exifData['COMPUTED'][$this->isPortraitAsset() ? 'Width' : 'Height'];
    }

    public function tookAt(): string
    {
        return $this->exifData['DateTimeOriginal'] ?? '';
    }

    private function isPortraitAsset(): bool
    {
        return \in_array($this->exifData['Orientation'] ?? 0, [6, 8]);
    }
}
