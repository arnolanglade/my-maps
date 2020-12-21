<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\Creation\ValidationRule;

use Symfony\Component\Validator\Constraint;

/** @Annotation */
final class OnlyCartographyCanCreateMap extends Constraint
{
}
