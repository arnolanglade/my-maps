<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\MarkerCategory\UseCase\ValidationRule;

use Symfony\Component\Validator\Constraint;

#[\Attribute]
final class OnlyAdministratorCanEditCategories extends Constraint
{
    public string $message;

    public function getTargets(): string
    {
        return self::CLASS_CONSTRAINT;
    }
}
