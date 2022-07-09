<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\UseCase\Account\ValidationRule;

use Symfony\Component\Validator\Constraint;

#[\Attribute]
final class RenewalPasswordTokenShouldBeGenerated extends Constraint
{
}
