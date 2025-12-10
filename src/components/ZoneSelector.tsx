import React from 'react';
import { zones, getAQIColor, getAQIClassName, predictAQI } from '@/data/aqiData';
import { MapPin, ChevronRight } from 'lucide-react';

interface ZoneSelectorProps {
  selectedZone: string;
  onSelectZone: (zone: string) => void;
}

const ZoneSelector: React.FC<ZoneSelectorProps> = ({ selectedZone, onSelectZone }) => {
  return (
    <div className="glass-panel rounded-xl p-4">
      <div className="flex items-center gap-2 mb-4">
        <MapPin className="w-4 h-4 text-primary" />
        <h3 className="font-semibold text-sm">Monitoring Zones</h3>
      </div>
      
      <div className="space-y-2 max-h-[400px] overflow-y-auto scrollbar-thin pr-2">
        {zones.map((zone) => {
          const currentAqi = predictAQI(zone.lat, zone.lon, 0).aqi;
          const isSelected = selectedZone === zone.name;
          
          return (
            <button
              key={zone.name}
              onClick={() => onSelectZone(zone.name)}
              className={`w-full p-3 rounded-lg transition-all duration-200 flex items-center justify-between group ${
                isSelected 
                  ? 'bg-primary/20 border border-primary/30' 
                  : 'glass-panel-light hover:bg-muted/50 border border-transparent'
              }`}
            >
              <div className="flex items-center gap-3">
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: getAQIColor(currentAqi) }}
                />
                <div className="text-left">
                  <p className={`text-sm font-medium ${isSelected ? 'text-primary' : 'text-foreground'}`}>
                    {zone.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {zone.lat.toFixed(4)}°N, {zone.lon.toFixed(4)}°E
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <span 
                  className={`font-mono font-bold text-sm ${getAQIClassName(currentAqi)}`}
                  style={{ color: getAQIColor(currentAqi) }}
                >
                  {currentAqi}
                </span>
                <ChevronRight className={`w-4 h-4 text-muted-foreground transition-transform ${
                  isSelected ? 'rotate-90' : 'group-hover:translate-x-1'
                }`} />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ZoneSelector;
