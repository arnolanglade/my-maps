<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Map\Asset\Asset;

final class MapGallery
{
    /** @var Asset[] */
    private array $asset;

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
        return new MapGallery($asset, ...$this->asset);
    }
}
