<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\MarkerCategory;

final class MarkerCategoryCode implements \Stringable
{
    private string $code;

    public function __construct(string $code)
    {
        if ('' === $code) {
            throw new \InvalidArgumentException('The given code should not be empty');
        }

        $this->code = $code;
    }

    public function __toString(): string
    {
        return \strtolower(\str_replace(' ', '-', $this->code));
    }
}
