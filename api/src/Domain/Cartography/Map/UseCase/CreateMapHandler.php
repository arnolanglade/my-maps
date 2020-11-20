<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Map\UseCase;

use MyMaps\Domain\Identity\Write\Account\Account;
use MyMaps\Domain\Identity\Write\Account\Accounts;

final class CreateMapHandler
{
    public function __invoke(CreateMap $command): void
    {
    }
}
