<?php

declare(strict_types=1);

namespace MyMaps\Tests\UseCase\Cartography;

use Behat\Behat\Tester\Exception\PendingException;
use Behat\Behat\Context\Context;
use MyMaps\Domain\Cartography\Command\Cartographer\Username;
use MyMaps\Domain\Cartography\Command\Category\Categories;
use MyMaps\Domain\Cartography\Command\Category\Category;
use MyMaps\Domain\Cartography\Command\Category\CategoryCode;
use MyMaps\Domain\Cartography\Command\Map\CartographersAllowedToEditMap;
use MyMaps\Domain\Cartography\Command\Map\Description;
use MyMaps\Domain\Cartography\Command\Map\Map;
use MyMaps\Domain\Cartography\Command\Map\MapId;
use MyMaps\Domain\Cartography\Command\Map\MapName;
use MyMaps\Domain\Cartography\Command\Map\Maps;
use MyMaps\Domain\Cartography\Command\Map\Marker\Address;
use MyMaps\Domain\Cartography\Command\Map\Marker\Link;
use MyMaps\Domain\Cartography\Command\Map\Marker\MapboxId;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerDescription;
use MyMaps\Domain\Cartography\Command\Map\UseCase\EditMarker\EditMarkerOnMap;
use MyMaps\Domain\Cartography\Query\Category\UseCase\AskForAllCategories;
use MyMaps\Domain\Cartography\Command\Map\Marker\Marker;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerCategories;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerId;
use MyMaps\Domain\Cartography\Command\Map\Marker\Location;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerName;
use MyMaps\Domain\Cartography\Command\Map\UseCase\AddMarker\AddMarkerToMap;
use MyMaps\Domain\Cartography\Command\Map\UseCase\Creation\CreateMap;
use MyMaps\Domain\Cartography\Command\Map\UseCase\DeleteMarker\DeleteMarkerFromMap;
use MyMaps\Domain\Cartography\Command\Map\UseCase\Edition\EditMap;
use MyMaps\Domain\Cartography\Query\Map\UnknownMap;
use MyMaps\Domain\Cartography\Query\Map\UseCase\GetCartographerMaps;
use MyMaps\Domain\Cartography\Query\Map\UseCase\OpenMap;
use MyMaps\Libraries\MessageBus\Command\CommandBus;
use MyMaps\Libraries\MessageBus\Query\QueryBus;
use MyMaps\Tests\HttpClient;
use MyMaps\Tests\UseCase\AssertReadModelSet;
use MyMaps\Tests\UseCase\MessageValidationContext;
use Ramsey\Uuid\Uuid;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Messenger\Exception\HandlerFailedException;

class MapEditionContext implements Context
{
    use AssertReadModelSet;

    private CommandBus $commandBus;
    private QueryBus $queryBus;
    private MessageValidationContext $validator;
    private Maps $maps;
    private Categories $categories;
    private array $normalizedMaps;
    private array $createdMapIds;
    private array $addedMarkerIds;
    private $normalizedMap;
    private array $normalizedMarkerCategories;
    private Response $httpResponse;
    private array $cartographersAllowedToEditMap = [];

    public function __construct(
        CommandBus $commandBus,
        QueryBus $queryBus,
        MessageValidationContext $validator,
        Maps $maps,
        Categories $categories,
        private HttpClient $httpClient
    ) {
        $this->commandBus = $commandBus;
        $this->queryBus = $queryBus;
        $this->validator = $validator;
        $this->maps = $maps;
        $this->categories = $categories;
    }

    /**
     * @When :username tries to create a map with an empty name
     */
    public function pepitoWantsToCreateAMapWithAnEmptyName($username)
    {
        $this->validator->validateMessage(
            new CreateMap(
                '',
                'Map description',
                [],
                false,
                $username,
                'e9a01a8a-9d40-476e-a946-06b159cd484a'
            )
        );
    }

    /**
     * @When :username creates a map :mapName shared with :cartographersAllowedToEditMap
     */
    public function pepitoWantsToCreateAMap($username, $mapName, $cartographersAllowedToEditMap)
    {
        $this->commandBus->handle(
            new CreateMap(
                $mapName,
                'Map description',
                $cartographersAllowedToEditMap,
                false,
                $username,
                'e9a01a8a-9d40-476e-a946-06b159cd484a',
                true
            )
        );
    }

    /**
     * @When :username tries to create a map :mapName
     */
    public function pepitoTriesToCreateAMap($username, $mapName)
    {
        $this->validator->validateMessage(
            new CreateMap(
                $mapName,
                'Map description',
                ['billy'],
                false,
                $username,
                'e9a01a8a-9d40-476e-a946-06b159cd484a'
            )
        );
    }

