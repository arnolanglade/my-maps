<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\UseCase\Map\ValidationRule;

use Symfony\Component\Validator\Constraint;

#[\Attribute]
final class OnlyMapOwnerAndAllowedCartographersCanEditMap extends Constraint
{
    public string $message;

    public function getTargets(): string
    {
        return self::CLASS_CONSTRAINT;
    }
}
