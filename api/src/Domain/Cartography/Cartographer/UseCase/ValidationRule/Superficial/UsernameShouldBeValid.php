<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Cartographer\UseCase\ValidationRule\Superficial;

use MyMaps\Domain\Cartography\Cartographer\Username;
use Symfony\Component\Validator\Context\ExecutionContextInterface;

final class UsernameShouldBeValid
{
    public static function validate(string $username, ExecutionContextInterface $context): void
    {
        try {
            new Username($username);
        } catch (\InvalidArgumentException $e) {
            $context->buildViolation('cartographer.usernameShouldBeValid')
                ->addViolation();
        }
    }
}
