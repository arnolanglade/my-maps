<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\MapGallery\UserInterface\Web;

use MyMaps\Domain\Cartography\Command\MapGallery\UseCase\AddMediaToGallery;
use MyMaps\Infrastructure\Application\Controller;
use MyMaps\Libraries\MessageBus\Command\CommandBus;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

final class WebAddMediaToGallery implements Controller
{
    public function __construct(
        private CommandBus $commandBus
    ) {
    }

    #[Route('/maps/{mapId}/gallery', name: 'add_media_to_map_gallery', format: 'json', methods: ['POST'])]
    public function __invoke(Request $request): Response
    {
        $this->commandBus->handle(new AddMediaToGallery());

        return new Response();
    }
}
