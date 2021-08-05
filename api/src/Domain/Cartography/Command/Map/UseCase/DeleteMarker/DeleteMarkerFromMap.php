<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\DeleteMarker;

use MyMaps\Libraries\MessageBus\Command\Command;
use MyMaps\Domain\Cartography\Command\Map\UseCase\ValidationRule;
use Symfony\Component\Validator\Constraints as Assert;

#[Assert\GroupSequence(["DeleteMarkerFromMap", "Business"])]
#[ValidationRule\OnlyMapOwnerAndAllowedCartographersCanEditMap(groups: ['Business'])]
final class DeleteMarkerFromMap implements Command
{
    public function __construct(
        private string $mapId,
        private string $markerId,
        public string $cartographer
    ) {
    }

    public function cartographer(): string
    {
        return $this->cartographer;
    }

    public function mapId(): string
    {
        return $this->mapId;
    }

    public function markerId(): string
    {
        return $this->markerId;
    }
}
