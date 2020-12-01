<?php

declare(strict_types=1);

namespace MyMaps\Libraries;

final class State
{
    /** @var array<string, mixed> */
    private array $state;
    /** @var string[] */
    private array $allowedKeys;

    /**
     * @param array<string, mixed> $state
     * @param string[] $allowedKeys
     */
    public function __construct(array $state, array $allowedKeys)
    {
        $this->state = $state;
        $this->allowedKeys = $allowedKeys;
    }

    /**
     * @return mixed
     */
    public function toObject(\Closure $buildBuild)
    {
        $availableKeys = \array_filter(
            \array_keys($this->state),
            fn(string $key) => \in_array($key, $this->allowedKeys)
        );

        if (\count($this->allowedKeys) !== \count($availableKeys)) {
            $implode = fn (array $keys) => \implode(', ', $keys);
            throw new \InvalidArgumentException(
                "The given state is invalid, allowed keys are {$implode($this->allowedKeys)}, given {$implode($availableKeys)}"
            );
        }

        return $buildBuild($this->state);
    }
}
