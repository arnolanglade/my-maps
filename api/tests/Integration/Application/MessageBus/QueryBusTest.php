<?php

declare(strict_types=1);

namespace MyMaps\Tests\Integration\Application\MessageBus;

use MyMaps\Libraries\MessageBus\Command\CommandBus;
use MyMaps\Libraries\MessageBus\Query\QueryBus;
use MyMaps\Tests\Integration\Application\MessageBus\Dummies\Query\DummyQuery;
use Behat\Behat\Context\Context;

final class QueryBusTest implements Context
{
    private QueryBus $queryBus;
    private array $queryBusResult = [];

    public function __construct(QueryBus $queryBus)
    {
        $this->queryBus = $queryBus;
    }

    /**
     * @When a query is sent to the query bus
     */
    public function submitTheCommand(): void
    {
        $this->queryBusResult = $this->queryBus->handle(new DummyQuery())->normalize();
    }

    /**
     * @Then the query bus returns expected information
     */
    public function queryBusGivesUsAResult(): void
    {
        if (['a_result'] !== $this->queryBusResult) {
            throw new \Exception("The query bus returned an unwanted result, a_result expected, {$this->queryBusResult} received");
        }
    }
}
