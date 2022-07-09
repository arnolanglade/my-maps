<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\UseCase\Map\ValidationRule;

use Symfony\Component\Validator\Constraint;

#[\Attribute]
final class OnlyCartographyCanCreateMap extends Constraint
{
}
