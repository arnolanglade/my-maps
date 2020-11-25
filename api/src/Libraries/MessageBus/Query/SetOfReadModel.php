<?php

declare(strict_types=1);

namespace MyMaps\Libraries\MessageBus\Query;

final class SetOfReadModel implements ReadModel
{
    /** @var \Generator<ReadModel> */
    private $readModels;

    /**
     * @param \Generator<ReadModel> $readModels
     */
    public function __construct(\Generator $readModels)
    {
        $this->readModels = $readModels;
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
