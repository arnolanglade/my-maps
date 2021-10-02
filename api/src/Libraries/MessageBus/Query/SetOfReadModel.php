<?php

declare(strict_types=1);

namespace MyMaps\Libraries\MessageBus\Query;

final class SetOfReadModel implements ReadModel
{
    /**
     * @param \Generator<int,ReadModel, mixed, void>|ReadModel[]|array $readModels
     */
    public function __construct(private iterable $readModels)
    {
    }

    public static function empty(): self
    {
        return new self([]);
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
