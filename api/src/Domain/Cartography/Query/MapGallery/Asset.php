<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\MapGallery;

use MyMaps\Libraries\MessageBus\Query\ReadModel;

/**
 * @phpstan-type NormalizedAsset array{assetId: string,thumbnail: string, preview: string, width: int, height: int}
 */
final class Asset  implements ReadModel
{
    public function __construct(
        private string $assetId,
        private string $thumbnailUrl,
        private string $previewUrl,
        private int $width,
        private int $height
    ) {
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
