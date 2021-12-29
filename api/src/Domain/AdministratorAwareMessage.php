<?php

namespace MyMaps\Domain;

interface AdministratorAwareMessage
{
    public function administrator(): string;
}
