<?php

declare(strict_types=1);

namespace MyMaps\Libraries\MessageBus\Query;

interface QueryBus
{
    /**
     * @throws \Throwable
     */
    public function handle(Query $message): ReadModel;
}
