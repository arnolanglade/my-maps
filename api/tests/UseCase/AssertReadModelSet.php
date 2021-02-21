<?php

declare(strict_types=1);

namespace MyMaps\Tests\UseCase;

trait AssertReadModelSet
{
    public function assertReadModelSetContainsElement(
        string $identifierColumn,
        array $readModelSet,
        array $expectedIdentifiers
    ): void {
        $actualIdentifiers = \array_column($readModelSet, $identifierColumn);

        \sort($expectedIdentifiers);
        \sort($actualIdentifiers);

        if ($actualIdentifiers !== $expectedIdentifiers) {
            $expectedIdentifiers = implode(',', $expectedIdentifiers);
            $actualIdentifiers = implode(',', $actualIdentifiers);

            throw new \Exception(
                "Expect '{$expectedIdentifiers}' but '{$actualIdentifiers}' given"
            );
        }
    }

    public function assertReadModelSetDoNotContainElement(
        string $identifierColumn,
        array $readModelSet,
        array $expectedIdentifiers
    ): void {
        $actualIdentifiers = \array_column($readModelSet, $identifierColumn);
        $foundIdentifiers = \array_filter(
            $actualIdentifiers,
            fn ($identifier) => \in_array($identifier, $expectedIdentifiers)
        );

        if (0 < \count($foundIdentifiers)) {
            $expectedIdentifiers = implode(',', $expectedIdentifiers);
            $actualIdentifiers = implode(',', $actualIdentifiers);

            throw new \Exception(
                "Expect '{$expectedIdentifiers}' but '{$actualIdentifiers}' given"
            );
        }
    }
}