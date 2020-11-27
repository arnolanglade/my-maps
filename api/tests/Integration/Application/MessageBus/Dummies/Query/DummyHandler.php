<?php

declare(strict_types=1);

namespace MyMaps\Tests\Integration\Application\MessageBus\Dummies\Query;

use MyMaps\Libraries\MessageBus\Query\ReadModel;
use Symfony\Component\Messenger\Handler\MessageHandlerInterface;

final class DummyHandler implements MessageHandlerInterface
{
    public function __invoke(DummyQuery $query): ReadModel
    {
        return new class() implements ReadModel {
            public function normalize(): array
            {
                return [
                    'a_result',
                ];
            }
        };
    }
}
