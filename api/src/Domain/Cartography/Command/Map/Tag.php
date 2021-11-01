<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

final class Tag
{
    public function __construct(private string $tag)
    {
        if (!\in_array($this->tag, ['none', 'city', 'travel'])) {
            throw new \InvalidArgumentException("The given tag $tag is not valid");
        }
    }

    public static function city(): self
    {
        return new self('city');
    }

    public static function travel(): self
    {
        return new self('travel');
    }

    public function none(): self
    {
        return new self('none');
    }

    public function toState(): string
    {
        return $this->tag;
    }
}
