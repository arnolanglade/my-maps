<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\MapGallery;

final class Thumbnail
{
    public function __construct(
        private string $url, 
        private int $width, 
        private int $height
    ) {
    }

    /**
     * @return array{src: string, width: int, height: int}
     */
    public function normalize(): array
    {
        return [
            'src' => $this->url,
            'width' => $this->width,
            'height' => $this->height,
        ];
    }
}
