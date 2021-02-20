<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Cartographer\Profile;

use MyMaps\Domain\Cartography\Query\Cartographer\Profile\UnknownProfile;
use MyMaps\Libraries\MessageBus\Query\ReadModel;

interface Profiles
{
    /**
     * @throws \LogicException
     * @throws UnknownProfile
     */
    public function get(string $username): ReadModel;
}