    /**
     * @Then The map :mapName has been created by :username
     */
    public function pepitoCanEditTheMap($mapName, $username)
    {
        $map = $this->maps->get(new MapId('e9a01a8a-9d40-476e-a946-06b159cd484a'));
        $mapExpected = new Map(
            new MapId('e9a01a8a-9d40-476e-a946-06b159cd484a'),
            new Username($username),
            new MapName($mapName),
            new Description('Map description'),
            new CartographersAllowedToEditMap(['Arnaud']),
            false
        );

        if (!$map->hasSameState($mapExpected)) {
            throw new \Exception('The map is not well created');
        }
    }

    /**
     * @Given :username has created a map :mapName accessible through a link
     */
    public function pepitoHasCreatedAMapAccessibleThroughALink($username, $mapName)
    {
        $this->createdMapIds[$mapName] = Uuid::uuid4()->toString();

        $this->commandBus->handle(
            new CreateMap(
                $mapName,
                'Map description',
                [],
                true,
                $username,
                $this->createdMapIds[$mapName]
            )
        );
    }

    /**
     * @Given :username has created a map :mapName
     * @Given :username has created a map :mapName shared with :cartographersAllowedToEditMap
     * @Given :username has created a map :mapName shared with :cartographersAllowedToEditMap with a marker :placeName
     * @Given :username has created a map :mapName with a marker :placeName
     */
    public function arnaudHasCreatedAMap($username, $mapName, $placeName = null, $cartographersAllowedToEditMap = [])
    {
        $this->createdMapIds[$mapName] = Uuid::uuid4()->toString();
        $this->cartographersAllowedToEditMap = $cartographersAllowedToEditMap;

        $this->commandBus->handle(
            new CreateMap(
                $mapName,
                'Map description',
                $cartographersAllowedToEditMap,
                false,
                $username,
                $this->createdMapIds[$mapName]
            )
        );

        if (null !== $placeName) {
            $this->addedMarkerIds[$placeName] = '20f15f56-c401-48bf-a364-5c7e87a3039d';

            $this->commandBus->handle(
                new AddMarkerToMap(
                    $this->createdMapIds[$mapName],
                    $this->addedMarkerIds[$placeName],
                    34.42523532,
                    54.45234523,
                    $placeName,
                    '5 Rue Louis Blanc, 44200 Nantes',
                    'description',
                    'http://url.com',
                    ['bar'],
                    'poi.123456876',
                    $username
                )
            );
        }
    }

    /**
     * @When :username gets his maps
     */
    public function pepitoGetsHisMaps($username)
    {
        $this->normalizedMaps = $this->queryBus->handle(new GetCartographerMaps($username))->normalize();
    }

    /**
     * @Then Pepito only gets the map :mapNames
     */
    public function pepitoOnlyGetsTheMap($mapNames)
    {
        $this->assertReadModelSetContainsElement(
            'name',
            $this->normalizedMaps,
            $mapNames
        );
    }

    /**
     * @Then Pepito cannot see the map :mapNames
     */
    public function pepitoCannotSeeTheMap($mapNames)
    {
        $this->assertReadModelSetDoNotContainElement(
            'name',
            $this->normalizedMaps,
            $mapNames
        );
    }

    /**
     * @When :username adds a marker :placeName on the map :mapName with the category :categories
     * @When :username adds a marker :placeName on the map :mapName
     */
    public function pepitoAddsAMarkerOnTheMap($username, $placeName, $mapName, $categories = ['bar'])
    {
        $this->commandBus->handle(
            new AddMarkerToMap(
                $this->createdMapIds[$mapName],
                '20f15f56-c401-48bf-a364-5c7e87a3039d',
                34.42523532,
                54.45234523,
                $placeName,
                '5 Rue Louis Blanc, 44200 Nantes',
                'Super pub',
                'http://url.com',
                $categories,
                'poi.543252345',
                $username
            )
        );
    }

    /**
     * @When :username adds a marker :placeName on the map :mapName with unknown categories :categories
     */
    public function pepitoAddsAMarkerOnTheMapWithAnUnknownCategory($username, $placeName, $mapName, $categories)
    {
        $this->commandBus->handle(
            new AddMarkerToMap(
                $this->createdMapIds[$mapName],
                '20f15f56-c401-48bf-a364-5c7e87a3039d',
                34.42523532,
                54.45234523,
                $placeName,
                '5 Rue Louis Blanc, 44200 Nantes',
                'description',
                'http://url.com',
                $categories,
                'poi.543252345',
                $username
            )
        );
    }

