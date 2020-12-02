<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\AddMarker\ValidationRule\Superficial;

use MyMaps\Domain\Cartography\Command\Map\Marker\Location;
use MyMaps\Domain\Cartography\Command\Map\UseCase\AddMarker\AddMarkerToMap;
use Symfony\Component\Validator\Context\ExecutionContextInterface;

final class MarkerLocationShouldBeValid
{
    /**
     * @param AddMarkerToMap $command
     */
    public static function validate($command, ExecutionContextInterface $context): void
    {
        try {
            new Location($command->latitude(), $command->longitude());
        } catch (\OutOfRangeException $e) {
            $context->buildViolation('map.markerLocationShouldBeValid')
                ->addViolation();
        }
    }
}
