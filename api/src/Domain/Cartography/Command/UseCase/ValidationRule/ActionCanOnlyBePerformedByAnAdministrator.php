<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\UseCase\ValidationRule;

use Symfony\Component\Validator\Constraint;

#[\Attribute]
final class ActionCanOnlyBePerformedByAnAdministrator extends Constraint
{
    public function getTargets(): string
    {
        return self::CLASS_CONSTRAINT;
    }
}