    /**
     * @Then the marker :name has been added to :mapName
     */
    public function theMarkerHasBeenAddedTo($placeName, $mapName)
    {
        $map = $this->maps->get(new MapId($this->createdMapIds[$mapName]));

        $expectedMap = new Map(
            new MapId($this->createdMapIds[$mapName]),
            new Username('Pepito'),
            new MapName($mapName),
            new Description('Map description'),
            new CartographersAllowedToEditMap($this->cartographersAllowedToEditMap),
            false,
            new Marker(
                new MarkerId('20f15f56-c401-48bf-a364-5c7e87a3039d'),
                new MapboxId('poi.543252345'),
                new Location(34.42523532, 54.45234523),
                new MarkerName($placeName),
                new Address('5 Rue Louis Blanc, 44200 Nantes'),
                new MarkerDescription('Super pub'),
                new Link('http://url.com'),
                MarkerCategories::fromCodes('bar')
            )
        );

        if (!$map->hasSameState($expectedMap)) {
            throw new \Exception('The marker has not been added to the map');
        }
    }

    /**
     * @When :username tries to add a marker on :mapName map
     */
    public function pepitoAddsAMarkerOnArnaudsMap($username, $mapName)
    {
        $this->validator->validateMessage(
            new AddMarkerToMap(
                $this->createdMapIds[$mapName],
                '20f15f56-c401-48bf-a364-5c7e87a3039d',
                34.42523532,
                54.45234523,
                'Bubar',
                '5 Rue Louis Blanc, 44200 Nantes',
                'description',
                'http://url.com',
                ['bar'],
                'poi.543252345',
                $username
            )
        );
    }

    /**
     * @When Pepito wants to add marker on unknown map
     */
    public function pepitoWantsToAddMarkerOnUnknownMap()
    {
        $this->validator->validateMessage(
            new AddMarkerToMap(
                '7eed6671-c866-438a-a705-09445d759646',
                '20f15f56-c401-48bf-a364-5c7e87a3039d',
                34.42523532,
                54.45234523,
                'Bubar',
                '5 Rue Louis Blanc, 44200 Nantes',
                'description',
                'http://url.com',
                ['bar'],
                'poi.543252345',
                'Pepito'
            )
        );
    }

    /**
     * @When Pepito wants to add marker with an invalid location
     */
    public function pepitoWantsToAddMarkerWithAnInvalidLocation()
    {
        $this->validator->validateMessage(
            new AddMarkerToMap(
                '7eed6671-c866-438a-a705-09445d759646',
                '20f15f56-c401-48bf-a364-5c7e87a3039d',
                314.42523532,
                354.45234523,
                'Bubar',
                '5 Rue Louis Blanc, 44200 Nantes',
                'description',
                'http://url.com',
                ['bar'],
                'poi.543252345',
                'Pepito'
            )
        );
    }

    /**
     * @When Pepito wants to add marker with an existing identifier
     */
    public function pepitoWantsToAddMarkerWithAnExistingIdentifier()
    {
        $this->validator->validateMessage(
            new AddMarkerToMap(
                '7eed6671-c866-438a-a705-09445d759646',
                '20f15f56-c401-48bf-a364-5c7e87a3039d',
                314.42523532,
                354.45234523,
                'Bubar',
                '5 Rue Louis Blanc, 44200 Nantes',
                'description',
                'http://url.com',
                ['bar'],
                'poi.543252345',
                'Pepito'
            )
        );
    }

    /**
     * @When Pepito tries to add again the marker :markerName on the map :mapName
     */
    public function pepitoWantsToAddMarkerIdentifiedBy(string $markerName, string $mapName)
    {
        $this->validator->validateMessage(
            new AddMarkerToMap(
                $this->createdMapIds[$mapName],
                $this->addedMarkerIds[$markerName],
                14.42523532,
                54.45234523,
                'Bubar',
                '5 Rue Louis Blanc, 44200 Nantes',
                'description',
                'http://url.com',
                ['bar'],
                'poi.123456876',
                'Pepito'
            )
        );
    }

    /**
     * @When a unregistered cartographer opens the map :mapName
     */
    public function aUnregisteredCartographerOpensTheMap($mapName)
    {
        $this->httpResponse = $this->httpClient->get(
            'open_map',
            [
                'mapId' => $this->createdMapIds[$mapName],
            ]
        );
    }

    /**
     * @Then the unregistered cartographer cannot open the map :mapName
     */
    public function theUnregisteredCartographerCannotOpenTheMap($mapName)
    {
        if (204 !== $this->httpResponse->getStatusCode()) {
            throw new \Exception(
                "The response should be empty (http code: {$this->httpResponse->getStatusCode()})"
            );
        }
    }

