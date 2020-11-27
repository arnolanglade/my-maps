<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Account\UseCase\ResetPassword\ValidationRule\Superficial;

use MyMaps\Domain\Identity\Command\Account\Password;
use Symfony\Component\Validator\Context\ExecutionContextInterface;

final class PasswordShouldBeValid
{
    public static function validate(string $password, ExecutionContextInterface $context): void
    {
        try {
            Password::fromString($password);
        } catch (\InvalidArgumentException $e) {
            $context->buildViolation('account.passwordShouldBeValid')
                ->addViolation();
        }
    }
}
