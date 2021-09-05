<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Gallery\UserInterface\Web;

use League\Flysystem\FilesystemOperator;
use MyMaps\Infrastructure\Application\Controller;
use Symfony\Component\HttpFoundation\File\UploadedFile;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\String\Slugger\AsciiSlugger;

final class AddPhoto implements Controller
{
    public function __construct(
        private FilesystemOperator $galleryFilesystem,
    ) {
    }

    public function __invoke(string $mapId, Request $request): Response
    {
        $files = $request->files->all();
        /** @var UploadedFile $file */
        $slugger = new AsciiSlugger();
        foreach ($files as $file) {
            list($width, $height) = getimagesize($file->getRealPath());
            $filename = $slugger->slug("{$width}x{$height}-{$file->getClientOriginalName()}");
            $this->galleryFilesystem->write(
                "/maps/{$mapId}/{$filename}",
                $file->getContent()
            );
        }

        return new Response();
    }
}
