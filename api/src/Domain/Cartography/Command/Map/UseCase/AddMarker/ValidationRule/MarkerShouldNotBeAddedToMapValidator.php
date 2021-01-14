<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\AddMarker\ValidationRule;

use MyMaps\Domain\Cartography\Command\Map\MapId;
use MyMaps\Domain\Cartography\Command\Map\Maps;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerId;
use MyMaps\Domain\Cartography\Command\Map\UnknownMap;
use MyMaps\Domain\Cartography\Command\Map\UseCase\AddMarker\AddMarkerToMap;
use MyMaps\Domain\Cartography\Command\Map\UseCase\AddMarker\ValidationRule\MarkerShouldNotBeAddedToMap;
use Symfony\Component\Validator\Constraint;
use Symfony\Component\Validator\ConstraintValidator;
use Symfony\Component\Validator\Exception\UnexpectedTypeException;

final class MarkerShouldNotBeAddedToMapValidator extends ConstraintValidator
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
        if (!$constraint instanceof MarkerShouldNotBeAddedToMap) {
            throw new UnexpectedTypeException($constraint, MarkerShouldNotBeAddedToMap::class);
        }

        try {
            $map = $this->maps->get(new MapId($command->mapId()));

            if ($map->hasMarker(new MarkerId($command->markerId()))) {
                $this->context->buildViolation('map.markerIsAlreadyAddedToMap')
                    ->addViolation();
            }
        } catch (UnknownMap $exception) {
        }
    }
}
