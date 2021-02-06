<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Category;

final class Icon
{
    private string $code;

    public function __construct(string $code)
    {
        $this->code = $code;
    }

    public static function none(): self
    {
        return new Icon('');
    }

    public function __toString(): string
    {
        return $this->code;
    }
}
