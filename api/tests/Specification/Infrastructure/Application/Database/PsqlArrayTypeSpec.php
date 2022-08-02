<?php

namespace Specification\MyMaps\Infrastructure\Application\Database;

use Doctrine\DBAL\Platforms\AbstractPlatform;
use MyMaps\Infrastructure\Application\Database\PsqlArrayType;
use PhpSpec\ObjectBehavior;

class PsqlArrayTypeSpec extends ObjectBehavior
{
    function it is initializable()
    {
        $this->shouldHaveType(PsqlArrayType::class);
    }

    function it turns the array into php value(AbstractPlatform $platform)
    {
        $this->convertToPHPValue('{bar,pub}', $platform)->shouldReturn(['bar', 'pub']);
    }

    function it turns the array into database format(AbstractPlatform $platform)
    {
        $this->convertToDatabaseValue(['bar', 'pub'], $platform)->shouldReturn('{bar,pub}');
    }
}
