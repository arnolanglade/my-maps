# Geocoder avec les icons mais casse le placement d'un marker sur la map

```
<Geocoder
    containerRef={geocoderContainerReference}
    render={(item: { properties: { maki: string }, text: string }) => {
        var maki = item.properties.maki || 'marker';
        return (
            `<div class='geocoder-dropdown-item'>
                <img class='geocoder-dropdown-icon'
                     src='https://unpkg.com/@mapbox/maki@6.1.0/icons/${maki}-15.svg'>
                <span class='geocoder-dropdown-text'>
                ${item.text}
                </span>
            </div>`
        );
    }}
    mapRef={mapReference}
    onViewportChange={handleGeocoderViewportChange}
    mapboxApiAccessToken="pk.eyJ1IjoiYXJub2xhbmdsYWRlIiwiYSI6ImNrMW96MnpqYzBsOTkzb29pb2hvNWRyeDQifQ.tZHIS8QcR0QB9i9mkQeTOg"
                        />
```