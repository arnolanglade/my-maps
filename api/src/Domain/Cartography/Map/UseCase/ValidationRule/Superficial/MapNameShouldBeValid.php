<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Map\UseCase\ValidationRule\Superficial;

use MyMaps\Domain\Identity\Write\Account\Username;
use Symfony\Component\Validator\Context\ExecutionContextInterface;

final class MapNameShouldBeValid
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
