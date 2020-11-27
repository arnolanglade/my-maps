<?php

declare(strict_types=1);

namespace MyMaps\Libraries\MessageBus\Query;

use Symfony\Component\Messenger\HandleTrait;
use Symfony\Component\Messenger\MessageBusInterface;

final class MessengerQueryBus implements QueryBus
{
    use HandleTrait { handle as private handleMessage; }

    public function __construct(MessageBusInterface $queryBus)
    {
        $this->messageBus = $queryBus;
    }

    /**
     * {@inheritdoc}
     */
    public function handle(Query $query): ReadModel
    {
        return $this->handleMessage($query);
    }
}
