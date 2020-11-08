<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Write\Account;

interface Accounts
{
    /**
     * @throws \LogicException
     */
    public function getByUsername(Username $username): Account;

    /**
     * @throws \LogicException
     */
    public function add(Account $account): void;
}
