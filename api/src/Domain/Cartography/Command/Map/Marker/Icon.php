<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\Marker;

/**
 * Todo: should be move to the read side.
 */
final class Icon
{
    private const DEFAULT_MARKER_NAME = 'marker';

    private string $name;
    private string $color;

    /** @var array<int, array{icon: string, color: string}> */
    private static array $iconSet = [
        ['icon' => 'aerialway', 'color' => '#a90edc'],
        ['icon' => 'airfield', 'color' => '#7f728b'],
        ['icon' => 'airport', 'color' => '#bd3c4e'],
        ['icon' => 'alcohol-shop', 'color' => '#360947'],
        ['icon' => 'american-football', 'color' => '#f06034'],
        ['icon' => 'amusement-park', 'color' => '#826c00'],
        ['icon' => 'aquarium', 'color' => '#b1bd00'],
        ['icon' => 'art-gallery', 'color' => '#e33a18'],
        ['icon' => 'attraction', 'color' => '#fc6728'],
        ['icon' => 'bakery', 'color' => '#3b7f58'],
        ['icon' => 'bank', 'color' => '#708262'],
        ['icon' => 'bank-JP', 'color' => '#cac274'],
        ['icon' => 'bar', 'color' => '#D4930C'],
        ['icon' => 'barrier', 'color' => '#b188ff'],
        ['icon' => 'baseball', 'color' => '#23c692'],
        ['icon' => 'basketball', 'color' => '#6569a1'],
        ['icon' => 'bbq', 'color' => '#9be312'],
        ['icon' => 'beach', 'color' => '#93a453'],
        ['icon' => 'beer', 'color' => '#D4930C'],
        ['icon' => 'bicycle', 'color' => '#150ac7'],
        ['icon' => 'bicycle-share', 'color' => '#587fd7'],
        ['icon' => 'blood-bank', 'color' => '#be5843'],
        ['icon' => 'bowling-alley', 'color' => '#f42135'],
        ['icon' => 'bridge', 'color' => '#2E9A54'],
        ['icon' => 'building', 'color' => '#ee10bc'],
        ['icon' => 'building-alt1', 'color' => '#c7edc9'],
        ['icon' => 'bus', 'color' => '#5d29e2'],
        ['icon' => 'cafe', 'color' => '#8d254d'],
        ['icon' => 'campsite', 'color' => '#3549ff'],
        ['icon' => 'car', 'color' => '#3748b4'],
        ['icon' => 'car-rental', 'color' => '#7d6888'],
        ['icon' => 'car-repair', 'color' => '#b826a9'],
        ['icon' => 'casino', 'color' => '#fa763f'],
        ['icon' => 'castle', 'color' => '#e04090'],
        ['icon' => 'castle-JP', 'color' => '#35a152'],
        ['icon' => 'cemetery', 'color' => '#12792d'],
        ['icon' => 'cemetery-JP', 'color' => '#e279cc'],
        ['icon' => 'charging-station', 'color' => '#4fdbcb'],
        ['icon' => 'cinema', 'color' => '#bc5cd5'],
        ['icon' => 'circle', 'color' => '#7f7746'],
        ['icon' => 'circle-stroked', 'color' => '#33dd91'],
        ['icon' => 'city', 'color' => '#4e6ea7'],
        ['icon' => 'clothing-store', 'color' => '#5fb3df'],
        ['icon' => 'college', 'color' => '#b67fac'],
        ['icon' => 'college-JP', 'color' => '#8b46f6'],
        ['icon' => 'commercial', 'color' => '#363cb3'],
        ['icon' => 'communications-tower', 'color' => '#adc42b'],
        ['icon' => 'confectionery', 'color' => '#1433e9'],
        ['icon' => 'convenience', 'color' => '#93d717'],
        ['icon' => 'cricket', 'color' => '#56ab8b'],
        ['icon' => 'cross', 'color' => '#25b36f'],
        ['icon' => 'dam', 'color' => '#6dd7ad'],
        ['icon' => 'danger', 'color' => '#4262c7'],
        ['icon' => 'defibrillator', 'color' => '#24388d'],
        ['icon' => 'dentist', 'color' => '#ea093e'],
        ['icon' => 'doctor', 'color' => '#76418e'],
        ['icon' => 'dog-park', 'color' => '#c7e747'],
        ['icon' => 'drinking-water', 'color' => '#d4850f'],
        ['icon' => 'embassy', 'color' => '#45abf4'],
        ['icon' => 'emergency-phone', 'color' => '#cbfebf'],
        ['icon' => 'entrance', 'color' => '#8be4a1'],
        ['icon' => 'entrance-alt1', 'color' => '#a4ed8f'],
        ['icon' => 'farm', 'color' => '#28be0b'],
        ['icon' => 'fast-food', 'color' => '#8bcbc5'],
        ['icon' => 'fence', 'color' => '#cc08c5'],
        ['icon' => 'ferry', 'color' => '##2d84b4'],
        ['icon' => 'fire-station', 'color' => '#df771a'],
        ['icon' => 'fire-station-JP', 'color' => '#7d9d16'],
        ['icon' => 'fitness-centre', 'color' => '#4f07e5'],
        ['icon' => 'florist', 'color' => '#725aea'],
        ['icon' => 'fuel', 'color' => '#e996ce'],
        ['icon' => 'furniture', 'color' => '#da5bd1'],
        ['icon' => 'gaming', 'color' => '#287c24'],
        ['icon' => 'garden', 'color' => '#409168'],
        ['icon' => 'garden-centre', 'color' => '#102495'],
        ['icon' => 'gift', 'color' => '#7498f1'],
        ['icon' => 'globe', 'color' => '#ae84be'],
        ['icon' => 'golf', 'color' => '#1a8f95'],
        ['icon' => 'grocery', 'color' => '#ed7597'],
        ['icon' => 'hairdresser', 'color' => '#977d26'],
        ['icon' => 'harbor', 'color' => '#ba9dca'],
        ['icon' => 'hardware', 'color' => '#f6a63c'],
        ['icon' => 'heart', 'color' => '#1de95c'],
        ['icon' => 'heliport', 'color' => '#8e9258'],
        ['icon' => 'home', 'color' => '#42637b'],
        ['icon' => 'horse-riding', 'color' => '#d5388f'],
        ['icon' => 'hospital', 'color' => '#447d32'],
        ['icon' => 'hospital-JP', 'color' => '#5df59c'],
        ['icon' => 'ice-cream', 'color' => '#123ee8'],
        ['icon' => 'industry', 'color' => '#7e5067'],
        ['icon' => 'information', 'color' => '#2d1d7c'],
        ['icon' => 'jewelry-store', 'color' => '#9569f0'],
        ['icon' => 'karaoke', 'color' => '#54c22d'],
        ['icon' => 'landmark', 'color' => '#ebd46b'],
        ['icon' => 'landmark-JP', 'color' => '#ed846f'],
        ['icon' => 'landuse', 'color' => '#87d656'],
        ['icon' => 'laundry', 'color' => '#abe394'],
        ['icon' => 'library', 'color' => '#c59e45'],
        ['icon' => 'lighthouse', 'color' => '#4fd42d'],
        ['icon' => 'lodging', 'color' => '#de3d99'],
        ['icon' => 'logging', 'color' => '#bfcdf7'],
        ['icon' => 'marker', 'color' => '#a76d94'],
        ['icon' => 'marker-stroked', 'color' => '#6a58ba'],
        ['icon' => 'mobile-phone', 'color' => '#f99df7'],
        ['icon' => 'monument', 'color' => '#7f5050'],
        ['icon' => 'mountain', 'color' => '#280d4f'],
        ['icon' => 'museum', 'color' => '#4f3733'],
        ['icon' => 'music', 'color' => '#ade86c'],
        ['icon' => 'natural', 'color' => '#4b84a5'],
        ['icon' => 'optician', 'color' => '#f9f89f'],
        ['icon' => 'paint', 'color' => '#a55901'],
        ['icon' => 'park', 'color' => '#2C8E4C'],
        ['icon' => 'park-alt1', 'color' => '#2C8E4C'],
        ['icon' => 'parking', 'color' => '#617D65'],
        ['icon' => 'parking-garage', 'color' => '#617D65'],
        ['icon' => 'pharmacy', 'color' => '#3f898b'],
        ['icon' => 'picnic-site', 'color' => '#2e7533'],
        ['icon' => 'pitch', 'color' => '#9db780'],
        ['icon' => 'place-of-worship', 'color' => '#688015'],
        ['icon' => 'playground', 'color' => '#e52867'],
        ['icon' => 'police', 'color' => '#783157'],
        ['icon' => 'police-JP', 'color' => '#37c167'],
        ['icon' => 'post', 'color' => '#be5dd3'],
        ['icon' => 'post-JP', 'color' => '#2ea18d'],
        ['icon' => 'prison', 'color' => '#e0bb67'],
        ['icon' => 'rail', 'color' => '#ee14c9'],
        ['icon' => 'rail-light', 'color' => '#a5be78'],
        ['icon' => 'rail-metro', 'color' => '#c80db6'],
        ['icon' => 'ranger-station', 'color' => '#c5c204'],
        ['icon' => 'recycling', 'color' => '#376632'],
        ['icon' => 'religious-buddhist', 'color' => '#9669c2'],
        ['icon' => 'religious-christian', 'color' => '#7c28cb'],
        ['icon' => 'religious-jewish', 'color' => '#5be411'],
        ['icon' => 'religious-muslim', 'color' => '#9d3006'],
        ['icon' => 'religious-shinto', 'color' => '#dd71bf'],
        ['icon' => 'residential-community', 'color' => '#d26930'],
        ['icon' => 'restaurant', 'color' => '#b93ad8'],
        ['icon' => 'restaurant-noodle', 'color' => '#37808c'],
        ['icon' => 'restaurant-pizza', 'color' => '#fe005b'],
        ['icon' => 'restaurant-seafood', 'color' => '#3c2a89'],
        ['icon' => 'roadblock', 'color' => '#cebfd1'],
        ['icon' => 'rocket', 'color' => '#5c2421'],
        ['icon' => 'school', 'color' => '#b4261b'],
        ['icon' => 'school-JP', 'color' => '#f6a75f'],
        ['icon' => 'scooter', 'color' => '#c84a3c'],
        ['icon' => 'shelter', 'color' => '#d88996'],
        ['icon' => 'shoe', 'color' => '#22d306'],
        ['icon' => 'shop', 'color' => '#90393e'],
        ['icon' => 'skateboard', 'color' => '#8926e5'],
        ['icon' => 'skiing', 'color' => '#34184b'],
        ['icon' => 'slaughterhouse', 'color' => '#15c92e'],
        ['icon' => 'slipway', 'color' => '#beaf0a'],
        ['icon' => 'snowmobile', 'color' => '#40d2cd'],
        ['icon' => 'soccer', 'color' => '#9afc52'],
        ['icon' => 'square', 'color' => '#b096e5'],
        ['icon' => 'square-stroked', 'color' => '#8bb48b'],
        ['icon' => 'stadium', 'color' => '#5589d1'],
        ['icon' => 'star', 'color' => '#10e059'],
        ['icon' => 'star-stroked', 'color' => '#ce5588'],
        ['icon' => 'suitcase', 'color' => '#f80e3d'],
        ['icon' => 'sushi', 'color' => '#f955da'],
        ['icon' => 'swimming', 'color' => '#6d16f8'],
        ['icon' => 'table-tennis', 'color' => '#5e9283'],
        ['icon' => 'teahouse', 'color' => '#ebc922'],
        ['icon' => 'telephone', 'color' => '#7170d9'],
        ['icon' => 'tennis', 'color' => '#be5bcf'],
        ['icon' => 'theatre', 'color' => '#85f14e'],
        ['icon' => 'toilet', 'color' => '#a0ba26'],
        ['icon' => 'town', 'color' => '#79dd30'],
        ['icon' => 'town-hall', 'color' => '#dfd539'],
        ['icon' => 'triangle', 'color' => '#6b6155'],
        ['icon' => 'triangle-stroked', 'color' => '#7157a7'],
        ['icon' => 'veterinary', 'color' => '#e86d90'],
        ['icon' => 'viewpoint', 'color' => '#d83f34'],
        ['icon' => 'village', 'color' => '#126339'],
        ['icon' => 'volcano', 'color' => '#7dcfbe'],
        ['icon' => 'warehouse', 'color' => '#7aa4eb'],
        ['icon' => 'waste-basket', 'color' => '#b73ffc'],
        ['icon' => 'watch', 'color' => '#d2d511'],
        ['icon' => 'water', 'color' => '#79504f'],
        ['icon' => 'waterfall', 'color' => '#3a2942'],
        ['icon' => 'watermill', 'color' => '#8dffe9'],
        ['icon' => 'wetland', 'color' => '#b9ca1d'],
        ['icon' => 'wheelchair', 'color' => '#9684b6'],
        ['icon' => 'windmill', 'color' => '#8f33ea'],
        ['icon' => 'zoo', 'color' => '#d9135c'],
    ];

    public function __construct(string $name = 'marker', string $color = '#2196f3')
    {
        $this->name = $name;
        $this->color = $color;
    }

    /**
     * @deprecated
     */
    public static function fromNameOrCategories(string $name, string ...$categories): self
    {
        if (self::DEFAULT_MARKER_NAME === $name || empty($name)) {
            $nameFromCategory = \current(
                \array_filter(
                    $categories,
                    fn (string $category) => \in_array($category, self::$iconSet)
                )
            );

            if (false !== $nameFromCategory) {
                $name = $nameFromCategory;
            }
        }

        return new self($name);
    }

    /**
     * @param string[] $categoryCodes
     */
    public static function fromCategoryCodes(array $categoryCodes): self
    {
        foreach ($categoryCodes as $categoryCode) {
            foreach (self::$iconSet as $icon) {
                if ($icon['icon'] === $categoryCode) {
                    return new self($icon['icon'], $icon['color']);
                }
            }
        }

        return new self();
    }

    /**
     * @return array{icon: string, color: string}
     */
    public function toArray(): array
    {
        return [
            'icon' => $this->name,
            'color' => $this->color,
        ];
    }

    /**
     * @deprecated
     */
    public function __toString(): string
    {
        return $this->name;
    }
}
