<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\Edition;

use MyMaps\Libraries\MessageBus\Command\Command;
use Symfony\Component\Validator\Constraints as Assert;

/**
 * @Assert\GroupSequence({"EditMap", "Business"})
 * @MyMaps\Domain\Cartography\Command\Map\UseCase\ValidationRule\OnlyMapOwnerCanEditMap(groups={"Business"})
 */
final class EditMap implements Command
{
    public string $cartographer;
    private string $mapId;
    /** @Assert\Callback({"MyMaps\Domain\Cartography\Command\Map\UseCase\ValidationRule\Superficial\MapNameShouldBeValid", "validate"}) */
    private string $name;
    private string $description;
    /** @var string[] */
    private array $cartographerAllowedToEditMap;

    /**
     * @param string[] $cartographerAllowedToEditMap
     */
    public function __construct(
        string $mapId,
        string $name,
        string $description,
        array $cartographerAllowedToEditMap,
        string $cartographer = ''
    ) {
        $this->mapId = $mapId;
        $this->name = $name;
        $this->description = $description;
        $this->cartographerAllowedToEditMap = $cartographerAllowedToEditMap;
        $this->cartographer = $cartographer;
    }

    public function cartographer(): string
    {
        return $this->cartographer;
    }

    public function mapId(): string
    {
        return $this->mapId;
    }

    public function name(): string
    {
        return $this->name;
    }

    public function description(): string
    {
        return $this->description;
    }

    /**
     * @return string[]
     */
    public function cartographerAllowedToEditMap(): array
    {
        return $this->cartographerAllowedToEditMap;
    }
}
