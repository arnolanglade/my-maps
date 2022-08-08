<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\UseCase\Account\ValidationRule;

use MyMaps\Domain\OnlyPerformedAdministrator;
use MyMaps\Domain\Identity\Command\Account\Accounts;
use MyMaps\Domain\Identity\Command\Account\UnknownAccount;
use MyMaps\Domain\Identity\Command\Account\Username;
use Symfony\Component\Validator\Constraint;
use Symfony\Component\Validator\ConstraintValidator;
use Symfony\Component\Validator\Exception\UnexpectedTypeException;

final class ActionOnlyAvailableForAdminValidator extends ConstraintValidator
{
    public function __construct(private Accounts $accounts)
    {
    }

    /**
     * @param OnlyPerformedAdministrator $command
     */
    public function validate($command, Constraint $constraint): void
    {
        if (!$constraint instanceof ActionOnlyAvailableForAdmin) {
            throw new UnexpectedTypeException($constraint, ActionOnlyAvailableForAdmin::class);
        }

        try {
            $account = $this->accounts->getByUsername(new Username($command->administrator()));
        } catch (UnknownAccount) {
            return;
        }

        if (!$account->isAdmin()) {
            $this->context->buildViolation('onlyAdministratorCanDoThing')
                ->addViolation();
        }
    }
}
