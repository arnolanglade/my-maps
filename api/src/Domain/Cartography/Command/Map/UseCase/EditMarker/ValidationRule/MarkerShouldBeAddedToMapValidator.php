<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\EditMarker\ValidationRule;

use MyMaps\Domain\Cartography\Command\Map\MapId;
use MyMaps\Domain\Cartography\Command\Map\Maps;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerId;
use MyMaps\Domain\Cartography\Command\Map\UnknownMap;
use MyMaps\Domain\Cartography\Command\Map\UseCase\AddMarker\AddMarkerToMap;
use Symfony\Component\Validator\Constraint;
use Symfony\Component\Validator\ConstraintValidator;
use Symfony\Component\Validator\Exception\UnexpectedTypeException;

final class MarkerShouldBeAddedToMapValidator extends ConstraintValidator
{
    private Maps $maps;

    public function __construct(Maps $maps)
    {
        $this->maps = $maps;
    }

    /**
     * {@inheritdoc}
     *
     * @param AddMarkerToMap $command
     */
    public function validate($command, Constraint $constraint): void
    {
        if (!$constraint instanceof MarkerShouldBeAddedToMap) {
            throw new UnexpectedTypeException($constraint, MarkerShouldBeAddedToMap::class);
        }

        try {
            $map = $this->maps->get(new MapId($command->mapId()));

            if (!$map->hasMarker(new MarkerId($command->markerId()))) {
                $this->context->buildViolation('map.markerShouldBeAddedToMap')
                    ->addViolation();
            }
        } catch (UnknownMap $exception) {
        }
    }
}
