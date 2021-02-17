<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

final class CartographerAllowedToEditMap
{
    private array $cartographers;

    public function __construct(array $cartographers)
    {
        $this->cartographers = $cartographers;
    }

    public function __toString(): string
    {
        return '{'.implode(',', $this->cartographers).'}';
    }
}
