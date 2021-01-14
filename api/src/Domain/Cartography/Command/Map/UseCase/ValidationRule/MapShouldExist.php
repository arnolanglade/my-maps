<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\ValidationRule;

use Symfony\Component\Validator\Constraint;

/** @Annotation */
final class MapShouldExist extends Constraint
{
}
