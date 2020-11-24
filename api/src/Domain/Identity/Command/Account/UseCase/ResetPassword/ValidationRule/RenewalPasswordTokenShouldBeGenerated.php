<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Account\UseCase\ResetPassword\ValidationRule;

use Symfony\Component\Validator\Constraint;

/** @Annotation */
final class RenewalPasswordTokenShouldBeGenerated extends Constraint
{
}
