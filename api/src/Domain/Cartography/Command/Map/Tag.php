<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

final class Tag
{
    public function __construct(private string $tag)
    {
    }

    public static function city(): self
    {
        return new self('city');
    }

    public static function travel(): self
    {
        return new self('travel');
    }

    public function toState(): string
    {
        return $this->tag;
    }
}
