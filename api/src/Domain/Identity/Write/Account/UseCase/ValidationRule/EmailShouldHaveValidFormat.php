<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Write\Account\UseCase\ValidationRule;

use MyMaps\Domain\Identity\Write\Account\Email;
use Symfony\Component\Validator\Context\ExecutionContextInterface;

final class EmailShouldHaveValidFormat
{
    public static function validate(string $email, ExecutionContextInterface $context): void
    {
        try {
            new Email($email);
        } catch (\InvalidArgumentException $e) {
            $context->buildViolation('account.emailShouldHaveValidFormat')
                ->addViolation();
        }
    }
}
