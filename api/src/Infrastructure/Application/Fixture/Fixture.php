<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Fixture;

interface Fixture
{
    public function load(): void;
}
