<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\Asset;

use Symfony\Component\String\Slugger\AsciiSlugger;

final class Filename implements \Stringable
{
    public function __construct(private string $filename)
    {
    }

    public function __toString(): string
    {
        $fileInfo = new \SplFileInfo($this->filename);
        $extension = $fileInfo->getExtension();
        $basename = $fileInfo->getBasename($fileInfo->getExtension());
        $filename = (new AsciiSlugger())->slug($basename)->toString();

        return "{$filename}.{$extension}";
    }
}
