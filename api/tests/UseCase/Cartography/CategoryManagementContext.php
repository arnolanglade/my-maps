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
     * @Given an administrator :username
     */
    public function anAdministrator($username)
    {
        $this->cartographers->add(
            new Cartographer(
                new Username($username),
                new Email('email@email.com'),
                Role::administrator()
            )
        );
    }

    /**
     * @When :administrator change the icon of :category to :icon
     */
    public function arnChangeTheIconOfTo($administrator, $category, $icon)
    {
        $this->commandBus->handle(new ChangeCategoryIcon($administrator, $category, $icon));
    }

    /**
     * @Then the icon of :category is :icon
     */
    public function theIconOfIs($category, $icon)
    {
        $category = $this->categories->get(new CategoryCode($category));

        if (!$category->hasSameState(new Category($category), new Icon($icon))) {
            throw new \Exception('The icon has not been changed');
        }
    }
}
