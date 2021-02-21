<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\Creation;

use MyMaps\Libraries\MessageBus\Command\Command;
use Symfony\Component\Validator\Constraints as Assert;

/**
 * @Assert\GroupSequence({"CreateMap", "Business"})
 */
final class CreateMap implements Command
{
    /** @Assert\Callback({"MyMaps\Domain\Cartography\Command\Map\UseCase\ValidationRule\Superficial\MapNameShouldBeValid", "validate"}) */
    private string $name;
    private string $description;
    /** @var string[] */
    private array $cartographersAllowedToEditMap;
    /** @MyMaps\Domain\Cartography\Command\Map\UseCase\Creation\ValidationRule\OnlyCartographyCanCreateMap(groups={"Business"})  */
    public string $cartographer;
    public string $mapId;

    /**
     * @param string[] $cartographersAllowedToEditMap
     */
    public function __construct(
        string $name,
        string $description,
        array $cartographersAllowedToEditMap,
        string $cartographer = '',
        string $mapId = ''
    ) {
        $this->name = $name;
        $this->description = $description;
        $this->cartographersAllowedToEditMap = $cartographersAllowedToEditMap;
        $this->mapId = $mapId;
        $this->cartographer = $cartographer;
    }

    public function mapId(): string
    {
        return $this->mapId;
    }

    public function mane(): string
    {
        return $this->name;
    }

    public function description(): string
    {
        return $this->description;
    }

    public function cartographer(): string
    {
        return $this->cartographer;
    }

    /**
     * @return string[]
     */
    public function cartographersAllowedToEditMap(): array
    {
        return $this->cartographersAllowedToEditMap;
    }
}
