<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Cartographer;

interface Cartographers
{
    /**
     * @throws \LogicException
     * @throws UnknownCartographer
     */
    public function get(Username $username): Cartographer;

    /**
     * @throws \LogicException
     */
    public function add(Cartographer $cartographer): void;
}
