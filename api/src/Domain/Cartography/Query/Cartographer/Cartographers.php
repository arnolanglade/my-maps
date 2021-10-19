<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Cartographer;

use MyMaps\Libraries\MessageBus\Query\ReadModel;

interface Cartographers
{
    /**
     * @throws \LogicException
     * @throws UnknownProfile
     */
    public function openProfile(string $username): ReadModel;

    /**
     * @throws \LogicException
     */
    public function askForAllCartographers(string $cartographer): ReadModel;

    /**
     * @throws \LogicException
     */
    public function getAllCartographersDataGridRows(string $username): ReadModel;
}
