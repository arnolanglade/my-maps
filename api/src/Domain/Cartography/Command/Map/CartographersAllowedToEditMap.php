<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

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

    public function __toString(): string
    {
        return '{'.implode(',', $this->cartographers).'}';
    }
}
