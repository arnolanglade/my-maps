<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\AddMarker\ValidationRule\Superficial;

use Symfony\Component\Validator\Constraint;

/** @Annotation */
final class MapShouldExist extends Constraint
{
}
