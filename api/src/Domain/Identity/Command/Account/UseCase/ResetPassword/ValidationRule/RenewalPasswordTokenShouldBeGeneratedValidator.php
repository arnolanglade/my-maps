<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Account\UseCase\ResetPassword\ValidationRule;

use MyMaps\Domain\Identity\Command\Account\Accounts;
use MyMaps\Domain\Identity\Command\Account\RenewalPasswordToken;
use MyMaps\Domain\Identity\Command\Account\UnknownAccount;
use Symfony\Component\Validator\Constraint;
use Symfony\Component\Validator\ConstraintValidator;
use Symfony\Component\Validator\Exception\UnexpectedTypeException;

final class RenewalPasswordTokenShouldBeGeneratedValidator extends ConstraintValidator
{
    private Accounts $accounts;

    public function __construct(Accounts $accounts)
    {
        $this->accounts = $accounts;
    }

    /**
     * {@inheritdoc}
     */
    public function validate($token, Constraint $constraint): void
    {
        if (!$constraint instanceof RenewalPasswordTokenShouldBeGenerated) {
            throw new UnexpectedTypeException($constraint, RenewalPasswordTokenShouldBeGenerated::class);
        }

        try {
            $this->accounts->getByToken(new RenewalPasswordToken($token));
        } catch (UnknownAccount $exception) {
            $this->context->buildViolation('account.renewalTokenPasswordShouldBeGenerated')
                ->addViolation();
        }
    }
}
