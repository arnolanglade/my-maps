<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

final class UnknownMap extends \Exception
{
    public static function withId(MapId $mapId, int $code = 0, \Exception $previous = null): self
    {
        return new self(
            "There is no map with the id '{$mapId}'",
            $code,
            $previous
        );
    }
}
