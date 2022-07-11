<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Cartographer\Username;

final class CartographersAllowedToEditMap implements \Stringable
{
    /**
     * @param string[] $cartographers
     */
    public function __construct(private array $cartographers)
    {
    }

    public static function fromState(string $state): CartographersAllowedToEditMap
    {
        /* @phpstan-ignore-next-line */
        return new self(\Safe\json_decode($state, true));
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
