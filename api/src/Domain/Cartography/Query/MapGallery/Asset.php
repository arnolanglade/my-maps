<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\MapGallery;

use MyMaps\Libraries\MessageBus\Query\ReadModel;

/**
 * @phpstan-type NormalizedAsset array{assetId: string,thumbnail: string, preview: string, width: int, height: int}
 */
final class Asset implements ReadModel
{
    public function __construct(
        private string $assetId,
        private string $thumbnailUrl,
        private string $previewUrl,
        private int $width,
        private int $height
    ) {
    }

    /** @internal */
    public static function whatever(
        string $assetId = 'd587270f-8f7e-4d6e-85be-7b86e2a4342d',
        string $thumbnailUrl = 'http://localhost/map/thumbnail/photo.jpg',
        string $previewUrl = 'http://localhost/map/preview/photo.jpg',
        int $width = 200,
        int $height = 300,
    ): self {
        return new self(
            $assetId,
            $thumbnailUrl,
            $previewUrl,
            $width,
            $height
        );
    }

    /**
     * @return NormalizedAsset
     */
    public function normalize(): array
    {
        return [
            'assetId' => $this->assetId,
            'thumbnail' => $this->thumbnailUrl,
            'preview' => $this->previewUrl,
            'width' => $this->width,
            'height' => $this->height,
        ];
    }
}
