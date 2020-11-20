<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Cartographer;

interface Cartographers
{
    public function get(string $username);
}