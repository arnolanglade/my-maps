<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\UseCase\Map;

use MyMaps\Libraries\MessageBus\Command\Command;
use Symfony\Component\Validator\Constraints as Assert;

#[Assert\GroupSequence(['DeleteMarkerFromMap', 'Business'])]
#[ValidationRule\OnlyMapOwnerAndAllowedCartographersCanEditMap(groups: ['Business'])]
final class DeleteMarkerFromMap implements Command
{
    public function __construct(
        public string $mapId,
        public string $markerId,
        public string $cartographer
    ) {
    }
}
