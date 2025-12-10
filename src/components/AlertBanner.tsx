import React, { useState, useEffect } from 'react';
import { AlertTriangle, X, Bell, Shield } from 'lucide-react';
import { predictAQI, zones } from '@/data/aqiData';

const AlertBanner: React.FC = () => {
  const [alerts, setAlerts] = useState<{ zone: string; aqi: number; type: 'current' | 'predicted' }[]>([]);
  const [dismissed, setDismissed] = useState<string[]>([]);

  useEffect(() => {
    // Check for alerts every 30 seconds
    const checkAlerts = () => {
      const newAlerts: { zone: string; aqi: number; type: 'current' | 'predicted' }[] = [];
      
      zones.forEach(zone => {
        const current = predictAQI(zone.lat, zone.lon, 0);
        const predicted = predictAQI(zone.lat, zone.lon, 1);
        
        if (current.aqi > 150 && !dismissed.includes(`${zone.name}-current`)) {
          newAlerts.push({ zone: zone.name, aqi: current.aqi, type: 'current' });
        }
        if (predicted.aqi > 150 && current.aqi <= 150 && !dismissed.includes(`${zone.name}-predicted`)) {
          newAlerts.push({ zone: zone.name, aqi: predicted.aqi, type: 'predicted' });
        }
      });
      
      setAlerts(newAlerts);
    };

    checkAlerts();
    const interval = setInterval(checkAlerts, 30000);
    return () => clearInterval(interval);
  }, [dismissed]);

  const dismissAlert = (zone: string, type: string) => {
    setDismissed(prev => [...prev, `${zone}-${type}`]);
  };

  if (alerts.length === 0) return null;

  return (
    <div className="space-y-2">
      {alerts.slice(0, 3).map((alert, index) => (
        <div
          key={`${alert.zone}-${alert.type}`}
          className="glass-panel rounded-xl p-4 border border-destructive/30 bg-destructive/10 animate-fade-in glow-danger"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-destructive/20 mt-0.5">
                {alert.type === 'current' ? (
                  <AlertTriangle className="w-5 h-5 text-destructive" />
                ) : (
                  <Bell className="w-5 h-5 text-orange-400" />
                )}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-semibold text-destructive">
                    {alert.type === 'current' ? 'Active Alert' : 'Predicted Alert'}
                  </h4>
                  <span className="px-2 py-0.5 text-xs rounded-full bg-destructive/20 text-destructive font-mono">
                    AQI {alert.aqi}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  {alert.type === 'current' 
                    ? `Poor air quality detected in ${alert.zone}. Consider limiting outdoor activities.`
                    : `Air quality in ${alert.zone} is predicted to deteriorate within 24 hours.`
                  }
                </p>
                <div className="flex items-center gap-4 mt-2">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="w-3 h-3" />
                    {alert.zone}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Shield className="w-3 h-3" />
                    Wear N95 mask outdoors
                  </div>
                </div>
              </div>
            </div>
            <button
              onClick={() => dismissAlert(alert.zone, alert.type)}
              className="p-1.5 rounded-lg hover:bg-muted/50 transition-colors"
            >
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

const MapPin = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export default AlertBanner;
