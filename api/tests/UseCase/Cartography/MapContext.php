<?php

declare(strict_types=1);

namespace MyMaps\Tests\UseCase\Cartography;

use Behat\Behat\Tester\Exception\PendingException;
use Behat\Behat\Context\Context;
use MyMaps\Domain\Cartography\Command\Cartographer\Username;
use MyMaps\Domain\Cartography\Command\Map\Tag;
use MyMaps\Domain\Cartography\Command\Map\UseCase\AddAssetToMapGallery;
use MyMaps\Domain\Cartography\Command\Map\UseCase\AddAssetToMarkerGallery;
use MyMaps\Domain\Cartography\Command\MarkerCategory\MarkerCategories;
use MyMaps\Domain\Cartography\Command\MarkerCategory\MarkerCategoryCode;
use MyMaps\Domain\Cartography\Command\Map\CartographersAllowedToEditMap;
use MyMaps\Domain\Cartography\Command\Map\Description;
use MyMaps\Domain\Cartography\Command\Map\Map;
use MyMaps\Domain\Cartography\Command\Map\MapId;
use MyMaps\Domain\Cartography\Command\Map\MapName;
use MyMaps\Domain\Cartography\Command\Map\Maps;
use MyMaps\Domain\Cartography\Command\Map\UseCase\EditMarkerOnMap;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerId;
use MyMaps\Domain\Cartography\Command\Map\UseCase\AddMarkerToMap;
use MyMaps\Domain\Cartography\Command\Map\UseCase\CreateMap;
use MyMaps\Domain\Cartography\Command\Map\UseCase\DeleteMarkerFromMap;
use MyMaps\Domain\Cartography\Command\Map\UseCase\EditMap;
use MyMaps\Libraries\MessageBus\Command\CommandBus;
use MyMaps\Libraries\MessageBus\Query\QueryBus;
use MyMaps\Tests\Comparison;
use MyMaps\Tests\HttpClient;
use MyMaps\Tests\UseCase\AssertReadModelSet;
use MyMaps\Tests\UseCase\MessageValidationContext;
use Ramsey\Uuid\Uuid;
use Symfony\Component\HttpFoundation\Response;
use Webmozart\Assert\Assert;

class MapContext implements Context
{
    use AssertReadModelSet;
    use Comparison;
    
    private array $createdMapIds;
    private array $addedMarkerIds;
    private Response $httpResponse;
    private array $cartographersAllowedToEditMap = [];
    private array $createdAssetIds = [];

