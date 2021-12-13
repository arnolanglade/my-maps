<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;
use MyMaps\Domain\Cartography\Command\Map\Maps;
use MyMaps\Domain\Cartography\Command\MarkerCategory\MarkerCategories;
use MyMaps\Domain\Cartography\Command\MarkerCategory\MarkerCategory;
use MyMaps\Domain\Cartography\Command\MarkerCategory\MarkerCategoryCode;
use MyMaps\Domain\Cartography\Command\MarkerCategory\UnknownMarkerCategory;
use Symfony\Component\DependencyInjection\ContainerAwareInterface;
use Symfony\Component\DependencyInjection\ContainerAwareTrait;

final class Version20211209182554 extends AbstractMigration implements ContainerAwareInterface
{
    use ContainerAwareTrait;

    public function getDescription(): string
    {
        return 'Save missing marker categories';
    }

    public function up(Schema $schema): void
    {
        $extractMarkerCategories = function ($categoryAsString): array {
            $categoryAsString = str_replace('{', '', $categoryAsString);
            $categoryAsString = str_replace('}', '', $categoryAsString);
            $categoryAsString = explode(',', $categoryAsString);

            return $categoryAsString;
        };
        /** @var Maps $maps */
        $maps = $this->container->get(Maps::class);
        /** @var MarkerCategories $categories */
        $categories = $this->container->get(MarkerCategories::class);
        foreach ($maps->all() as $map) {
            foreach ($extractMarkerCategories($map->toState()['markerCategories']) as $categoryCode) {
                try {
                    if (empty($categoryCode)) {
                        continue;
                    }
                    $categories->get(new MarkerCategoryCode($categoryCode));
                } catch (UnknownMarkerCategory) {
                    $category = MarkerCategory::fromCode($categoryCode);
                    $categories->add($category);
                }
            }
        }
    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException();
    }
}
