<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Map\Asset\Asset;

final class MapGallery
{
    /** @var Asset[] */
    private array $asset;
    /** @var string[] */
    private array $addedAsset = [];

    public function __construct(Asset ...$asset)
    {
        $this->asset = $asset;
    }

    public static function empty(): self
    {
        return new self();
    }

    public function add(Asset $asset): self
    {
        $this->addedAsset[] = (string) $asset->id();

        return new MapGallery($asset, ...$this->asset);
    }

    /**
     * @return array<int, array{path: string, mapId: string, filename: string, width: int, height: int, addedBy: string}>
     */
    public function toState(): array
    {
        return [
            'mapGallery' => \array_map(
                fn (Asset $asset) => $asset->toState(),
                $this->asset
            ),
            'assetToCreate' => $this->addedAsset,
        ];
    }
}
