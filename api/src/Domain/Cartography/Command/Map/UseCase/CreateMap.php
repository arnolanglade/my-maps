<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase;

use Symfony\Component\Validator\Constraints as Assert;

/**
 * @Assert\GroupSequence({"CreateMap", "Business"})
 */
final class CreateMap
{
    /** @Assert\Callback({"MyMaps\Domain\Cartography\Command\Map\UseCase\ValidationRule\Superficial\MapNameShouldBeValid", "validate"}) */
    private string $name;
    public string $mapId;

    public function __construct(string $name, string $mapId = '')
    {
        $this->name = $name;
        $this->mapId = $mapId;
    }

    public function mapId(): string
    {
        return $this->mapId;
    }

    public function mane(): string
    {
        return $this->name;
    }
}
