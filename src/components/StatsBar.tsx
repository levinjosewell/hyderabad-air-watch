import React, { useMemo } from 'react';
import { generateMapPoints, getAQIColor, getAQIClassName, zones } from '@/data/aqiData';
import { TrendingUp, TrendingDown, Minus, Activity, MapPin, BarChart3 } from 'lucide-react';

const StatsBar: React.FC = () => {
  const stats = useMemo(() => {
    const points = generateMapPoints(500);
    const avgAqi = Math.round(points.reduce((sum, p) => sum + p.aqi, 0) / points.length);
    const maxAqi = Math.max(...points.map(p => p.aqi));
    const minAqi = Math.min(...points.map(p => p.aqi));
    
    // Find zone with highest AQI
    let maxZone = zones[0];
    let maxZoneAqi = 0;
    zones.forEach(zone => {
      const zonePoints = points.filter(p => p.zone === zone.name);
      const zoneAvg = zonePoints.reduce((sum, p) => sum + p.aqi, 0) / zonePoints.length;
      if (zoneAvg > maxZoneAqi) {
        maxZoneAqi = zoneAvg;
        maxZone = zone;
      }
    });

    return { avgAqi, maxAqi, minAqi, maxZone: maxZone.name, maxZoneAqi: Math.round(maxZoneAqi) };
  }, []);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div className="glass-panel rounded-xl p-4">
        <div className="flex items-center gap-2 mb-2">
          <Activity className="w-4 h-4 text-primary" />
          <span className="stat-label">Avg AQI</span>
        </div>
        <div className="flex items-baseline gap-2">
          <span 
            className={`text-3xl font-mono font-bold ${getAQIClassName(stats.avgAqi)}`}
            style={{ color: getAQIColor(stats.avgAqi) }}
          >
            {stats.avgAqi}
          </span>
          <span className="text-xs text-muted-foreground">region avg</span>
        </div>
      </div>

      <div className="glass-panel rounded-xl p-4">
        <div className="flex items-center gap-2 mb-2">
          <TrendingUp className="w-4 h-4 text-destructive" />
          <span className="stat-label">Peak AQI</span>
        </div>
        <div className="flex items-baseline gap-2">
          <span 
            className={`text-3xl font-mono font-bold ${getAQIClassName(stats.maxAqi)}`}
            style={{ color: getAQIColor(stats.maxAqi) }}
          >
            {stats.maxAqi}
          </span>
          <span className="text-xs text-muted-foreground">highest</span>
        </div>
      </div>

      <div className="glass-panel rounded-xl p-4">
        <div className="flex items-center gap-2 mb-2">
          <TrendingDown className="w-4 h-4 text-green-400" />
          <span className="stat-label">Best AQI</span>
        </div>
        <div className="flex items-baseline gap-2">
          <span 
            className={`text-3xl font-mono font-bold ${getAQIClassName(stats.minAqi)}`}
            style={{ color: getAQIColor(stats.minAqi) }}
          >
            {stats.minAqi}
          </span>
          <span className="text-xs text-muted-foreground">lowest</span>
        </div>
      </div>

      <div className="glass-panel rounded-xl p-4">
        <div className="flex items-center gap-2 mb-2">
          <MapPin className="w-4 h-4 text-orange-400" />
          <span className="stat-label">Hotspot</span>
        </div>
        <div>
          <span className="text-lg font-semibold text-foreground">{stats.maxZone}</span>
          <div className="flex items-center gap-1 mt-1">
            <span 
              className={`text-sm font-mono ${getAQIClassName(stats.maxZoneAqi)}`}
              style={{ color: getAQIColor(stats.maxZoneAqi) }}
            >
              {stats.maxZoneAqi}
            </span>
            <span className="text-xs text-muted-foreground">AQI</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsBar;
