<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\MapGallery;

use MyMaps\Libraries\MessageBus\Query\ReadModel;

final class GalleryItem implements ReadModel
{
    public function __construct(
        private string $thumbnailUrl,
        private string $previewUrl,
        private int $width,
        private int $height
    ) {
    }

    /**
     * @return array{thumbnail: string, preview: string, width: int, height: int}
     */
    public function normalize(): array
    {
        return [
            'thumbnail' => $this->thumbnailUrl,
            'preview' => $this->previewUrl,
            'width' => $this->width,
            'height' => $this->height,
        ];
    }
}
