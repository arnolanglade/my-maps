<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Account\UseCase\ValidationRule\Superficial;

use MyMaps\Domain\Identity\Command\Account\Email;
use Symfony\Component\Validator\Context\ExecutionContextInterface;

final class EmailShouldBeValid
{
    public static function validate(string $email, ExecutionContextInterface $context): void
    {
        try {
            new Email($email);
        } catch (\InvalidArgumentException $e) {
            $context->buildViolation('account.emailShouldBeValid')
                ->addViolation();
        }
    }
}
