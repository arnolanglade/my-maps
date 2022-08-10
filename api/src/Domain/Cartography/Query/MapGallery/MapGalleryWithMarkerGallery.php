<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\MapGallery;

use MyMaps\Libraries\MessageBus\Query\ReadModel;
use MyMaps\Libraries\MessageBus\Query\SetOfReadModel;

/**
 * @phpstan-import-type NormalizedAsset from Asset
 */
final class MapGalleryWithMarkerGallery implements ReadModel
{
    /**
     * @param string[] $markerGallery
     */
    public function __construct(
        private array $markerGallery,
        private SetOfReadModel $assets
    ) {
    }

    /**
     * @return array{name: string[], assets: NormalizedAsset[]}
     */
    public function normalize(): array
    {
        /* @phpstan-ignore-next-line */
        return [
            'markerGallery' => $this->markerGallery,
            'mapGallery' => $this->assets->normalize(),
        ];
    }
}
