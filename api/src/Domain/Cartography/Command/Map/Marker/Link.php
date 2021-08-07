<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\Marker;

final class Link implements \Stringable
{
    public function __construct(private string $url)
    {
    }

    public function __toString(): string
    {
        return $this->url;
    }
}
