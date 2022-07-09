<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\MarkerCategory\UserInterface\Web;

use MyMaps\Domain\Cartography\Query\UseCase\MarkerCategory\AskForAllCategories;
use MyMaps\Infrastructure\Application\Controller;
use MyMaps\Libraries\MessageBus\Query\QueryBus;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;

final class WebAskForAllMarkerCategories implements Controller
{
    public function __construct(private QueryBus $queryBus, private TokenStorageInterface $tokenStorage)
    {
    }

    #[Route('/categories', name: 'ask_for_all_categories', format: 'json', methods: ['GET'])]
    public function __invoke(): Response
    {
        $cartographer = $this->tokenStorage->getToken()?->getUserIdentifier() ?? '';
        $response = $this->queryBus->handle(new AskForAllCategories($cartographer))->normalize();

        return new JsonResponse($response);
    }
}
