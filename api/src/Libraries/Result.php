<?php

declare(strict_types=1);

namespace MyMaps\Libraries;

final class Result
{
    private $result;

    public function __construct($result)
    {
        $this->result = $result;
    }

    public function normalize(): array
    {
        if (!is_iterable($this->result)) {
            return $this->result->normalize();
        }

        $normalizedResult = [];
        foreach ($this->result as $result) {
            $normalizedResult[] = $result->normalize();
        }

        return $normalizedResult;
    }
}
