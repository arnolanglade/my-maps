<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Gallery\UserInterface\Web;

use League\Flysystem\FilesystemOperator;
use MyMaps\Infrastructure\Application\Controller;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

final class GetPhoto implements Controller
{
    public function __construct(
        private FilesystemOperator $galleryFilesystem,
    ) {
    }

    public function __invoke($path): Response
    {
        $path = urldecode($path);
        $stream = $this->galleryFilesystem->readStream($path);

        return new StreamedResponse(function () use ($stream) {
            $out = fopen('php://output', 'wb');

            stream_copy_to_stream($stream, $out);

            fclose($out);
            fclose($stream);
        }, 200, [
            'Content-Transfer-Encoding', 'binary',
            'Content-Type' => $this->galleryFilesystem->mimeType($path),
            'Content-Length' => $this->galleryFilesystem->fileSize($path)
        ]);
    }
}
