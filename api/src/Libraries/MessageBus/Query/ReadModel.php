<?php

declare(strict_types=1);

namespace MyMaps\Libraries\MessageBus\Query;

interface ReadModel
{
    /**
     * @return array<mixed, mixed>
     */
    public function normalize(): array;
}
