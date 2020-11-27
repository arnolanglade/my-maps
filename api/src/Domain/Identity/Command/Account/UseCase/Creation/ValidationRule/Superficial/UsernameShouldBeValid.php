<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Account\UseCase\Creation\ValidationRule\Superficial;

use MyMaps\Domain\Identity\Command\Account\Username;
use Symfony\Component\Validator\Context\ExecutionContextInterface;

final class UsernameShouldBeValid
{
    public static function validate(string $username, ExecutionContextInterface $context): void
    {
        try {
            new Username($username);
        } catch (\InvalidArgumentException $e) {
            $context->buildViolation('account.usernameShouldBeValid')
                ->addViolation();
        }
    }
}
