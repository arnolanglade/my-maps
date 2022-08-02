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

    /**
     * @param string $value
     *
     * @return string[]
     */
    public function convertToPHPValue($value, AbstractPlatform $platform): array
    {
        return \explode(',', \trim($value, '{}'));
    }

    /**
     * @param string[] $value
     */
    public function convertToDatabaseValue($value, AbstractPlatform $platform): string
    {
        return '{'.implode(',', $value).'}';
    }
}
