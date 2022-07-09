<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Cartographer\UserInterface\Web;

use MyMaps\Domain\Cartography\Query\UseCase\Cartographer\GetAllCartographersDataGridRows;
use MyMaps\Infrastructure\Application\Controller;
use MyMaps\Libraries\MessageBus\Query\QueryBus;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;

final class WebGetAllCartographersDataGridRows implements Controller
{
    public function __construct(
        private QueryBus $queryBus,
        private TokenStorageInterface $tokenStorage
    ) {
    }

    #[Route('/admin/cartographers', name: 'get_all_cartographers_data_grid_rows', format: 'json', methods: ['GET'])]
    public function __invoke(): Response
    {
        $cartographer = $this->tokenStorage->getToken()?->getUserIdentifier() ?? '';
        $response = $this->queryBus->handle(new GetAllCartographersDataGridRows($cartographer))->normalize();

        return new JsonResponse($response);
    }
}
