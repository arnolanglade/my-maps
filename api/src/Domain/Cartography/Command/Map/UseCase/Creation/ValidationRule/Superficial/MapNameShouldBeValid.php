<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\Creation\ValidationRule\Superficial;

use MyMaps\Domain\Cartography\Command\Map\MapName;
use Symfony\Component\Validator\Context\ExecutionContextInterface;

final class MapNameShouldBeValid
{
    public static function validate(string $name, ExecutionContextInterface $context): void
    {
        try {
            new MapName($name);
        } catch (\InvalidArgumentException $e) {
            $context->buildViolation('map.nameShouldBeValid')
                ->addViolation();
        }
    }
}
