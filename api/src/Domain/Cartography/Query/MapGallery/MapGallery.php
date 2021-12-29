<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\MapGallery;

use MyMaps\Libraries\MessageBus\Query\ReadModel;
use MyMaps\Libraries\MessageBus\Query\SetOfReadModel;

final class MapGallery implements ReadModel
{
    public function __construct(
        private string $mapName,
        private SetOfReadModel $assets,
    ) {
    }

    /**
     * @return array{name: string, items: array<int, array{thumbnail: string, preview: string, width: int, height: int}>}
     */
    public function normalize(): array
    {
        /* @phpstan-ignore-next-line */
        return [
            'name' => $this->mapName,
            'assets' => $this->assets->normalize(),
        ];
    }
}
