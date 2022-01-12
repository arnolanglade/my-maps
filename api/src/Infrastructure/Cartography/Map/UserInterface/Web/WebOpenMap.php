<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Map\UserInterface\Web;

use MyMaps\Domain\Cartography\Query\Map\UseCase\OpenMap;
use MyMaps\Infrastructure\Application\Controller;
use MyMaps\Libraries\MessageBus\Query\QueryBus;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Messenger\Exception\HandlerFailedException;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;

final class WebOpenMap implements Controller
{
    public function __construct(
        private QueryBus $queryBus,
        private TokenStorageInterface $tokenStorage
    ) {
    }

    #[Route('/maps/{mapId}', name: 'open_map', format: 'json', methods: ['GET'])]
    public function __invoke(string $mapId): Response
    {
        $cartographer = $this->tokenStorage->getToken()?->getUserIdentifier() ?? '';
        try {
            $response = $this->queryBus->handle(new OpenMap($mapId, $cartographer, false))->normalize();
        } catch (HandlerFailedException $e) {
            return new Response(null, 204);
        }

        return new JsonResponse($response);
    }
}
