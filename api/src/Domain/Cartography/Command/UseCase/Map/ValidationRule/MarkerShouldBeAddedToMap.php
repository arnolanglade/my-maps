<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\UseCase\Map\ValidationRule;

use Symfony\Component\Validator\Constraint;

#[\Attribute]
final class MarkerShouldBeAddedToMap extends Constraint
{
    public function getTargets(): string
    {
        return self::CLASS_CONSTRAINT;
    }
}
