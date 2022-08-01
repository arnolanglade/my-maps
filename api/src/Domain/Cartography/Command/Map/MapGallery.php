<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Map\Asset\Asset;

/**
 * @phpstan-import-type State from Asset as AssetState
 */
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

    public static function fromState(string $state): self
    {
        /** @var AssetState[] $mapGallery */
        $mapGallery = \Safe\json_decode($state, true);

        return new self(
            \array_map(
                fn (array $asset): Asset => Asset::fromState($asset),
                $mapGallery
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
     * @return AssetState[]
     */
    public function toState(): array
    {
        return \array_map(
            fn (Asset $asset) => $asset->toState(),
            \array_filter(
                $this->assets,
                fn (Asset $asset) => \in_array((string) $asset->id(), $this->addedAssetIds),
            )
        );
    }
}
