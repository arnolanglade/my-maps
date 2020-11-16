<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Fixture;

final class Fixtures
{
    /** @var Fixture[] */
    private iterable $dataFixtures;

    /**
     * @param Fixture[] $dataFixtures
     */
    public function __construct(iterable $dataFixtures)
    {
        $this->dataFixtures = $dataFixtures;
    }

    public function load(): void
    {
        foreach ($this->dataFixtures as $dataFixture) {
            $dataFixture->load();
        }
    }
}
