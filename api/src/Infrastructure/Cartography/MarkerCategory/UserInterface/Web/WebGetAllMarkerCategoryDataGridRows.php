<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\MarkerCategory\UserInterface\Web;

use MyMaps\Domain\Cartography\Query\UseCase\MarkerCategory\GetAllMarkerCategoryDataGridRows;
use MyMaps\Infrastructure\Application\Controller;
use MyMaps\Libraries\MessageBus\Query\QueryBus;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;

final class WebGetAllMarkerCategoryDataGridRows implements Controller
{
    public function __construct(private QueryBus $queryBus, private TokenStorageInterface $tokenStorage)
    {
    }

    #[Route('/admin/categories', name: 'get_all_marker_category_data_grid_rows', format: 'json', methods: ['GET'])]
    public function __invoke(): Response
    {
        $cartographer = $this->tokenStorage->getToken()?->getUserIdentifier() ?? '';
        $response = $this->queryBus->handle(new GetAllMarkerCategoryDataGridRows($cartographer))->normalize();

        return new JsonResponse($response);
    }
}
