<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\Asset;

final class ExifData
{
    /**
     * @param array{COMPUTED: array{Height: int, Width: int}, DateTimeOriginal: string, Orientation: int} $exifData
     */
    public function __construct(private array $exifData)
    {
    }

    /**
     * @param array{COMPUTED: array{Height: int, Width: int}, DateTimeOriginal: string, Orientation: int} $exifData
     */
    public static function fromArray(array $exifData)
    {
        return new self($exifData);
    }

    public function width(): int
    {
        return $this->exifData['COMPUTED'][$this->isPortraitAsset() ? 'Height' : 'Width'];
    }

    public function height(): int
    {
        return $this->exifData['COMPUTED'][$this->isPortraitAsset() ? 'Width' : 'Height'];
    }

    public function tookAt(): \DateTimeInterface
    {
        return new \Safe\DateTimeImmutable($this->exifData['DateTimeOriginal'] ?? 'now');
    }

    private function isPortraitAsset(): bool
    {
        return \in_array($this->exifData['Orientation'] ?? 0, [6, 8]);
    }
}
