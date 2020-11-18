<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Write\Account\UseCase\ResetPassword\ValidationRule;

use Symfony\Component\Validator\Constraint;

/** @Annotation */
final class RenewalPasswordTokenShouldBeGenerated extends Constraint
{
}
