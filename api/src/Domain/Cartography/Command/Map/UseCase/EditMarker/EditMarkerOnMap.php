<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\EditMarker;

use MyMaps\Libraries\MessageBus\Command\Command;
use Symfony\Component\Validator\Constraints as Assert;

/**
 * @Assert\GroupSequence({"EditMarkerOnMap", "Business"})
 * @MyMaps\Domain\Cartography\Command\Map\UseCase\EditMarker\ValidationRule\MarkerShouldBeAddedToMap(groups={"Business"})
 * @MyMaps\Domain\Cartography\Command\Map\UseCase\ValidationRule\OnlyMapOwnerCanEditMap(groups={"Business"})
 */
final class EditMarkerOnMap implements Command
{
    public string $cartographer;
    /** @MyMaps\Domain\Cartography\Command\Map\UseCase\ValidationRule\MapShouldExist() */
    private string $mapId;
    private string $markerId;
    private string $name;
    /** @var string[] */
    private array $categories;

    /**
     * @param string[] $categories
     */
    public function __construct(
        string $mapId,
        string $markerId,
        string $name,
        array $categories,
        string $cartographer = ''
    ) {
        $this->cartographer = $cartographer;
        $this->mapId = $mapId;
        $this->markerId = $markerId;
        $this->name = $name;
        $this->categories = $categories;
    }

    public function cartographer(): string
    {
        return $this->cartographer;
    }

    public function mapId(): string
    {
        return $this->mapId;
    }

    public function markerId(): string
    {
        return $this->markerId;
    }

    public function name(): string
    {
        return $this->name;
    }

    /**
     * @return string[]
     */
    public function categories(): array
    {
        return $this->categories;
    }
}
