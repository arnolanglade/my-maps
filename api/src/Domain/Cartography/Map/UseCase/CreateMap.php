<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Map\UseCase;

use Symfony\Component\Validator\Constraints as Assert;

/**
 * @Assert\GroupSequence({"CreateMap", "Business"})
 */
final class CreateMap
{
    private string $mapId;
    /** @Assert\Callback({"MyMaps\Domain\Cartography\Map\UseCase\ValidationRule\Superficial\MapNameShouldBeValid", "validate"}) */
    private string $name;

    public function __construct(string $mapId, string $name)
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
