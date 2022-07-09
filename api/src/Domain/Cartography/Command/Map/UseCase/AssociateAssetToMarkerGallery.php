<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase;

use MyMaps\Libraries\MessageBus\Command\Command;

final class AssociateAssetToMarkerGallery implements Command
{
    public function __construct(
        public string $mapId,
        public string $markerId,
        /** @var string[] */
        public array $assets,
        public string $cartographer,
    ) {
    }
}
