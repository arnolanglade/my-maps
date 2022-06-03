<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Asset;

final class TookAt
{
    private \DateTimeImmutable $date;

    public function __construct(string $date)
    {
        $this->date = new \Safe\DateTimeImmutable($date);
    }

    public function toState(): string
    {
        return $this->date->format('Y-m-d H:i:s');
    }
}
