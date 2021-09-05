<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Gallery\UserInterface\Web;

use League\Flysystem\FilesystemException;
use League\Flysystem\FilesystemOperator;
use League\Flysystem\FilesystemReader;
use Liip\ImagineBundle\Imagine\Cache\CacheManager;
use Liip\ImagineBundle\Service\FilterService;
use MyMaps\Infrastructure\Application\Controller;
use Symfony\Component\HttpFoundation\File\UploadedFile;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;
use Symfony\Component\Routing\RouterInterface;

final class OpenGallery implements Controller
{
    public function __construct(
        private FilesystemOperator $galleryFilesystem,
        private CacheManager $cacheManager,
        private FilterService $filterService,
        private RouterInterface $router,
    ) {
    }

    public function __invoke(string $mapId, Request $request): Response
    {
        $context = $this->router->getContext();
        $context->setBaseUrl('/api');

        try {
            $files = [];
            $galleryPath = "/maps/{$mapId}/";
            $listing = $this->galleryFilesystem->listContents(
                $galleryPath,
                FilesystemReader::LIST_DEEP
            );
            $width = $height = 1;

            /** @var \League\Flysystem\StorageAttributes $item */
            foreach ($listing as $item) {
                $test = $this->router->generate(
                    'get_photo',
                    [
                        'path' => urlencode($item->path())
                    ],
                    UrlGeneratorInterface::ABSOLUTE_URL
                );
                preg_match('/\/(\d+)x(\d+)\-/', $item->path(), $matches);
                $files[] = [
                    'src' => $test,
                    'key' => $item->path(),
                    'width' => $matches[1],
                    'height' => $matches[2],
                ];
            }
        } catch (FilesystemException $exception) {
            // handle the error
        }

        return new JsonResponse($files);
    }
}
