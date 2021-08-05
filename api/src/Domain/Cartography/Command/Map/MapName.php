<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

final class MapName implements \Stringable
{
    private string $name;

    public function __construct(string $name)
    {
        if ('' === $name) {
            throw new \InvalidArgumentException('The name of the map should not be empty');
        }

        $this->name = $name;
    }

    public function __toString(): string
    {
        return $this->name;
    }
}
