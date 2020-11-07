<?php

declare(strict_types=1);

namespace MyMaps\Tests\Integration\Application\Exception\Message;

use Symfony\Component\Messenger\Handler\MessageHandlerInterface;

final class InvalidCommandHandler implements MessageHandlerInterface
{
    public function __invoke(InvalidCommand $command): void
    {
    }
}
