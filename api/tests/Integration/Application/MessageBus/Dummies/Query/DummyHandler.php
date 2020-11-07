<?php

declare(strict_types=1);

namespace MyMaps\Tests\Integration\Application\MessageBus\Dummies\Query;

use Symfony\Component\Messenger\Handler\MessageHandlerInterface;

final class DummyHandler implements MessageHandlerInterface
{
    public function __invoke(DummyQuery $query): string
    {
        return 'a_result';
    }
}
