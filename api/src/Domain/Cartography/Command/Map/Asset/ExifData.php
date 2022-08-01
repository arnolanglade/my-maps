<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\Asset;

final class ExifData
{
    public function __construct(
        private int $width,
        private int $height,
        private \DateTimeImmutable $tookAt,
    ) {
    }

    /**
     * @param array{COMPUTED: array{Height: int, Width: int}, DateTimeOriginal: string|null, Orientation: int|null} $exifData
     */
    public static function fromArray(array $exifData): self
    {
        $isPortraitAsset = fn () => \in_array($exifData['Orientation'] ?? 0, [6, 8]);

        return new self(
            $exifData['COMPUTED'][$isPortraitAsset() ? 'Height' : 'Width'],
            $exifData['COMPUTED'][$isPortraitAsset() ? 'Width' : 'Height'],
            new \Safe\DateTimeImmutable($exifData['DateTimeOriginal'] ?? 'now')
        );
    }

    public function width(): int
    {
        return $this->width;
    }

    public function height(): int
    {
        return $this->height;
    }

    public function tookAt(): \DateTimeInterface
    {
        return $this->tookAt;
    }
}
