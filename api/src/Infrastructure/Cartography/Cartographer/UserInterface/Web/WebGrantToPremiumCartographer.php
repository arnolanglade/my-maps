<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Cartographer\UserInterface\Web;

use MyMaps\Domain\Cartography\Command\Cartographer\UseCase\GrantToPremiumCartographer;
use MyMaps\Infrastructure\Application\Controller;
use MyMaps\Libraries\MessageBus\Command\CommandBus;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;

final class WebGrantToPremiumCartographer implements Controller
{
    public function __construct(
        private TokenStorageInterface $tokenStorage,
        private CommandBus $commandBus
    ) {
    }

    #[Route(
        '/admin/cartographer/{cartographer}/grant-to-premium-cartographer',
        name: 'grant_to_premium_cartographer',
        methods: ['POST'],
        format: 'json'
    )]
    public function __invoke(string $cartographer): Response
    {
        $administrator = $this->tokenStorage->getToken()?->getUsername() ?? '';
        $this->commandBus->handle(new GrantToPremiumCartographer($administrator, $cartographer));

        return new JsonResponse();
    }
}
