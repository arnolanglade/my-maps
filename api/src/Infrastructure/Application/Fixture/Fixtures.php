<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Fixture;

final class Fixtures
{
    /**
     * @param Fixture[] $dataFixtures
     */
    public function __construct(private iterable $dataFixtures)
    {
    }

    public function load(): void
    {
        foreach ($this->dataFixtures as $dataFixture) {
            $dataFixture->load();
        }
    }
}
