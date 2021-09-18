<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\MapGallery;

final class Media
{
    public function __construct(
        public string $path
    ) {
    }
}
