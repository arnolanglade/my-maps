<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\ValidationRule;

use Symfony\Component\Validator\Constraint;

/** @Annotation */
final class OnlyMapOwnerAndAllowedCartographersCanEditMap extends Constraint
{
    public string $message;

    public function getTargets(): string
    {
        return self::CLASS_CONSTRAINT;
    }
}
