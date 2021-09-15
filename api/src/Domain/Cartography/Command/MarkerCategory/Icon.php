<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\MarkerCategory;

final class Icon implements \Stringable
{
    public function __construct(private string $code)
    {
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
