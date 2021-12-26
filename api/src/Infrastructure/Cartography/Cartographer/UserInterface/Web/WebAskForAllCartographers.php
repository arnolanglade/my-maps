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

final class WebAskForAllCartographers implements Controller
{
    public function __construct(
        private QueryBus $queryBus,
        private TokenStorageInterface $tokenStorage
    ) {
    }

    #[Route('/cartographers', name: 'ask_for_all_cartographers', format: 'json', methods: ['GET'])]
    public function __invoke(): Response
    {
        $cartographer = $this->tokenStorage->getToken()?->getUserIdentifier() ?? '';
        $response = $this->queryBus->handle(new AskForAllCartographers($cartographer))->normalize();

        return new JsonResponse($response);
    }
}
