<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Write\Account\UseCase\Creation\ValidationRule;

use MyMaps\Domain\Identity\Write\Account\Accounts;
use MyMaps\Domain\Identity\Write\Account\UnknownAccount;
use MyMaps\Domain\Identity\Write\Account\Username;
use Symfony\Component\Validator\Constraint;
use Symfony\Component\Validator\ConstraintValidator;
use Symfony\Component\Validator\Exception\UnexpectedTypeException;

final class UsernameShouldBeUniqueValidator extends ConstraintValidator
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
        if (!$constraint instanceof UsernameShouldBeUnique) {
            throw new UnexpectedTypeException($constraint, UsernameShouldBeUnique::class);
        }

        try {
            $this->accounts->getByUsername(new Username($username));

            $this->context->buildViolation('account.usernameShouldBeUnique')
                ->addViolation();
        } catch (UnknownAccount $exception) {
        }
    }
}
