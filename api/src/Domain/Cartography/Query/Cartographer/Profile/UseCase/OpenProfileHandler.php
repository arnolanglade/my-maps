<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Cartographer\Profile\UseCase;

use MyMaps\Domain\Cartography\Query\Cartographer\Profile\Profiles;
use MyMaps\Libraries\MessageBus\Query\ReadModel;

final class OpenProfileHandler
{
    private Profiles $profiles;

    public function __construct(Profiles $profiles)
    {
        $this->profiles = $profiles;
    }

    public function __invoke(OpenProfile $query): ReadModel
    {
        return $this->profiles->get($query->username());
    }
}
