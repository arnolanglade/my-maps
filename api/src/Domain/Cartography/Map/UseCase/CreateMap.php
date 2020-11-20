<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Map\UseCase;

use Symfony\Component\Validator\Constraints as Assert;

/**
 * @Assert\GroupSequence({"CreateMap", "Business"})
 */
final class CreateMap
{
    public string $mapName;

    public function __construct(string $mapName)
    {
        $this->mapName = $mapName;
    }

    public function mapName(): string
    {
        return $this->mapName;
    }
}
