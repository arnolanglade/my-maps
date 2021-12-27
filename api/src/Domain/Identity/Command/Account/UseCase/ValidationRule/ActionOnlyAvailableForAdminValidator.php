<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Account\UseCase\ValidationRule;

use MyMaps\Domain\Identity\Command\Account\Accounts;
use MyMaps\Domain\Identity\Command\Account\UnknownAccount;
use MyMaps\Domain\Identity\Command\Account\UseCase\AdministratorAwareMessage;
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
     * @param AdministratorAwareMessage $command
     *
     * {@inheritdoc}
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
