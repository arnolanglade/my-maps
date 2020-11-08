<?php

declare(strict_types=1);

namespace MyMaps\Libraries\MessageBus;

use Symfony\Component\Messenger\Envelope;

interface MessageBus
{
    /**
     * @param object|Envelope $message
     *
     * @return mixed
     *
     * @throws \Exception
     */
    public function handle($message);
}
