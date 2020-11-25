<?php

declare(strict_types=1);

namespace MyMaps\Libraries\MessageBus\Command;

interface CommandBus
{
    /**
     * @throws \Throwable
     */
    public function handle(Command $message): void;
}
