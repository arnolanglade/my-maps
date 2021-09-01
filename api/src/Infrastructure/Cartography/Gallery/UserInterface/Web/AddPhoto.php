<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Gallery\UserInterface\Web;

use League\Flysystem\FilesystemOperator;
use MyMaps\Infrastructure\Application\Controller;
use Symfony\Component\HttpFoundation\File\UploadedFile;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

final class AddPhoto implements Controller
{
    public function __construct(
        private FilesystemOperator $galleryStorage,
    ) {
    }

    public function __invoke(string $mapId, Request $request): Response
    {
        $files = $request->files->all();
        /** @var UploadedFile $file */
        foreach ($files as $file) {
            $this->galleryStorage->write("/gallery/{$mapId}/{$file->getClientOriginalName()}", $file->getContent());
        }

        return new Response();
    }
}
