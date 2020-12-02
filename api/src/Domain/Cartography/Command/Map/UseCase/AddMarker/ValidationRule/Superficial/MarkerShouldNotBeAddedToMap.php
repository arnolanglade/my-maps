<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\AddMarker\ValidationRule\Superficial;

use Symfony\Component\Validator\Constraint;

/** @Annotation */
final class MarkerShouldNotBeAddedToMap extends Constraint
{
    public function getTargets(): string
    {
        return self::CLASS_CONSTRAINT;
    }
}
