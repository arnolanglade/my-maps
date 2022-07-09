<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Map\UserInterface\Web;

use MyMaps\Domain\Cartography\Query\UseCase\Map\FindCartographerMaps;
use MyMaps\Infrastructure\Application\Controller;
use MyMaps\Libraries\MessageBus\Query\QueryBus;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;

final class WebFindCartographerMaps implements Controller
{
    public function __construct(
        private QueryBus $queryBus,
        private TokenStorageInterface $tokenStorage
    ) {
    }

    #[Route('/maps', name: 'find_cartographer_maps', format: 'json', methods: ['GET'])]
    public function __invoke(Request $request): Response
    {
        $cartographer = $this->tokenStorage->getToken()?->getUserIdentifier() ?? '';
        $response = $this->queryBus->handle(new FindCartographerMaps($cartographer))->normalize();

        return new JsonResponse($response);
    }
}
