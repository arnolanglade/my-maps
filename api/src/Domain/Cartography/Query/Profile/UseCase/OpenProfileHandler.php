<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Profile\UseCase;

use MyMaps\Domain\Cartography\Query\Cartographer\Profile\Profile;
use MyMaps\Domain\Cartography\Query\Map\Maps;
use MyMaps\Libraries\MessageBus\Query\ReadModel;

final class OpenProfileHandler
{
    private Maps $maps;

    public function __construct(Maps $maps)
    {
        $this->maps = $maps;
    }

    public function __invoke(OpenProfile $query): ReadModel
    {
        return new Profile('', '');
    }
}
