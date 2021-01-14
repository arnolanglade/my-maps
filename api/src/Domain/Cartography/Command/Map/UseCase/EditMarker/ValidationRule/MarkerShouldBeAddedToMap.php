<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\EditMarker\ValidationRule;

use Symfony\Component\Validator\Constraint;

/** @Annotation */
final class MarkerShouldBeAddedToMap extends Constraint
{
    public function getTargets(): string
    {
        return self::CLASS_CONSTRAINT;
    }
}
