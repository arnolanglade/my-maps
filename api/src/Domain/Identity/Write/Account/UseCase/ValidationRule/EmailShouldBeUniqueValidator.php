<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Write\Account\UseCase\ValidationRule;

use MyMaps\Domain\Identity\Write\Account\Accounts;
use MyMaps\Domain\Identity\Write\Account\UnknownAccount;
use MyMaps\Domain\Identity\Write\Account\Username;
use Symfony\Component\Validator\Constraint;
use Symfony\Component\Validator\ConstraintValidator;
use Symfony\Component\Validator\Exception\UnexpectedTypeException;

final class EmailShouldBeUniqueValidator extends ConstraintValidator
{
    private Accounts $accounts;

    public function __construct(Accounts $accounts)
    {
        $this->accounts = $accounts;
    }

    /**
     * {@inheritdoc}
     */
    public function validate($username, Constraint $constraint): void
    {
        if (!$constraint instanceof EmailShouldBeUnique) {
            throw new UnexpectedTypeException($constraint, EmailShouldBeUnique::class);
        }

        try {
            $this->accounts->getByUsername(new Username($username));

            $this->context->buildViolation('account.emailShouldBeUnique')
                ->addViolation();
        } catch (UnknownAccount $exception) {
        }
    }
}
