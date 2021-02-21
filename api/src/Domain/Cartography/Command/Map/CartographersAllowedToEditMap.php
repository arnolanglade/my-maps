<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Cartographer\Username;

final class CartographersAllowedToEditMap
{
    /** @var string[] */
    private array $cartographers;

    /**
     * @param string[] $cartographers
     */
    public function __construct(array $cartographers)
    {
        $this->cartographers = $cartographers;
    }

    public function contains(Username $username): bool
    {
        return \in_array((string) $username, $this->cartographers);
    }

    public function __toString(): string
    {
        return '{'.implode(',', $this->cartographers).'}';
    }
}
