<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\AddMarker\ValidationRule;

use MyMaps\Domain\Cartography\Command\Cartographer\Username;
use MyMaps\Domain\Cartography\Command\Map\MapId;
use MyMaps\Domain\Cartography\Command\Map\Maps;
use MyMaps\Domain\Cartography\Command\Map\UnknownMap;
use MyMaps\Domain\Cartography\Command\Map\UseCase\AddMarker\AddMarkerToMap;
use Symfony\Component\Validator\Constraint;
use Symfony\Component\Validator\ConstraintValidator;
use Symfony\Component\Validator\Exception\UnexpectedTypeException;

final class OnlyMapOwnerCanAddMarkerOnMapValidator extends ConstraintValidator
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
        if (!$constraint instanceof OnlyMapOwnerCanAddMarkerOnMap) {
            throw new UnexpectedTypeException($constraint, OnlyMapOwnerCanAddMarkerOnMap::class);
        }

        try {
            $map = $this->maps->get(new MapId($command->mapId()));

            if (!$map->isOwnedBy(new Username($command->cartographer()))) {
                $this->context->buildViolation('map.onlyMapOwnerCanAddMarkerOnMap', ['%mapName%' => (string) $map])
                    ->addViolation();
            }
        } catch (UnknownMap $exception) {
        }
    }
}
