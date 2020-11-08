<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Write\Account\UseCase\ValidationRule;

use MyMaps\Domain\Identity\Write\Account\UseCase\ChangeAccountPassword;
use MyMaps\Domain\Identity\Write\Account\UseCase\CreateAnAccount;
use Symfony\Component\Validator\Context\ExecutionContextInterface;

final class BothPasswordShouldMatch
{
    /**
     * @param CreateAnAccount|ChangeAccountPassword $account
     */
    public static function validate($account, ExecutionContextInterface $context): void
    {
        if ($account->password !== $account->secondPassword) {
            $context->buildViolation('account.BothPasswordShouldMatch')
                ->addViolation();
        }
    }
}
