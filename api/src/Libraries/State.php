<?php

declare(strict_types=1);

namespace MyMaps\Libraries;

final class State
{
    /**
     * @param array<string, mixed> $state
     * @param string[]             $allowedKeys
     */
    public function __construct(
        private array $state,
        private array $allowedKeys
    ) {
    }

    /**
     * @return mixed
     */
    public function toObject(\Closure $buildBuild)
    {
        $foundKeys = \array_filter(
            \array_keys($this->state),
            fn (string $key) => \in_array($key, $this->allowedKeys)
        );

        if (\count($this->allowedKeys) !== \count($foundKeys)) {
            $implode = fn (array $keys) => \implode(', ', $keys);
            throw new \InvalidArgumentException("The given state is invalid, allowed keys are {$implode($this->allowedKeys)}, given {$implode($foundKeys)}");
        }

        return $buildBuild($this->state);
    }
}
