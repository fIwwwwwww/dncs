import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { MapPin, Car, Users, Clock } from 'lucide-react';

interface ServiceArea {
  name: string;
  coordinates: [number, number][];
  color: string;
  features: string[];
}

const defaultServiceAreas: ServiceArea[] = [
  {
    name: "Central District",
    coordinates: [
      [-74.0059, 40.7128], // New York coordinates as example
      [-74.0259, 40.7128],
      [-74.0259, 40.7328],
      [-74.0059, 40.7328],
      [-74.0059, 40.7128]
    ],
    color: "hsl(var(--primary))",
    features: ["Highway Training", "City Driving", "Parallel Parking"]
  },
  {
    name: "Suburban Area",
    coordinates: [
      [-74.0359, 40.7128],
      [-74.0559, 40.7128],
      [-74.0559, 40.7328],
      [-74.0359, 40.7328],
      [-74.0359, 40.7128]
    ],
    color: "hsl(var(--secondary))",
    features: ["Residential Driving", "School Zones", "Mall Parking"]
  }
];

const ServiceAreaMap: React.FC = () => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [mapboxToken, setMapboxToken] = useState<string>('');
  const [isTokenSet, setIsTokenSet] = useState<boolean>(false);
  const [serviceAreas] = useState<ServiceArea[]>(defaultServiceAreas);

  const initializeMap = (token: string) => {
    if (!mapContainer.current || !token) return;

    mapboxgl.accessToken = token;
    
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/light-v11',
      center: [-74.0159, 40.7228], // Centered between service areas
      zoom: 12,
      pitch: 45,
    });

    // Add navigation controls
    map.current.addControl(
      new mapboxgl.NavigationControl({
        visualizePitch: true,
      }),
      'top-right'
    );

    // Add service areas when map loads
    map.current.on('load', () => {
      serviceAreas.forEach((area, index) => {
        // Add source for service area
        map.current?.addSource(`service-area-${index}`, {
          type: 'geojson',
          data: {
            type: 'Feature',
            geometry: {
              type: 'Polygon',
              coordinates: [area.coordinates]
            },
            properties: {
              name: area.name,
              features: area.features
            }
          }
        });

        // Add fill layer
        map.current?.addLayer({
          id: `service-area-fill-${index}`,
          type: 'fill',
          source: `service-area-${index}`,
          paint: {
            'fill-color': area.color,
            'fill-opacity': 0.2
          }
        });

        // Add border layer
        map.current?.addLayer({
          id: `service-area-border-${index}`,
          type: 'line',
          source: `service-area-${index}`,
          paint: {
            'line-color': area.color,
            'line-width': 3,
            'line-opacity': 0.8
          }
        });

        // Add popup on click
        map.current?.on('click', `service-area-fill-${index}`, (e) => {
          const popup = new mapboxgl.Popup()
            .setLngLat(e.lngLat)
            .setHTML(`
              <div class="p-3">
                <h3 class="font-semibold text-lg mb-2">${area.name}</h3>
                <p class="text-sm text-gray-600 mb-2">Available Services:</p>
                <ul class="text-sm space-y-1">
                  ${area.features.map(feature => `<li>• ${feature}</li>`).join('')}
                </ul>
              </div>
            `)
            .addTo(map.current!);
        });

        // Change cursor on hover
        map.current?.on('mouseenter', `service-area-fill-${index}`, () => {
          if (map.current) {
            map.current.getCanvas().style.cursor = 'pointer';
          }
        });

        map.current?.on('mouseleave', `service-area-fill-${index}`, () => {
          if (map.current) {
            map.current.getCanvas().style.cursor = '';
          }
        });
      });

      // Add markers for driving school locations
      const schoolLocations = [
        { name: "Main Office", coordinates: [-74.0159, 40.7228] as [number, number] },
        { name: "Branch Office", coordinates: [-74.0459, 40.7228] as [number, number] }
      ];

      schoolLocations.forEach(location => {
        // Create custom marker element
        const markerElement = document.createElement('div');
        markerElement.className = 'w-8 h-8 bg-primary rounded-full flex items-center justify-center shadow-lg';
        markerElement.innerHTML = '<svg class="w-4 h-4 text-primary-foreground" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"></path></svg>';

        new mapboxgl.Marker(markerElement)
          .setLngLat(location.coordinates)
          .setPopup(
            new mapboxgl.Popup({ offset: 25 })
              .setHTML(`<div class="p-2"><h4 class="font-semibold">${location.name}</h4></div>`)
          )
          .addTo(map.current!);
      });
    });
  };

  const handleTokenSubmit = () => {
    if (mapboxToken.trim()) {
      setIsTokenSet(true);
      initializeMap(mapboxToken.trim());
    }
  };

  return (
    <div className="w-full h-full">
      {!isTokenSet ? (
        <Card className="p-6 max-w-md mx-auto mt-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-semibold">Setup Map</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Enter your Mapbox public token to display the service area map. 
              You can get one from <a href="https://mapbox.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">mapbox.com</a>
            </p>
            <div className="space-y-3">
              <Input
                type="text"
                placeholder="pk.eyJ1IjoieW91ci11c2VybmFtZSI..."
                value={mapboxToken}
                onChange={(e) => setMapboxToken(e.target.value)}
                className="font-mono text-sm"
              />
              <Button onClick={handleTokenSubmit} className="w-full">
                Initialize Map
              </Button>
            </div>
          </div>
        </Card>
      ) : (
        <div className="relative w-full h-full">
          <div ref={mapContainer} className="absolute inset-0 rounded-lg shadow-lg" />
          
          {/* Service Areas Legend */}
          <Card className="absolute top-4 left-4 p-4 bg-background/95 backdrop-blur-sm">
            <h4 className="font-semibold mb-3 flex items-center gap-2">
              <Car className="h-4 w-4" />
              Service Areas
            </h4>
            <div className="space-y-2">
              {serviceAreas.map((area, index) => (
                <div key={index} className="flex items-center gap-2 text-sm">
                  <div 
                    className="w-3 h-3 rounded"
                    style={{ backgroundColor: area.color }}
                  />
                  <span className="font-medium">{area.name}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Features Card */}
          <Card className="absolute bottom-4 left-4 p-4 bg-background/95 backdrop-blur-sm max-w-xs">
            <h4 className="font-semibold mb-3 flex items-center gap-2">
              <Users className="h-4 w-4" />
              Our Services
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <Clock className="h-3 w-3 text-muted-foreground" />
                <span>Flexible Scheduling</span>
              </div>
              <div className="flex items-center gap-2">
                <Car className="h-3 w-3 text-muted-foreground" />
                <span>Modern Fleet</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-3 w-3 text-muted-foreground" />
                <span>Experienced Instructors</span>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default ServiceAreaMap;