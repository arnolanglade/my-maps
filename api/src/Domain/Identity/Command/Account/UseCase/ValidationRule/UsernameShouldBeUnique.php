<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Account\UseCase\ValidationRule;

use Symfony\Component\Validator\Constraint;

#[\Attribute]
final class UsernameShouldBeUnique extends Constraint
{
}
