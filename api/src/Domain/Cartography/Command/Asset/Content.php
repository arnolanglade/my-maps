<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Asset;

final class Content
{
    public function __construct(private string $content)
    {}

    public function toState(): string
    {
        return $this->content;
    }
}
