<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Asset;

final class Filename
{
    public function __construct(private string $filename)
    {}

    public function toState(): string
    {
        return $this->filename;
    }
}
