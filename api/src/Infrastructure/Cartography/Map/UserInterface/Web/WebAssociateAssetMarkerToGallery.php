<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Map\UserInterface\Web;

use MyMaps\Domain\Cartography\Command\Map\UseCase\AssociateAssetToMarkerGallery;
use MyMaps\Infrastructure\Application\Controller;
use MyMaps\Libraries\MessageBus\Command\CommandBus;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\HttpKernelInterface;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;

final class WebAssociateAssetMarkerToGallery implements Controller
{
    public function __construct(
        private CommandBus $commandBus,
        private TokenStorageInterface $tokenStorage,
        private HttpKernelInterface $kernel,
    ) {
    }

    #[Route('/maps/{mapId}/markers/{markerId}/add-assets', name: 'associate_asset_to_marker_gallery', format: 'json', methods: ['POST'])]
    public function __invoke(string $mapId, string $markerId, Request $request): Response
    {
        $cartographer = $this->tokenStorage->getToken()?->getUserIdentifier() ?? '';
        /** @var string $content */
        $content = $request->getContent();
        /** @var string[] $assets */
        $assets = \Safe\json_decode($content, true);

        $this->commandBus->handle(
            new AssociateAssetToMarkerGallery(
                $mapId,
                $markerId,
                $assets,
                $cartographer,
            )
        );

        $attributes['_controller'] = WebOpenMap::class;
        $attributes['mapId'] = $mapId;
        $subRequest = $request->duplicate([], null, $attributes);

        return $this->kernel->handle($subRequest, HttpKernelInterface::SUB_REQUEST);
    }
}
