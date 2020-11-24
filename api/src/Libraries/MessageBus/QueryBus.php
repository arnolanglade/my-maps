<?php

declare(strict_types=1);

namespace MyMaps\Libraries\MessageBus;

use Symfony\Component\Messenger\HandleTrait;
use Symfony\Component\Messenger\MessageBusInterface;

final class QueryBus implements MessageBus
{
    use HandleTrait { handle as private handleMessage; }

    public function __construct(MessageBusInterface $queryBus)
    {
        $this->messageBus = $queryBus;
    }

    /**
     * {@inheritdoc}
     */
    public function handle($query): ReadModel
    {
        return $this->handleMessage($query);
    }
}
