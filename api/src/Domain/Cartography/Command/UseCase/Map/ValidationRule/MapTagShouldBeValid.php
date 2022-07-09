<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\UseCase\Map\ValidationRule;

use MyMaps\Domain\Cartography\Command\Map\Tag;
use Symfony\Component\Validator\Context\ExecutionContextInterface;

final class MapTagShouldBeValid
{
    /**
     * @param string $tag
     */
    public static function validate($tag, ExecutionContextInterface $context): void
    {
        try {
            new Tag($tag);
        } catch (\InvalidArgumentException) {
            $context->buildViolation('map.tagShouldBeValid')
                ->addViolation();
        }
    }
}
