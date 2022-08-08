<?php

namespace MyMaps\Infrastructure\Cartography\Cartographer;

use MyMaps\Domain\OnlyPerformedByPremiumCartographer;
use MyMaps\Domain\Cartography\Command\Cartographer\Cartographers;
use MyMaps\Domain\Cartography\Command\Cartographer\UnknownCartographer;
use MyMaps\Domain\Cartography\Command\Cartographer\Username;
use MyMaps\Libraries\MessageBus\Command\AccessDenied;
use Symfony\Component\Messenger\Envelope;
use Symfony\Component\Messenger\Middleware\MiddlewareInterface;
use Symfony\Component\Messenger\Middleware\StackInterface;

class CheckCartographerAccessPermission implements MiddlewareInterface
{
    public function __construct(private Cartographers $cartographers)
    {
    }

    /**
     * @throws AccessDenied
     */
    final public function handle(Envelope $envelope, StackInterface $stack): Envelope
    {
        /** @var OnlyPerformedByPremiumCartographer $message */
        $message = $envelope->getMessage();

        if (!$message instanceof OnlyPerformedByPremiumCartographer) {
            return $stack->next()->handle($envelope, $stack);
        }

        try {
            $cartographer = $this->cartographers->get(new Username($message->cartographer()));
            if (!$cartographer->isPremium()) {
                throw new AccessDenied();
            }
        } catch (UnknownCartographer) {
            throw new AccessDenied();
        }

        return $stack->next()->handle($envelope, $stack);
    }
}
