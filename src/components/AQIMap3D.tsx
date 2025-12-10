import React, { useState, useMemo } from 'react';
import DeckGL from '@deck.gl/react';
import { HexagonLayer } from '@deck.gl/aggregation-layers';
import { ScatterplotLayer } from '@deck.gl/layers';
import { generateMapPoints, getAQIColorRGB, zones } from '@/data/aqiData';

const INITIAL_VIEW_STATE = {
  latitude: 17.44,
  longitude: 78.38,
  zoom: 12,
  pitch: 45,
  bearing: -30,
};

// Color scale for hexagon layer
const COLOR_RANGE: [number, number, number][] = [
  [26, 125, 77],    // Very Good - Dark green
  [74, 222, 128],   // Good - Light green
  [250, 204, 21],   // Moderate - Yellow
  [249, 115, 22],   // High - Orange
  [239, 68, 68],    // Very High - Red
  [192, 38, 211],   // Hazardous - Fuchsia
];

interface AQIMap3DProps {
  onHover?: (info: any) => void;
  selectedZone?: string;
}

const AQIMap3D: React.FC<AQIMap3DProps> = ({ onHover, selectedZone }) => {
  const [hoverInfo, setHoverInfo] = useState<any>(null);

  const data = useMemo(() => generateMapPoints(800), []);

  const layers = useMemo(() => [
    // Main hexagon layer for AQI visualization
    new HexagonLayer({
      id: 'aqi-hexagon-layer',
      data,
      pickable: true,
      extruded: true,
      radius: 300,
      elevationScale: 30,
      elevationRange: [0, 1000],
      getPosition: (d: any) => [d.lon, d.lat],
      getElevationWeight: (d: any) => d.aqi,
      getColorWeight: (d: any) => d.aqi,
      colorRange: COLOR_RANGE,
      colorScaleType: 'quantize',
      colorDomain: [0, 250],
      coverage: 0.8,
      upperPercentile: 100,
      material: {
        ambient: 0.64,
        diffuse: 0.6,
        shininess: 32,
        specularColor: [51, 51, 51]
      },
      transitions: {
        elevationScale: 300,
      },
      onHover: (info: any) => {
        setHoverInfo(info);
        onHover?.(info);
        return true;
      },
    }),
    // Zone markers
    new ScatterplotLayer({
      id: 'zone-markers',
      data: zones,
      pickable: true,
      opacity: 0.9,
      stroked: true,
      filled: true,
      radiusScale: 1,
      radiusMinPixels: 8,
      radiusMaxPixels: 20,
      lineWidthMinPixels: 2,
      getPosition: (d: any) => [d.lon, d.lat],
      getRadius: (d: any) => selectedZone === d.name ? 150 : 100,
      getFillColor: (d: any) => {
        const color = getAQIColorRGB(d.baseAqi);
        return selectedZone === d.name ? [0, 255, 255, 255] : color;
      },
      getLineColor: [255, 255, 255, 200],
      onHover: (info: any) => {
        if (info.object) {
          setHoverInfo({ ...info, isZone: true });
        }
        return true;
      },
    }),
  ], [data, selectedZone, onHover]);

  return (
    <div className="relative w-full h-full">
      <DeckGL
        initialViewState={INITIAL_VIEW_STATE as any}
        controller={true}
        layers={layers}
        style={{ background: 'linear-gradient(180deg, #0a0f1a 0%, #1a1f2e 100%)' }}
      />
      
      {/* Hover tooltip */}
      {hoverInfo?.object && (
        <div
          className="absolute pointer-events-none glass-panel rounded-lg p-3 z-50 animate-fade-in"
          style={{
            left: hoverInfo.x + 10,
            top: hoverInfo.y + 10,
          }}
        >
          {hoverInfo.isZone ? (
            <div className="space-y-1">
              <p className="font-semibold text-primary">{hoverInfo.object.name}</p>
              <p className="text-sm text-muted-foreground">Base AQI: {hoverInfo.object.baseAqi}</p>
            </div>
          ) : (
            <div className="space-y-1">
              <p className="text-sm">
                <span className="text-muted-foreground">Points: </span>
                <span className="font-mono text-primary">{hoverInfo.object.points?.length || 0}</span>
              </p>
              <p className="text-sm">
                <span className="text-muted-foreground">Avg AQI: </span>
                <span className="font-mono font-bold text-primary">
                  {Math.round(hoverInfo.object.colorValue || 0)}
                </span>
              </p>
            </div>
          )}
        </div>
      )}
      
      {/* Map legend */}
      <div className="absolute bottom-4 left-4 glass-panel rounded-lg p-4 space-y-2">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">AQI Scale</p>
        <div className="space-y-1">
          {[
            { label: 'Very Good (0-50)', color: 'bg-aqi-very-good' },
            { label: 'Good (51-100)', color: 'bg-aqi-good' },
            { label: 'Moderate (101-150)', color: 'bg-aqi-moderate' },
            { label: 'High (151-200)', color: 'bg-aqi-high' },
            { label: 'Very High (201-250)', color: 'bg-aqi-very-high' },
            { label: 'Hazardous (250+)', color: 'bg-aqi-hazardous' },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-sm ${item.color}`} />
              <span className="text-xs text-muted-foreground">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Controls hint */}
      <div className="absolute top-4 right-4 glass-panel rounded-lg p-3">
        <p className="text-xs text-muted-foreground">
          <span className="text-primary">Drag</span> to pan • <span className="text-primary">Scroll</span> to zoom • <span className="text-primary">Right-drag</span> to rotate
        </p>
      </div>
    </div>
  );
};

export default AQIMap3D;
