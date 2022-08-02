<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Database;

use Doctrine\DBAL\Platforms\AbstractPlatform;
use Doctrine\DBAL\Types\Type;

final class PsqlArrayType extends Type
{
    public const PSQL_ARRAY = 'psql_array';

    public function getSQLDeclaration(array $column, AbstractPlatform $platform)
    {
        return 'text[]';
    }

    public function getName(): string
    {
        return self::PSQL_ARRAY;
    }

    public function convertToPHPValue($value, AbstractPlatform $platform)
    {
        return \explode(',', \trim($value, '{}'));
    }

    public function convertToDatabaseValue($value, AbstractPlatform $platform)
    {
        return '{'.implode(',', $value).'}';
    }
}
