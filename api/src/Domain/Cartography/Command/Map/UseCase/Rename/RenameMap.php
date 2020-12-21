<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\Rename;

use MyMaps\Libraries\MessageBus\Command\Command;
use Symfony\Component\Validator\Constraints as Assert;

/**
 * @Assert\GroupSequence({"RenameMap", "Business"})
 * @MyMaps\Domain\Cartography\Command\Map\UseCase\ValidationRule\OnlyMapOwnerCanEditMap(groups={"Business"})
 */
final class RenameMap implements Command
{
    public string $cartographer;
    private string $mapId;
    /** @Assert\Callback({"MyMaps\Domain\Cartography\Command\Map\UseCase\ValidationRule\Superficial\MapNameShouldBeValid", "validate"}) */
    private string $newMapName;

    public function __construct(
        string $mapId,
        string $newMapName,
        string $cartographer = ''
    ) {
        $this->cartographer = $cartographer;
        $this->mapId = $mapId;
        $this->newMapName = $newMapName;
    }

    public function cartographer(): string
    {
        return $this->cartographer;
    }

    public function mapId(): string
    {
        return $this->mapId;
    }

    public function newMapName(): string
    {
        return $this->newMapName;
    }
}
