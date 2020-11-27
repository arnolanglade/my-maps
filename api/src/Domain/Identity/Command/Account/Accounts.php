<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Account;

interface Accounts
{
    /**
     * @throws \LogicException
     * @throws UnknownAccount
     */
    public function getByUsername(Username $username): Account;

    /**
     * @throws \LogicException
     * @throws UnknownAccount
     */
    public function getByEmail(Email $email): Account;

    /**
     * @throws \LogicException
     * @throws UnknownAccount
     */
    public function getByToken(RenewalPasswordToken $token): Account;

    /**
     * @throws \LogicException
     */
    public function add(Account $account): void;
}
