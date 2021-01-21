<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

final class Description
{
    private string $description;

    public function __construct(string $description)
    {
        $this->description = $description;
    }

    public function __toString(): string
    {
        return $this->description;
    }
}
