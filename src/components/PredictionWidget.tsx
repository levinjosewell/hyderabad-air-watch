import React, { useState, useEffect } from 'react';
import { predictAQI, getAQIClassName, getAQIColor } from '@/data/aqiData';
import { Brain, Calendar, TrendingUp, Gauge } from 'lucide-react';
import { Slider } from '@/components/ui/slider';

const PredictionWidget: React.FC = () => {
  const [daysFuture, setDaysFuture] = useState(7);
  const [prediction, setPrediction] = useState(() => predictAQI(17.44, 78.38, 7));
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setPrediction(predictAQI(17.44, 78.38, daysFuture));
      setIsLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [daysFuture]);

  const futureDate = new Date();
  futureDate.setDate(futureDate.getDate() + daysFuture);

  return (
    <div className="glass-panel rounded-xl p-5 h-full">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 rounded-lg bg-accent/20">
          <Brain className="w-4 h-4 text-accent" />
        </div>
        <div>
          <h3 className="font-semibold text-sm">ML Prediction Engine</h3>
          <p className="text-xs text-muted-foreground">RandomForest Model</p>
        </div>
      </div>

      {/* Day selector */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-muted-foreground">Forecast horizon</span>
          <span className="text-xs font-mono text-primary">{daysFuture} days</span>
        </div>
        <Slider
          value={[daysFuture]}
          onValueChange={([value]) => setDaysFuture(value)}
          min={1}
          max={30}
          step={1}
          className="w-full"
        />
      </div>

      {/* Prediction result */}
      <div className={`transition-all duration-300 ${isLoading ? 'opacity-50' : 'opacity-100'}`}>
        <div className="flex items-center gap-2 mb-3">
          <Calendar className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">
            {futureDate.toLocaleDateString('en-US', { 
              weekday: 'short', 
              month: 'short', 
              day: 'numeric' 
            })}
          </span>
        </div>

        <div className="flex items-baseline gap-3 mb-2">
          <span 
            className={`stat-value ${getAQIClassName(prediction.aqi)}`}
            style={{ color: getAQIColor(prediction.aqi) }}
          >
            {prediction.aqi}
          </span>
          <span className="text-lg text-muted-foreground">AQI</span>
        </div>
        
        <div className="flex items-center gap-2">
          <span 
            className={`text-sm font-medium ${getAQIClassName(prediction.aqi)}`}
            style={{ color: getAQIColor(prediction.aqi) }}
          >
            {prediction.status}
          </span>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-3 mt-5 pt-4 border-t border-border/50">
        <div className="glass-panel-light rounded-lg p-3">
          <p className="text-xs text-muted-foreground mb-1">PM2.5</p>
          <p className="font-mono font-semibold">{prediction.pm25}</p>
          <p className="text-xs text-muted-foreground">µg/m³</p>
        </div>
        <div className="glass-panel-light rounded-lg p-3">
          <p className="text-xs text-muted-foreground mb-1">PM10</p>
          <p className="font-mono font-semibold">{prediction.pm10}</p>
          <p className="text-xs text-muted-foreground">µg/m³</p>
        </div>
      </div>

      {/* Confidence */}
      <div className="mt-4 pt-4 border-t border-border/50">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Gauge className="w-4 h-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Model Confidence</span>
          </div>
          <span className="text-xs font-mono text-primary">
            {Math.round(prediction.confidence * 100)}%
          </span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
            style={{ width: `${prediction.confidence * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default PredictionWidget;
