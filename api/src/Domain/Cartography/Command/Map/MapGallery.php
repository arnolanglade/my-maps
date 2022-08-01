<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Map\Asset\Asset;

final class MapGallery
{
    /**
     * @param Asset[]  $assets
     * @param string[] $addedAssetIds
     */
    public function __construct(
        private array $assets,
        private array $addedAssetIds = [],
    ) {
    }

    /**
     * @param array<int, array{assetId: string, mapId: string, filename: string, content: string, width: int, height: int, addedBy: string, tookAt: string}> $assets
     */
    public static function fromState(array $assets): self
    {
        return new self(
            \array_map(
                fn (array $asset): Asset => Asset::fromState($asset),
                $assets
            ),
            []
        );
    }

    public static function empty(): self
    {
        return new self([]);
    }

    public function add(Asset $asset): self
    {
        return new MapGallery(
            [$asset, ...$this->assets],
            [(string) $asset->id(), ...$this->addedAssetIds]
        );
    }

    /**
     * @return Asset[]
     */
    public function toState(): array
    {
        return \array_filter(
            $this->assets,
            fn (Asset $asset) => \in_array((string) $asset->id(), $this->addedAssetIds),
        );
    }
}
