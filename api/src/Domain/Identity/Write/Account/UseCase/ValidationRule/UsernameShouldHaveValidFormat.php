<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Write\Account\UseCase\ValidationRule;

use MyMaps\Domain\Identity\Write\Account\Username;
use Symfony\Component\Validator\Context\ExecutionContextInterface;

final class UsernameShouldHaveValidFormat
{
    public static function validate(string $username, ExecutionContextInterface $context): void
    {
        try {
            new Username($username);
        } catch (\InvalidArgumentException $e) {
            $context->buildViolation('account.usernameShouldHaveValidFormat')
                ->addViolation();
        }
    }
}
