<?php

namespace MyMaps\Domain;

interface OnlyPerformedByPremiumCartographer
{
    public function cartographer(): string;
}
