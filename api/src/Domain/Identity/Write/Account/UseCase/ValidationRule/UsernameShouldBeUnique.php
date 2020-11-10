<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Write\Account\UseCase\ValidationRule;

use Symfony\Component\Validator\Constraint;

/** @Annotation */
final class UsernameShouldBeUnique extends Constraint
{
}
