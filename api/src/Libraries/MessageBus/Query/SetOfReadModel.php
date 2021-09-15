<?php

declare(strict_types=1);

namespace MyMaps\Libraries\MessageBus\Query;

final class SetOfReadModel implements ReadModel
{
    /**
     * @param \Generator<int,ReadModel, mixed, void> $readModels
     */
    public function __construct(private \Generator $readModels)
    {
    }

    /**
     * @return array<mixed, mixed>
     */
    public function normalize(): array
    {
        $normalizedResult = [];
        foreach ($this->readModels as $readModel) {
            $normalizedResult[] = $readModel->normalize();
        }

        return $normalizedResult;
    }
}
