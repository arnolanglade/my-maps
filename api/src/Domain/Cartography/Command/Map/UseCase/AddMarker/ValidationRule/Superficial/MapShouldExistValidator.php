<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\AddMarker\ValidationRule\Superficial;

use MyMaps\Domain\Cartography\Command\Cartographer\Username;
use MyMaps\Domain\Cartography\Command\Map\MapId;
use MyMaps\Domain\Cartography\Command\Map\Maps;
use MyMaps\Domain\Cartography\Command\Map\UnknownMap;
use MyMaps\Domain\Cartography\Command\Map\UseCase\AddMarker\AddMarkerToMap;
use Symfony\Component\Validator\Constraint;
use Symfony\Component\Validator\ConstraintValidator;
use Symfony\Component\Validator\Exception\UnexpectedTypeException;

final class MapShouldExistValidator extends ConstraintValidator
{
    private Maps $maps;

    public function __construct(Maps $maps)
    {
        $this->maps = $maps;
    }

    /**
     * {@inheritdoc}
     */
    public function validate($mapId, Constraint $constraint): void
    {
        if (!$constraint instanceof MapShouldExist) {
            throw new UnexpectedTypeException($constraint, MapShouldExist::class);
        }

        try {
            $this->maps->get(new MapId($mapId));
        } catch (UnknownMap $exception) {
            $this->context->buildViolation('map.unknownMap')
                ->addViolation();
        }
    }
}
