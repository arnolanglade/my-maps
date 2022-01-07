<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\MapGallery\UserInterface\Web;

use MyMaps\Domain\Cartography\Command\Map\UseCase\AddAssetToMarkerGallery;
use MyMaps\Infrastructure\Application\Controller;
use MyMaps\Libraries\MessageBus\Command\CommandBus;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;

final class WebAddAssetMarkerToGallery implements Controller
{
    public function __construct(
        private CommandBus $commandBus,
        private TokenStorageInterface $tokenStorage,
    ) {
    }

    #[Route('/maps/{mapId}/markers/{markerId}/add-assets', name: 'add_asset_to_marker_gallery', format: 'json', methods: ['POST'])]
    public function __invoke(string $mapId, string $markerId, Request $request): Response
    {
        $cartographer = $this->tokenStorage->getToken()?->getUserIdentifier() ?? '';
        /** @var string $content */
        $content = $request->getContent();
        /** @var string[] $assets */
        $assets = \Safe\json_decode($content, true);

        $this->commandBus->handle(
            new AddAssetToMarkerGallery(
                $mapId,
                $markerId,
                $assets,
                $cartographer,
            )
        );

        return new Response('', Response::HTTP_OK);
    }
}
