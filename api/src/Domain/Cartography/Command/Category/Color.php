<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Category;

final class Color
{
    private string $color;

    public function __construct(string $color)
    {
        if (0 === \Safe\preg_match('/^#(?:[0-9a-fA-F]{3}){1,2}$/', $color)) {
            throw new \InvalidArgumentException('The given color hexadecimal code is not valid');
        }

        $this->color = $color;
    }

    public function __toString(): string
    {
        return $this->color;
    }
}
