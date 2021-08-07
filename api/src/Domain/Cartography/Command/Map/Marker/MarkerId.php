<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\Marker;

final class MarkerId implements \Stringable
{
    public function __construct(private string $markerId)
    {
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
