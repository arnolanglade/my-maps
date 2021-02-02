<?php

declare(strict_types=1);

namespace MyMaps\Tests\UseCase\Cartography;

use Behat\Behat\Tester\Exception\PendingException;
use Behat\Behat\Context\Context;
use MyMaps\Domain\Cartography\Command\Cartographer\Cartographer;
use MyMaps\Domain\Cartography\Command\Cartographer\Cartographers;
use MyMaps\Domain\Cartography\Command\Cartographer\Email;
use MyMaps\Domain\Cartography\Command\Cartographer\Role;
use MyMaps\Domain\Cartography\Command\Cartographer\UseCase\ChangeIcon\ChangeCategoryIcon;
use MyMaps\Domain\Cartography\Command\Cartographer\Username;
use MyMaps\Domain\Cartography\Command\Category\Categories;
use MyMaps\Domain\Cartography\Command\Category\Category;
use MyMaps\Domain\Cartography\Command\Category\CategoryCode;
use MyMaps\Domain\Cartography\Command\Category\Icon;
use MyMaps\Libraries\MessageBus\Command\CommandBus;

class CategoryManagementContext implements Context
{
    private CommandBus $commandBus;
    private Categories $categories;
    private Cartographers $cartographers;

    public function __construct(
        CommandBus $commandBus,
        Categories $categories,
        Cartographers $cartographers
    ) {
        $this->commandBus = $commandBus;
        $this->categories = $categories;
        $this->cartographers = $cartographers;
    }

    /**
     * @Given the following categories :categories
     */
    public function theFollowingCategories($categories)
    {
        $categories = \array_map(
            fn (string $categoryCode) => Category::fromCode($categoryCode),
            $categories
        );

        $this->categories->add(...$categories);
    }

    /**
     * @When :administrator change the icon of :categoryCode to :icon
     */
    public function arnChangeTheIconOfTo($administrator, $categoryCode, $icon)
    {
        $this->commandBus->handle(new ChangeCategoryIcon($administrator, $categoryCode, $icon));
    }

    /**
     * @Then the icon of :categoryCode is :icon
     */
    public function theIconOfIs($categoryCode, $icon)
    {
        $category = $this->categories->get(new CategoryCode($categoryCode));

        if (!$category->hasSameState(new Category(new CategoryCode($categoryCode), new Icon($icon)))) {
            throw new \Exception('The icon has not been changed');
        }
    }

    /**
     * @Transform :categories
     */
    public function castCartegoriesListToArray(string $listOfCategories)
    {
        if ('' === $listOfCategories) {
            return [];
        }

        return \array_map('trim', \explode(',', $listOfCategories));
    }
}
