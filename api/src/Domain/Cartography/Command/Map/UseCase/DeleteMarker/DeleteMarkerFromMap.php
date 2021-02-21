<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\DeleteMarker;

use MyMaps\Libraries\MessageBus\Command\Command;
use Symfony\Component\Validator\Constraints as Assert;

/**
 * @Assert\GroupSequence({"DeleteMarkerFromMap", "Business"})
 * @MyMaps\Domain\Cartography\Command\Map\UseCase\ValidationRule\OnlyMapOwnerAndAllowedCartographersCanEditMap(groups={"Business"})
 */
final class DeleteMarkerFromMap implements Command
{
    public string $cartographer;
    private string $mapId;
    private string $markerId;

    public function __construct(
        string $mapId,
        string $markerId,
        string $cartographer
    ) {
        $this->cartographer = $cartographer;
        $this->mapId = $mapId;
        $this->markerId = $markerId;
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
