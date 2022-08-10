<?php

namespace MyMaps\Infrastructure\Cartography\Cartographer;

use MyMaps\Domain\Cartography\Command\Cartographer\Cartographers;
use MyMaps\Domain\Cartography\Command\Cartographer\UnknownCartographer;
use MyMaps\Domain\Cartography\Command\Cartographer\Username;
use MyMaps\Domain\OnlyPerformedAdministrator;
use MyMaps\Domain\OnlyPerformedByPremiumCartographer;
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

        try {
            if ($message instanceof OnlyPerformedByPremiumCartographer) {
                $cartographer = $this->cartographers->get(new Username($message->cartographer()));
                if (!$cartographer->isPremium()) {
                    throw new AccessDenied();
                }
            }

            if ($message instanceof OnlyPerformedAdministrator) {
                $cartographer = $this->cartographers->get(new Username($message->administrator()));
                if (!$cartographer->isAdmin()) {
                    throw new AccessDenied();
                }
            }
        } catch (UnknownCartographer) {
            throw new AccessDenied();
        }

        return $stack->next()->handle($envelope, $stack);
    }
}
