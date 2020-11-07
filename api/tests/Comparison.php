<?php

declare(strict_types=1);

namespace MyMaps\Tests;

use Coduo\PHPMatcher\PHPMatcher;

trait Comparison
{
    /**
     * @throws \Exception
     */
    public function assertSameArrays(array $actualArray, array $expectedArray): void
    {
        $matcher = new PHPMatcher();
        $match = $matcher->match(
            $actualArray,
            $expectedArray
        );

        if (false === $match) {
            $backtrace = (string)$matcher->backtrace();
            throw new \Exception("Expected data are not valid: {$matcher->error()} \n Backtrace: \n {$backtrace}");
        }
    }
}
