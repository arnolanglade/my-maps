<?php

namespace MyMaps\Domain;

interface OnlyPerformedAdministrator
{
    public function administrator(): string;
}
