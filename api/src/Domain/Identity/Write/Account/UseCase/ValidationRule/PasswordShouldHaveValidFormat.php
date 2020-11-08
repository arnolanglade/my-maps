<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Write\Account\UseCase\ValidationRule;

use MyMaps\Domain\Identity\Write\Account\Password;
use Symfony\Component\Validator\Context\ExecutionContextInterface;

final class PasswordShouldHaveValidFormat
{
    public static function validate(string $password, ExecutionContextInterface $context): void
    {
        try {
            Password::fromString($password);
        } catch (\InvalidArgumentException $e) {
            $context->buildViolation('account.passwordShouldHaveValidFormat')
                ->atPath('secondPassword')
                ->addViolation();
        }
    }
}
