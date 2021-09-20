<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\MapGallery\UserInterface\Web;

use MyMaps\Domain\Cartography\Query\MapGallery\UseCase\OpenMediaFromGallery;
use MyMaps\Infrastructure\Application\Controller;
use MyMaps\Libraries\MessageBus\Query\QueryBus;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;

final class WebOpenMediaFromGallery implements Controller
{
    public function __construct(
        private QueryBus $queryBus,
        private TokenStorageInterface $tokenStorage,
    ) {
    }

    #[Route('/maps/{mapId}/gallery/{media}', name: 'open_media_from_map_gallery', format: 'json', methods: ['GET'])]
    public function __invoke(string $mapId, string $media): Response
    {
        $cartographer = $this->tokenStorage->getToken()?->getUserIdentifier() ?? '';
        $media = $this->queryBus->handle(new OpenMediaFromGallery(
            $cartographer,
            $mapId,
            $media,
        ))->normalize();

        return new StreamedResponse(
                function () use ($media) {
                    $out = \Safe\fopen('php://output', 'wb');

                    \Safe\stream_copy_to_stream($media['content'], $out);

                    \Safe\fclose($out);
                    \Safe\fclose($media['content']);
                },
            Response::HTTP_OK,
            [
                'Content-Transfer-Encoding' => 'binary',
                'Content-Type' => $media['Content-Type'],
                'Content-Length' => $media['Content-Length'],
            ],
        );
    }
}
