<?php

declare(strict_types=1);

namespace MyMaps\Libraries\MessageBus\Command;

interface EventBus
{
    /**
     * @throws \Throwable
     */
    public function handle(Event $message): void;
}
