<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\Marker;

final class Address implements \Stringable
{
    public function __construct(private string $address)
    {
    }

    public function __toString(): string
    {
        return $this->address;
    }
}