    /**
     * @When :username opens the map :mapName
     */
    public function pepitoOpensTheMap($mapName, $username = '')
    {
        try {
            $this->normalizedMap = $this->queryBus->handle(new OpenMap($this->createdMapIds[$mapName], $username))
                ->normalize();
        } catch (HandlerFailedException $e) {
            if ($e->getPrevious() instanceof UnknownMap) {
                $this->normalizedMap = false;
            }
        }
    }

    /**
     * @Then Pepito gets the map :mapName
     */
    public function pepitoGetsTheMap($mapName)
    {
        if ($this->normalizedMap['name'] !== $mapName) {
            throw new \Exception("The map $mapName must not belong to result");
        }
    }

    /**
     * @Then the unregistered cartographer gets the map :mapName
     */
    public function unregisteredCartographerGetsTheMap($mapName)
    {
        $this->normalizedMap = \json_decode($this->httpResponse->getContent(), true);

        if ($this->normalizedMap['name'] !== $mapName) {
            throw new \Exception("The map $mapName must not belong to result");
        }
    }

    /**
     * @Then :username cannot open the map :arg1
     */
    public function arnaudCannotOpenTheMap($username)
    {
        if (false !== $this->normalizedMap) {
            throw new \Exception("$username can open the map but he/she should not");
        }
    }

    /**
     * @Then the marker :placeName has been delete from :mapName
     */
    public function theMarkerHasBeenDeleteFrom($placeName, $mapName)
    {
        $map = $this->maps->get(new MapId($this->createdMapIds[$mapName]));
        if ($map->hasMarker(new MarkerId($this->addedMarkerIds[$placeName]))) {
            throw new \Exception("The maker $placeName has not been added");
        }
    }

    /**
     * @When :username deletes :placeName from :mapName
     */
    public function petitoDeletesFrom($username, $placeName, $mapName)
    {
        $this->commandBus->handle(
            new DeleteMarkerFromMap(
                $this->createdMapIds[$mapName],
                $this->addedMarkerIds[$placeName],
                $username
            )
        );
    }

    /**
     * @When :username tries to delete :placeName from :mapName
     */
    public function pepitoTriesToDeleteFrom($username, $placeName, $mapName)
    {
        $this->validator->validateMessage(
            new DeleteMarkerFromMap(
                $this->createdMapIds[$mapName],
                $this->addedMarkerIds[$placeName],
                $username
            )
        );
    }

    /**
     * @When :username edits :mapName with the new properties
     */
    public function pepitoEditsTo($username, $mapName)
    {
        $this->commandBus->handle(
            new EditMap(
                $this->createdMapIds[$mapName],
                'Bons plans Bordeaux',
                'Ma vie sur Bordeaux',
                true,
                ['Arnaud'],
                $username
            )
        );
    }

    /**
     * @Then The map :mapName has been edited
     */
    public function theMapHasBeenEdited($mapName)
    {
        $map = $this->maps->get(new MapId($this->createdMapIds[$mapName]));
        $expectedMap = new Map(
            new MapId($this->createdMapIds[$mapName]),
            new Username('Pepito'),
            new MapName('Bons plans Bordeaux'),
            new Description('Ma vie sur Bordeaux'),
            new CartographersAllowedToEditMap(['Arnaud']),
            true
        );

        if (!$map->hasSameState($expectedMap)) {
            throw new \Exception('The map has not been edited');
        }

    }

    /**
     * @When :username tries to edit :mapName
     */
    public function pepitoTriesToEdit($username, $mapName)
    {
        $this->validator->validateMessage(
            new EditMap(
                $this->createdMapIds[$mapName],
                'New map name',
                'map description',
                true,
                [],
                $username
            )
        );
    }

    /**
     * @When :username tries to edit :mapName with an empty name
     */
    public function pepitoTriesToEditAMapWithAnEmptyName($username, $mapName)
    {
        $this->validator->validateMessage(
            new EditMap(
                $this->createdMapIds[$mapName],
                '',
                '',
                true,
                [],
                $username
            )
        );
    }

    /**
     * @Then the category/categories :categories is/are created
     */
    public function theCategoryIsCreated($categories)
    {
        foreach ($categories as $code) {
            $this->categories->get(new CategoryCode($code));
        }
    }

    /**
     * @When :username edits the marker :markerName on the map :mapName with new properties
     */
    public function pepitoEditsTheMarkerOnTheMapWithNewProperties($username, $markerName, $mapName)
    {
        $this->commandBus->handle(
            new EditMarkerOnMap(
                $this->createdMapIds[$mapName],
                $this->addedMarkerIds[$markerName],
                'Bubar pub',
                'Pub Address',
                'Super pub',
                'http://url.com',
                23.42424325,
                34.235235235,
                ['beer'],
                $username
            )
        );
    }

