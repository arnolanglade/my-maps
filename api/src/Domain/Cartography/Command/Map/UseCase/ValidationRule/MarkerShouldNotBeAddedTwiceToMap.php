<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\ValidationRule;

use Symfony\Component\Validator\Constraint;

#[\Attribute]
final class MarkerShouldNotBeAddedTwiceToMap extends Constraint
{
    public function getTargets(): string
    {
        return self::CLASS_CONSTRAINT;
    }
}
