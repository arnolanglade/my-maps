<?php

namespace MyMaps\Domain\Identity\Command\Account\UseCase;

interface AdministratorAwareMessage
{
    public function administrator(): string;
}
