<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Cartographer\UserInterface\Web;

use MyMaps\Domain\Cartography\Query\Cartographer\UseCase\AskForAllCartographers;
use MyMaps\Infrastructure\Application\Controller;
use MyMaps\Libraries\MessageBus\Query\QueryBus;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;

final class WebGrantToPremiumCartographer implements Controller
{
    public function __construct(
        private TokenStorageInterface $tokenStorage
    ) {
    }

    #[Route(
        '/admin/cartographer/grant-to-premium-cartographer',
        name: 'grant_to_premium_cartographer',
        methods: ['POST'],
        format: 'json'
    )]
    public function __invoke(): Response
    {
        $cartographer = $this->tokenStorage->getToken()?->getUsername() ?? '';
//        $response = $this->queryBus->handle(new AskForAllCartographers($cartographer))->normalize();

        return new JsonResponse([]);
    }
}
