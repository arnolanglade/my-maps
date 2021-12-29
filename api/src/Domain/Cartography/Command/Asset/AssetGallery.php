<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Asset;

interface AssetGallery
{
    /**
     * @throws \LogicException
     */
    public function add(Asset $asset): void;
}
