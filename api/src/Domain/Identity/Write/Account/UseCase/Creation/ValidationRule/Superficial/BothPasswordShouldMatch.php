<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Write\Account\UseCase\Creation\ValidationRule\Superficial;

use MyMaps\Domain\Identity\Write\Account\UseCase\Creation\CreateAnAccount;
use Symfony\Component\Validator\Context\ExecutionContextInterface;

final class BothPasswordShouldMatch
{
    /**
     * @param CreateAnAccount $account
     */
    public static function validate($account, ExecutionContextInterface $context): void
    {
        if ($account->password() !== $account->secondPassword()) {
            $context->buildViolation('account.BothPasswordShouldMatch')
                ->atPath('secondPassword')
                ->addViolation();
        }
    }
}
