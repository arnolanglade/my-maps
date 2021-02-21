<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\ValidationRule;

use MyMaps\Domain\Cartography\Command\Cartographer\Username;
use MyMaps\Domain\Cartography\Command\Map\MapId;
use MyMaps\Domain\Cartography\Command\Map\Maps;
use MyMaps\Domain\Cartography\Command\Map\UnknownMap;
use MyMaps\Domain\Cartography\Command\Map\UseCase\AddMarker\AddMarkerToMap;
use Symfony\Component\Validator\Constraint;
use Symfony\Component\Validator\ConstraintValidator;
use Symfony\Component\Validator\Exception\UnexpectedTypeException;

final class OnlyMapOwnerAndAllowedCartographersCanEditMapValidator extends ConstraintValidator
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
        if (!$constraint instanceof OnlyMapOwnerAndAllowedCartographersCanEditMap) {
            throw new UnexpectedTypeException($constraint, OnlyMapOwnerAndAllowedCartographersCanEditMap::class);
        }

        try {
            $map = $this->maps->get(new MapId($command->mapId()));

            if (!$map->isEditabledBy(new Username($command->cartographer()))) {
                $this->context->buildViolation('map.onlyMapOwnerAndAllowedCartographersCanEditMap', ['%mapName%' => (string) $map])
                    ->addViolation();
            }
        } catch (UnknownMap $exception) {
        }
    }
}