    /**
     * @Then the marker :markerName on :mapName has been edited with those properties
     */
    public function theMarkerOnHasBeenEditedWithThoseProperties($markerName, $mapName)
    {
        $map = $this->maps->get(new MapId($this->createdMapIds[$mapName]));
        $expectedMap = new Map(
            new MapId($this->createdMapIds[$mapName]),
            new Username('Pepito'),
            new MapName($mapName),
            new Description('Map description'),
            new CartographersAllowedToEditMap($this->cartographersAllowedToEditMap),
            false,
            new Marker(
                new MarkerId($this->addedMarkerIds[$markerName]),
                new MapboxId('poi.123456876'),
                new Location(23.42424325, 34.235235235),
                new MarkerName('Bubar pub'),
                new Address('Pub Address'),
                new MarkerDescription('Super pub'),
                new Link('http://url.com'),
                MarkerCategories::fromCodes('beer')
            )
        );

        if (!$map->hasSameState($expectedMap)) {
            throw new \Exception('The marker has not been edited');
        }
    }

    /**
     * @When :username tries to edit a marker on unknown map
     */
    public function pepitoTriesToEditAMarkerOnUnknownMap($username)
    {
        $this->validator->validateMessage(
            new EditMarkerOnMap(
                '',
                'poi.1234568764352345235',
                'Bubar pub',
                'Pub Address',
                'Super pub',
                'http://url.com',
                23.42424325,
                34.235235235,
                ['beer'],
                $username
            )
        );
    }

    /**
     * @When :username tries to edit an unknown marker on the map :mapName
     */
    public function pepitoTriesToEditAMarkerIdentifiedBy($username, $mapName)
    {
        $this->validator->validateMessage(
            new EditMarkerOnMap(
                $this->createdMapIds[$mapName],
                'address.432141234',
                'Bubar pub',
                'Pub Address',
                'Super pub',
                'http://url.com',
                23.42424325,
                34.235235235,
                ['beer'],
                $username
            )
        );
    }

    /**
     * @When :username tries to edit :markerName on :mapName map
     */
    public function pepitoTriesToEditAMarkerOnMap($username, $markerName, $mapName)
    {
        $this->validator->validateMessage(
            new EditMarkerOnMap(
                $this->createdMapIds[$mapName],
                $this->addedMarkerIds[$markerName],
                $markerName,
                'Pub Address',
                'Super pub',
                'http://url.com',
                23.42424325,
                34.235235235,
                ['beer'],
                $username
            )
        );
    }

    /**
     * @When :username tries to edit a marker :markerName on the map :mapName with an invalid location
     */
    public function pepitoTriesToEditWithAnInvalidLocation($username, $mapName, $markerName)
    {
        $this->validator->validateMessage(
            new EditMarkerOnMap(
                $this->createdMapIds[$mapName],
                $this->addedMarkerIds[$markerName],
                $markerName,
                'Pub Address',
                'Super pub',
                'http://url.com',
                230.42424325,
                340.235235235,
                ['beer'],
                $username
            )
        );
    }

    /**
     * @When :username asks for all categories
     */
    public function petitoAsksForAllCategories($username)
    {
        $this->normalizedMarkerCategories = $this->queryBus->handle(new AskForAllCategories($username))->normalize();
    }

    /**
     * @Then Petito gets the categories :categories
     */
    public function petitoGetsTheCategories($categories)
    {
        if ($this->normalizedMarkerCategories === $categories) {
            $expectedCategories = implode(',', $categories);
            $categories = implode(',', $this->normalizedMarkerCategories);

            throw new \Exception("Expected categories are '$expectedCategories' given '$categories'");
        }
    }

    /**
     * @When :username edits a marker :markerName on the map :mapName with unknown categories :categories
     */
    public function pepitoEditsAMarkerOnTheMapWithUnknownCategories($username, $markerName, $mapName, $categories)
    {
        $this->commandBus->handle(
            new EditMarkerOnMap(
                $this->createdMapIds[$mapName],
                $this->addedMarkerIds[$markerName],
                'Bubar pub',
                'Pub Address',
                'Super pub',
                'http://url.com',
                23.42424325,
                34.235235235,
                $categories,
                $username
            )
        );
    }

    /**
     * @Transform :mapNames
     */
    public function castMapListToArray(string $mapNames)
    {
        if ('' === $mapNames) {
            return [];
        }

        return \array_map('trim', \explode(',', $mapNames));
    }
}
