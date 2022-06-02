<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Asset;

final class TookAt
{
    public function __construct(private string $date)
    {
    }

    public function toState(): string
    {
        return $this->date;
    }
}
