<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;
use MyMaps\Domain\Cartography\Command\Map\Maps;
use Symfony\Component\DependencyInjection\ContainerAwareInterface;
use Symfony\Component\DependencyInjection\ContainerAwareTrait;

final class Version20211205123249 extends AbstractMigration implements ContainerAwareInterface
{
    use ContainerAwareTrait;

    public function getDescription(): string
    {
        return 'Save all marker categories';
    }

    public function up(Schema $schema): void
    {
        /** @var Maps $maps */
        $maps = $this->container->get(Maps::class);
        foreach ($maps->all() as $map) {
            $maps->add($map);
        }
    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException();
    }
}
