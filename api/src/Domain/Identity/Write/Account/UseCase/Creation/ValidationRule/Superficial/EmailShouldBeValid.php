<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Write\Account\UseCase\Creation\ValidationRule\Superficial;

use MyMaps\Domain\Identity\Write\Account\Email;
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
