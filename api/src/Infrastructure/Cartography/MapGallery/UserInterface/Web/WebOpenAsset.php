<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\MapGallery\UserInterface\Web;

use MyMaps\Domain\Cartography\Query\Asset\Asset;
use MyMaps\Domain\Cartography\Query\Asset\UnknownAsset;
use MyMaps\Domain\Cartography\Query\UseCase\Asset\OpenAsset;
use MyMaps\Infrastructure\Application\Controller;
use MyMaps\Libraries\MessageBus\Query\QueryBus;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;

final class WebOpenAsset implements Controller
{
    public function __construct(
        private QueryBus $queryBus,
        private TokenStorageInterface $tokenStorage,
    ) {
    }

    #[Route('/maps/{mapId}/gallery/{filter}/{filename}', name: 'open_asset', format: 'json', methods: ['GET'])]
    public function __invoke(string $mapId, string $filter, string $filename): Response
    {
        $cartographer = $this->tokenStorage->getToken()?->getUserIdentifier() ?? '';

        try {
            /** @var Asset $asset */
            $asset = $this->queryBus->handle(new OpenAsset(
                $cartographer,
                $mapId,
                $filename,
                $filter
            ));
        } catch (UnknownAsset) {
            return new Response(null, Response::HTTP_NOT_FOUND);
        }

        return new StreamedResponse(
            function () use ($asset) {
                $out = \Safe\fopen('php://output', 'wb');

                \Safe\stream_copy_to_stream($asset->content(), $out);

                \Safe\fclose($out);
                \Safe\fclose($asset->content());
            },
            Response::HTTP_OK,
            $asset->normalize(),
        );
    }
}
