<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Cartographer\UseCase;

use MyMaps\Domain\Cartography\Query\Cartographer\Cartographers;
use MyMaps\Libraries\MessageBus\Query\Query;
use MyMaps\Libraries\MessageBus\Query\ReadModel;

final class GetAllCartographersDataGridRowsHandler implements Query
{
    public function __construct(private Cartographers $profiles)
    {
    }

    public function __invoke(GetAllCartographersDataGridRows $query): ReadModel
    {
        return $this->profiles->getAllCartographersDataGridRows($query->username());
    }
}
