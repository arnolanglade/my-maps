<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Cartographer\UseCase;

use MyMaps\Domain\Cartography\Query\Cartographer\Cartographers;
use MyMaps\Libraries\MessageBus\Query\ReadModel;

final class AskForAllCartographersHandler
{
    public function __construct(private Cartographers $profiles)
    {
    }

    public function __invoke(AskForAllCartographers $query): ReadModel
    {
        return $this->profiles->askForAllCartographers($query->cartographer());
    }
}
