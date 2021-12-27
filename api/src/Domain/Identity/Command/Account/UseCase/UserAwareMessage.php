<?php

namespace MyMaps\Domain\Identity\Command\Account\UseCase;

interface UserAwareMessage
{
    public function user(): string;
}