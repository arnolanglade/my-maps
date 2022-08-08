<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Map\UserInterface\Web;

use MyMaps\Domain\Cartography\Command\UseCase\Map\AddAssetToMapGallery;
use MyMaps\Infrastructure\Application\Controller;
use MyMaps\Infrastructure\Cartography\MapGallery\UserInterface\Web\WebOpenMapGallery;
use MyMaps\Libraries\MessageBus\Command\AccessDenied;
use MyMaps\Libraries\MessageBus\Command\CommandBus;
use Ramsey\Uuid\Uuid;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Exception\AccessDeniedHttpException;
use Symfony\Component\HttpKernel\HttpKernelInterface;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;

final class WebAddAssetMapToGallery implements Controller
{
    public function __construct(
        private CommandBus $commandBus,
        private TokenStorageInterface $tokenStorage,
        private HttpKernelInterface $kernel,
    ) {
    }

    #[Route('/maps/{mapId}/gallery', name: 'add_asset_to_map_gallery', format: 'json', methods: ['POST'])]
    public function __invoke(string $mapId, Request $request): Response
    {
        $cartographer = $this->tokenStorage->getToken()?->getUserIdentifier() ?? '';
        $files = $request->files->all();

        foreach ($files as $file) {
            $data = @\exif_read_data($file->getRealPath());
            /** @var array{COMPUTED: array{Height: int, Width: int}, DateTimeOriginal: string, Orientation: int} $exifData */
            $exifData = false === $data ? [] : $data;

            try {
                $this->commandBus->handle(new AddAssetToMapGallery(
                    Uuid::uuid4()->toString(),
                    $mapId,
                    $cartographer,
                    $file->getClientOriginalName(),
                    $file->getContent(),
                    $exifData
                ));
            } catch (AccessDenied $exception) {
                throw new AccessDeniedHttpException('Access denied', $exception);
            }
        }

        $attributes['_controller'] = WebOpenMapGallery::class;
        $attributes['mapId'] = $mapId;
        $subRequest = $request->duplicate([], null, $attributes);

        return $this->kernel->handle($subRequest, HttpKernelInterface::SUB_REQUEST);
    }
}