    public function __construct(
        private CommandBus $commandBus,
        private QueryBus $queryBus,
        private MessageValidationContext $validator,
        private Maps $maps,
        private MarkerCategories $categories,
        private HttpClient $httpClient
    ) {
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
                'city',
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
        $this->httpResponse = $this->httpClient->login($username)->post(
            route: 'create_map',
            body: [
                'name' => $mapName,
                'description' => 'Map description',
                'cartographersAllowedToEditMap' => $cartographersAllowedToEditMap,
                'accessibleThroughLink' => false,
                'tag' => 'city',
            ]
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
                'city',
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
        $this->assertSameJsonResponse(
            $this->httpResponse->getContent(),
            <<<JSON
            {
               "mapId":"@uuid@",
               "name":"$mapName",
               "description":"Map description",
               "cartographersAllowedToEditMap":[
                  "Arnaud"
               ],
               "accessibleThroughLink":false,
               "owner":"$username",
               "tag":"city",
               "markers":[],
               "markerCategories":[]
            }
            JSON
        );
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
                'city',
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
                'city',
                $username,
                $this->createdMapIds[$mapName],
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
                    'address',
                    'description',
                    'http://url.com',
                    ['bar'],
                    'poi.123456876',
                    $username,
                    true
                )
            );
        }
    }

    /**
     * @Given :username has added a marker :markerName on :mapName
     */
    public function pepitoHasAddedAMarker($username, $markerName, $mapName)
    {
        $this->commandBus->handle(
            new AddMarkerToMap(
                $this->createdMapIds[$mapName],
                'e25d1d24-9d13-4bf3-94ef-46eff1cee738',
                34.42523532,
                54.45234523,
                $markerName,
                'address',
                'description',
                'http://url.com',
                ['bar'],
                'poi.123456876',
                $username,
                false
            )
        );    
    }

    /**
     * @Given :username has added a hidden marker :markerName on :mapName
     */
    public function pepitoHasAddedAMarkerHiddenOnTheMapAccessibleThroughALink($username, $markerName, $mapName)
    {
        $this->commandBus->handle(
            new AddMarkerToMap(
                $this->createdMapIds[$mapName],
                'afee57d8-9602-429b-8e78-0241a744f5ac',
                34.42523532,
                54.45234523,
                $markerName,
                '5 Rue Louis Blanc, 44200 Nantes',
                'description',
                'http://url.com',
                ['bar'],
                'poi.123456876',
                $username,
                true
            )
        );      }

    /**
     * @Then Pepito gets the map :mapName with :markerNames
     */
    public function pepitoGetsTheMapWithoutHiddenMarkers($mapName, $markerNames)
    {
        $map = \json_decode($this->httpResponse->getContent(), true);
        
        Assert::eq($map['name'], $mapName);

        $this->assertResponseContainsElement(
            'name',
            $map['markers'],
            $markerNames
        );
    }

    /**
     * @When :username gets his maps
     */
    public function pepitoGetsHisMaps($username)
    {
        $this->httpResponse = $this->httpClient->login($username)->get(
            route: 'map_list'
        );
    }

    /**
     * @Then Pepito only gets the map :mapNames
     */
    public function pepitoOnlyGetsTheMap($mapNames)
    {
        $this->assertResponseContainsElement(
            'name',
            \json_decode($this->httpResponse->getContent(), true),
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
            \json_decode($this->httpResponse->getContent(), true),
            $mapNames
        );
    }

    /**
     * @When :username adds a marker :markerName on the map :mapName with the category :categories
     * @When :username adds a marker :markerName on the map :mapName
     */
    public function pepitoAddsAMarkerOnTheMap($username, $markerName, $mapName, $categories = ['bar'])
    {
        $this->httpResponse = $this->httpClient->login($username)->post(
            route: 'add_marker_to_map',
            body: [
                'mapId' => $this->createdMapIds[$mapName],
                'latitude' => 34.42523532,
                'longitude' => 54.45234523,
                'name' => $markerName,
                'address' => '5 Rue Louis Blanc, 44200 Nantes',
                'description' => 'description',
                'link' => 'http://url.com',
                'categories' => $categories,
                'hideOnMapAccessibleThroughLink' => true,
                'mapboxId' => 'poi.543252345',
                'markerId' => '',
            ]
        );
    }

    /**
     * @When :username adds a marker :markerName on the map :mapName with unknown categories :categories
     */
    public function pepitoAddsAMarkerOnTheMapWithAnUnknownCategory($username, $markerName, $mapName, $categories)
    {
        $this->httpResponse = $this->httpClient->login($username)->post(
            route: 'add_marker_to_map',
            body: [
                'mapId' => $this->createdMapIds[$mapName],
                'latitude' => 34.42523532,
                'longitude' => 54.45234523,
                'name' => $markerName,
                'address' => '5 Rue Louis Blanc, 44200 Nantes',
                'description' => 'description',
                'link' => 'http://url.com',
                'categories' => $categories,
                'hideOnMapAccessibleThroughLink' => true,
                'mapboxId' => 'poi.543252345',
                'markerId' => '',
            ]
        );
    }

    /**
     * @Then the marker :markerName has been added to :mapName
     */
    public function theMarkerHasBeenAddedTo($markerName, $mapName)
    {
        $cartographersAllowedToEditMap = \json_encode($this->cartographersAllowedToEditMap);
        $this->assertSameJsonResponse(
            $this->httpResponse->getContent(),
            <<<JSON
            {
               "mapId":"{$this->createdMapIds[$mapName]}",
               "name":"$mapName",
               "description":"Map description",
               "cartographersAllowedToEditMap": $cartographersAllowedToEditMap,
               "accessibleThroughLink":false,
               "owner":"Pepito",
               "tag":"city",
               "markerCategories": ["bar"],
               "markers":[
                  {
                     "markerId":"@uuid@",
                     "mapboxId":"poi.543252345",
                     "latitude":34.42523532,
                     "longitude":54.45234523,
                     "name":"$markerName",
                     "address":"5 Rue Louis Blanc, 44200 Nantes",
                     "description":"description",
                     "link":"http:\/\/url.com",
                     "categories":[
                        "bar"
                     ],
                     "hideOnMapAccessibleThroughLink": true,
                     "addedAt": "@datetime@",
                     "markerGallery": []
                  }
               ]
            }
            JSON
        );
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
                $username,
                true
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
                'Pepito',
                true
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
                'Pepito',
                true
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
                'Pepito',
                true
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
                'Pepito',
                true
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
     * @When a unregistered cartographer opens the map :mapName accessible through a link
     */
    public function aUnregisteredCartographerOpensTheMapAccessibleThroughLink($mapName)
    {
        $this->httpResponse = $this->httpClient->get(
            'open_map_accessible_through_link',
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
        Assert::eq(
            $this->httpResponse->getStatusCode(),
            401,
            "The response should be empty (http code: {$this->httpResponse->getStatusCode()})"
        );
    }

    /**
     * @When :username opens the map :mapName
     */
    public function pepitoOpensTheMap($mapName, $username)
    {
        $this->httpResponse = $this->httpClient->login($username)->get(
            route: 'open_map',
            routeParameters: [
                'mapId' => $this->createdMapIds[$mapName],
            ]
        );
    }

    /**
     * @When :username opens the map :mapName accessible through a link
     */
    public function pepitoOpensTheMapAccessibleThroughLink($mapName, $username)
    {
        $this->httpResponse = $this->httpClient->login($username)->get(
            route: 'open_map_accessible_through_link',
            routeParameters: [
                'mapId' => $this->createdMapIds[$mapName],
            ]
        );
    }

    /**
     * @Then Pepito gets the map :mapName
     * @Then Pepito gets the map :mapName with all markers
     * @Then the unregistered cartographer gets the map :mapName
     */
    public function pepitoGetsTheMap($mapName)
    {
        $map = \json_decode($this->httpResponse->getContent(), true);
        if ($map['name'] !== $mapName) {
            throw new \Exception("The map $mapName must not belong to result");
        }
    }

    /**
     * @Then :username cannot open the map
     */
    public function arnaudCannotOpenTheMap($username)
    {
        Assert::eq(
            $this->httpResponse->getStatusCode(),
            Response::HTTP_NOT_FOUND,
            "$username can open the map but he/she should not"
        );
    }

    /**
     * @Then the marker :placeName has been deleted from :mapName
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
        $this->httpResponse = $this->httpClient->login($username)->delete(
            route: 'delete_marker_from_map',
            routeParameters: [
                'mapId' => $this->createdMapIds[$mapName],
                'markerId' => $this->addedMarkerIds[$placeName],
            ],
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
        $this->httpResponse = $this->httpClient->login($username)->post(
            route: 'edit_map',
            body: [
                'mapId' => $this->createdMapIds[$mapName],
                'name' => 'Bons plans Bordeaux',
                'description' => 'Ma vie sur Bordeaux',
                'accessibleThroughLink' => true,
                'cartographersAllowedToEditMap' => ['Arnaud'],
                'tag' => 'travel',
            ],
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
            true,
            Tag::travel(),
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
                'city',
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
            $this->categories->get(new MarkerCategoryCode($code));
        }
    }

    /**
     * @When :username edits the marker :markerName on the map :mapName with new properties
     */
    public function pepitoEditsTheMarkerOnTheMapWithNewProperties($username, $markerName, $mapName)
    {
        $this->httpResponse = $this->httpClient->login($username)->post(
            route: 'edit_marker_on_map',
            body: [
                'mapId' => $this->createdMapIds[$mapName],
                'latitude' => 23.42424325,
                'longitude' => 34.235235235,
                'name' => 'Bubar pub',
                'address' => 'Pub Address',
                'description' => 'Super pub',
                'link' => 'http://url.com',
                'categories' => ['beer'],
                'markerId' => $this->addedMarkerIds[$markerName],
                'hideOnMapAccessibleThroughLink' => false,
            ]
        );
    }

    /**
     * @Then the marker :markerName on :mapName has been edited with those properties
     */
    public function theMarkerOnHasBeenEditedWithThoseProperties($markerName, $mapName)
    {
        $cartographersAllowedToEditMap = \json_encode($this->cartographersAllowedToEditMap);

        $this->assertSameJsonResponse(
            $this->httpResponse->getContent(),
            <<<JSON
            {
               "mapId":"{$this->createdMapIds[$mapName]}",
               "name":"$mapName",
               "description":"Map description",
               "cartographersAllowedToEditMap": $cartographersAllowedToEditMap,
               "accessibleThroughLink":false,
               "owner":"Pepito",
               "tag":"city",
               "markerCategories": ["beer"],
               "markers":[
                  {
                     "markerId":"{$this->addedMarkerIds[$markerName]}",
                     "mapboxId":"poi.123456876",
                     "latitude":23.42424325,
                     "longitude":34.235235235,
                     "name":"Bubar pub",
                     "address":"Pub Address",
                     "description":"Super pub",
                     "link":"http:\/\/url.com",
                     "categories":[
                        "beer"
                     ],
                     "hideOnMapAccessibleThroughLink": false,
                     "addedAt": "@datetime@",
                     "markerGallery": []
                  }
               ]
            }
            JSON
        );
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
                true,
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
                true,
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
                true,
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
                true,
                $username
            )
        );
    }

    /**
     * @When :username edits a marker :markerName on the map :mapName with unknown categories :categories
     */
    public function pepitoEditsAMarkerOnTheMapWithUnknownCategories($username, $markerName, $mapName, $categories)
    {
        $this->httpResponse = $this->httpClient->login($username)->post(
            route: 'edit_marker_on_map',
            body: [
                'mapId' => $this->createdMapIds[$mapName],
                'latitude' => 23.42424325,
                'longitude' => 34.235235235,
                'name' => 'Bubar pub',
                'address' => 'Pub Address',
                'description' => 'Super pub',
                'link' => 'http://url.com',
                'categories' => $categories,
                'markerId' => $this->addedMarkerIds[$markerName],
                'hideOnMapAccessibleThroughLink' => true,
            ]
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

    /**
     * @Transform :markerNames
     */
    public function castMarkerNameListToArray(string $markerNames)
    {
        if ('' === $markerNames) {
            return [];
        }

        return \array_map('trim', \explode(',', $markerNames));
    }

    /**
     * @When :username tries to create a map with an invalid tag
     */
    public function pepitoTriesToCreateAMapWithAnInvalidTag($username)
    {
        $this->validator->validateMessage(
            new CreateMap(
                '',
                'Map description',
                [],
                false,
                'wrong',
                $username,
                'e9a01a8a-9d40-476e-a946-06b159cd484a'
            )
        );
    }

    /**
     * @When :username tries to edit :mapName with an invalid tag
     */
    public function pepitoTriesToEditAMapWithAnEmptyName2($username, $mapName)
    {
        $this->validator->validateMessage(
            new EditMap(
                $this->createdMapIds[$mapName],
                'name',
                '',
                true,
                [],
                'wrong',
                $username
            )
        );
    }

    /**
     * @Given :cartographer has added an asset :asset to :mapname
     */
    public function theMapHasAGalleryWithAnAsset($cartographer, $mapName, $asset)
    {
        $this->createdAssetIds[$asset] = Uuid::uuid4()->toString();

        $this->commandBus->handle(new AddAssetToMapGallery(
            $this->createdAssetIds[$asset],
            $this->createdMapIds[$mapName],
            $cartographer,
            $asset,
            \file_get_contents(__DIR__."/Fixtures/photo.jpeg"),
            [
                'COMPUTED' => [
                    'Width' => 432,
                    'Height' => 233,
                ],
                'DateTimeOriginal' => '2016:01:04 13:26:34'
            ],
        ));
    }

    /**
     * @When :cartographer adds an asset :asset to :markerName on :mapName
     */
    public function pepitoAssociatesAnAssetTo($cartographer, $asset, $markerName, $mapName)
    {
        $this->httpResponse = $this->httpClient->login($cartographer)->post(
            route: 'add_asset_to_marker_gallery',
            routeParameters: [
                'mapId' => $this->createdMapIds[$mapName],
                'markerId' => $this->addedMarkerIds[$markerName],
            ],
            body: [
                $this->createdAssetIds[$asset],
            ]
        );
    }

    /**
     * @Then the marker gallery of :markerName on :mapName has the asset :asset
     */
    public function theMarkerGalleryOfHasTheAsset($markerName, $mapName, $asset)
    {
        Assert::eq($this->httpResponse->getStatusCode(), 200);
        $this->assertSameJsonResponse(
            $this->httpResponse->getContent(),
            <<<JSON
            {
               "mapId":"@uuid@",
               "name":"Bons plans Nantes",
               "description":"Map description",
               "cartographersAllowedToEditMap":[
                  
               ],
               "accessibleThroughLink":false,
               "owner":"Pepito",
               "tag":"city",
               "markerCategories":[
                  "bar"
               ],
               "markers":[
                  {
                     "markerId":"@uuid@",
                     "mapboxId":"poi.123456876",
                     "latitude":34.42523532,
                     "longitude":54.45234523,
                     "name":"$markerName",
                     "address":"address",
                     "description":"description",
                     "link":"http:\/\/url.com",
                     "categories":[
                        "bar"
                     ],
                     "hideOnMapAccessibleThroughLink":true,
                     "addedAt":"@datetime@",
                     "markerGallery":[
                        {
                            "assetId": "{$this->createdAssetIds[$asset]}", 
                            "thumbnail": "http://localhost/api/maps/{$this->createdMapIds[$mapName]}/gallery/thumbnail/photo.jpg",
                            "preview": "http://localhost/api/maps/{$this->createdMapIds[$mapName]}/gallery/preview/photo.jpg",
                            "width": 432,
                            "height": 233
                        }
                     ]
                  }
               ]
            }
            JSON
        );
    }
}
