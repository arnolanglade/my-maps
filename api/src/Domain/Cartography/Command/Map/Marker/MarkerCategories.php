<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\Marker;

use MyMaps\Domain\Cartography\Command\MarkerCategory\MarkerCategoryCode;

final class MarkerCategories
{
    /** @var MarkerCategoryCode[] */
    private array $categoryCodes;

    public function __construct(MarkerCategoryCode ...$categoryCodes)
    {
        $this->categoryCodes = $categoryCodes;
    }

    public static function fromCodes(string ...$categoryCodes): self
    {
        return new self(
            ...\array_map(
                fn (string $code) => new MarkerCategoryCode(str_replace(' ', '-', $code)),
                $categoryCodes
            )
        );
    }

    /**
     * @return string[]
     */
    public function toArray(): array
    {
        return \array_map(
            fn (MarkerCategoryCode $code) => (string) $code,
            $this->categoryCodes
        );
    }
}
