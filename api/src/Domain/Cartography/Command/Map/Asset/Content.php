<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\Asset;

final class Content implements \Stringable
{
    public function __construct(private string $content)
    {
    }

    public function __toString(): string
    {
        return $this->content;
    }
}
