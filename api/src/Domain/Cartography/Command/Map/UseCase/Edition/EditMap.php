<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\Edition;

use MyMaps\Libraries\MessageBus\Command\Command;
use Symfony\Component\Validator\Constraints as Assert;

/**
 * @Assert\GroupSequence({"EditMap", "Business"})
 * @MyMaps\Domain\Cartography\Command\Map\UseCase\ValidationRule\OnlyMapOwnerAndAllowedCartographersCanEditMap(groups={"Business"})
 */
final class EditMap implements Command
{
    public string $cartographer;
    private string $mapId;
    /** @Assert\Callback({"MyMaps\Domain\Cartography\Command\Map\UseCase\ValidationRule\Superficial\MapNameShouldBeValid", "validate"}) */
    private string $name;
    private string $description;
    /** @var string[] */
    private array $cartographersAllowedToEditMap;

    /**
     * @param string[] $cartographersAllowedToEditMap
     */
    public function __construct(
        string $mapId,
        string $name,
        string $description,
        array $cartographersAllowedToEditMap,
        string $cartographer = ''
    ) {
        $this->mapId = $mapId;
        $this->name = $name;
        $this->description = $description;
        $this->cartographersAllowedToEditMap = $cartographersAllowedToEditMap;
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
    public function cartographersAllowedToEditMap(): array
    {
        return $this->cartographersAllowedToEditMap;
    }
}
