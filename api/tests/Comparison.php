<?php

declare(strict_types=1);

namespace MyMaps\Tests;

use Coduo\PHPMatcher\Backtrace\InMemoryBacktrace;
use Coduo\PHPMatcher\PHPMatcher;

trait Comparison
{
    /**
     * @throws \Exception
     */
    public function assertSameArrays(array $actualArray, array $expectedArray): void
    {
        $matcher = new PHPMatcher(new InMemoryBacktrace());
        $match = $matcher->match(
            $actualArray,
            $expectedArray
        );

        if (false === $match) {
            $backtrace = (string)$matcher->backtrace();
            throw new \Exception("Expected data are not valid: {$matcher->error()} \n Backtrace: \n {$backtrace}");
        }

    }
    /**
     * @throws \Exception
     */
    public function assertSameJsonResponse(string $actualJson, string $expectedJson): void
    {
        $matcher = new PHPMatcher(new InMemoryBacktrace());
        $match = $matcher->match(
            $actualJson,
            $expectedJson
        );

        if (false === $match) {
            throw new \Exception(
                "Expected data are not valid: {$matcher->error()} \n Backtrace: \n {$matcher->backtrace()}"
            );
        }
    }
}
