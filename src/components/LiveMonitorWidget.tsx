import React, { useState, useEffect } from 'react';
import { predictAQI, getAQIClassName, getAQIColor, zones } from '@/data/aqiData';
import { Activity, Wind, Droplets, AlertTriangle } from 'lucide-react';

const LiveMonitorWidget: React.FC = () => {
  const [currentData, setCurrentData] = useState(() => predictAQI(17.44, 78.38, 0));
  const [prediction24h, setPrediction24h] = useState(() => predictAQI(17.44, 78.38, 1));
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentData(predictAQI(17.44, 78.38, 0));
        setPrediction24h(predictAQI(17.44, 78.38, 1));
        setIsAnimating(false);
      }, 300);
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const isAlert = currentData.aqi > 150 || prediction24h.aqi > 150;

  return (
    <div className={`glass-panel rounded-xl p-5 relative overflow-hidden transition-all duration-500 ${isAlert ? 'border-destructive/50' : ''}`}>
      {/* Alert glow effect */}
      {isAlert && (
        <div className="absolute inset-0 bg-destructive/10 animate-pulse-slow pointer-events-none" />
      )}
      
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${isAlert ? 'bg-destructive' : 'bg-primary'} pulse-dot`} />
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Live • Loveable, Kukatpally
          </span>
        </div>
        <Activity className={`w-4 h-4 ${isAlert ? 'text-destructive' : 'text-primary'} ${isAnimating ? 'animate-pulse' : ''}`} />
      </div>

      {/* Current AQI */}
      <div className={`transition-all duration-300 ${isAnimating ? 'opacity-50 scale-95' : 'opacity-100 scale-100'}`}>
        <div className="flex items-baseline gap-3 mb-1">
          <span 
            className={`stat-value ${getAQIClassName(currentData.aqi)} text-glow`}
            style={{ color: getAQIColor(currentData.aqi) }}
          >
            {currentData.aqi}
          </span>
          <span className="text-lg text-muted-foreground">AQI</span>
        </div>
        <p className={`text-sm font-medium ${getAQIClassName(currentData.aqi)}`}>
          {currentData.status}
        </p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-4 mt-5 pt-4 border-t border-border/50">
        <div className="flex items-center gap-2">
          <Wind className="w-4 h-4 text-muted-foreground" />
          <div>
            <p className="text-xs text-muted-foreground">PM2.5</p>
            <p className="font-mono font-semibold">{currentData.pm25} µg/m³</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Droplets className="w-4 h-4 text-muted-foreground" />
          <div>
            <p className="text-xs text-muted-foreground">PM10</p>
            <p className="font-mono font-semibold">{currentData.pm10} µg/m³</p>
          </div>
        </div>
      </div>

      {/* 24h Prediction */}
      <div className="mt-4 pt-4 border-t border-border/50">
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">24h Prediction</span>
          <div className="flex items-center gap-2">
            <span 
              className={`font-mono font-bold ${getAQIClassName(prediction24h.aqi)}`}
              style={{ color: getAQIColor(prediction24h.aqi) }}
            >
              {prediction24h.aqi}
            </span>
            <span className={`text-xs px-2 py-0.5 rounded-full ${
              prediction24h.aqi > currentData.aqi 
                ? 'bg-destructive/20 text-destructive' 
                : 'bg-green-500/20 text-green-400'
            }`}>
              {prediction24h.aqi > currentData.aqi ? '↑' : '↓'} {Math.abs(prediction24h.aqi - currentData.aqi)}
            </span>
          </div>
        </div>
      </div>

      {/* Alert banner */}
      {isAlert && (
        <div className="mt-4 p-3 rounded-lg bg-destructive/20 border border-destructive/30 flex items-center gap-3 animate-fade-in">
          <AlertTriangle className="w-5 h-5 text-destructive flex-shrink-0" />
          <div>
            <p className="text-sm font-semibold text-destructive">Air Quality Alert</p>
            <p className="text-xs text-destructive/80">
              AQI exceeds 150. Limit outdoor activities.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default LiveMonitorWidget;
