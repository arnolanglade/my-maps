<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\MapGallery;

interface MapGallery
{
    /**
     * @throws \LogicException
     * @throws UnknowMedia
     */
    public function get($path);

    /**
     * @throws \LogicException
     */
    public function add($media): void;
}
