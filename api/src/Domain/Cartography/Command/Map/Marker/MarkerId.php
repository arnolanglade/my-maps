<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\Marker;

final class MarkerId
{
    private string $markerId;

    public function __construct(string $markerId)
    {
        $this->markerId = $markerId;
    }

    public function equals(MarkerId $markerId): bool
    {
        return $this->markerId === $markerId->markerId;
    }

    public function __toString(): string
    {
        return $this->markerId;
    }
}
