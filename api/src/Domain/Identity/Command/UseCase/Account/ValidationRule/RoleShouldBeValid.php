<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\UseCase\Account\ValidationRule;

use MyMaps\Domain\Identity\Command\Account\Role;
use Symfony\Component\Validator\Context\ExecutionContextInterface;

final class RoleShouldBeValid
{
    public static function validate(string $role, ExecutionContextInterface $context): void
    {
        try {
            new Role($role);
        } catch (\InvalidArgumentException) {
            $context->buildViolation('account.roleDoesNotExist')
                ->addViolation();
        }
    }
}
