<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Write\Account\UseCase\ValidationRule\Superficial;

use MyMaps\Domain\Identity\Write\Account\Password;
use Symfony\Component\Validator\Context\ExecutionContextInterface;

final class PasswordShouldBeValid
{
    public static function validate(string $password, ExecutionContextInterface $context): void
    {
        try {
            Password::fromString($password);
        } catch (\InvalidArgumentException $e) {
            $context->buildViolation('account.passwordShouldBeValid')
                ->atPath('secondPassword')
                ->addViolation();
        }
    }
}
