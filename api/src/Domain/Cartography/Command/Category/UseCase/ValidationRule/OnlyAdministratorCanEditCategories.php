<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Category\UseCase\ValidationRule;

use Symfony\Component\Validator\Constraint;

/** @Annotation */
final class OnlyAdministratorCanEditCategories extends Constraint
{
    public string $message;

    public function getTargets(): string
    {
        return self::CLASS_CONSTRAINT;
    }
}
