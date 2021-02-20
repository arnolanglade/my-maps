<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Cartographer\UseCase;

use MyMaps\Domain\Cartography\Query\Cartographer\Cartographers;
use MyMaps\Libraries\MessageBus\Query\ReadModel;

final class OpenProfileHandler
{
    private Cartographers $profiles;

    public function __construct(Cartographers $profiles)
    {
        $this->profiles = $profiles;
    }

    public function __invoke(OpenProfile $query): ReadModel
    {
        return $this->profiles->openProfile($query->username());
    }
}
