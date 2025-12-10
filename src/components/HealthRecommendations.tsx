import React from 'react';
import { getAQIStatus } from '@/data/aqiData';
import { Heart, Shield, Wind, AlertTriangle, Check } from 'lucide-react';

interface HealthRecommendationsProps {
  aqi: number;
}

const HealthRecommendations: React.FC<HealthRecommendationsProps> = ({ aqi }) => {
  const getRecommendations = (aqi: number) => {
    if (aqi <= 50) {
      return {
        level: 'Excellent',
        color: 'text-emerald-400',
        bgColor: 'bg-emerald-500/10',
        borderColor: 'border-emerald-500/30',
        icon: Check,
        general: 'Air quality is ideal for outdoor activities.',
        outdoor: 'Perfect conditions for all outdoor activities including jogging, cycling, and sports.',
        sensitive: 'No precautions needed for sensitive groups.',
        children: 'Children can play outdoors without any restrictions.',
      };
    }
    if (aqi <= 100) {
      return {
        level: 'Good',
        color: 'text-green-400',
        bgColor: 'bg-green-500/10',
        borderColor: 'border-green-500/30',
        icon: Check,
        general: 'Air quality is acceptable for most people.',
        outdoor: 'Suitable for most outdoor activities. Sensitive individuals should monitor symptoms.',
        sensitive: 'Unusually sensitive people should consider reducing prolonged outdoor exertion.',
        children: 'Children can engage in normal outdoor activities.',
      };
    }
    if (aqi <= 150) {
      return {
        level: 'Moderate',
        color: 'text-yellow-400',
        bgColor: 'bg-yellow-500/10',
        borderColor: 'border-yellow-500/30',
        icon: AlertTriangle,
        general: 'Members of sensitive groups may experience health effects.',
        outdoor: 'Reduce prolonged or heavy outdoor exertion. Take more breaks.',
        sensitive: 'People with respiratory or heart disease, elderly, and children should limit prolonged outdoor exposure.',
        children: 'Children should take frequent breaks during outdoor activities.',
      };
    }
    if (aqi <= 200) {
      return {
        level: 'Poor',
        color: 'text-orange-400',
        bgColor: 'bg-orange-500/10',
        borderColor: 'border-orange-500/30',
        icon: AlertTriangle,
        general: 'Everyone may begin to experience health effects.',
        outdoor: 'Avoid prolonged outdoor exertion. Move activities indoors or reschedule.',
        sensitive: 'People with respiratory or heart disease should avoid all outdoor physical activity.',
        children: 'Children should avoid prolonged outdoor exertion.',
      };
    }
    if (aqi <= 250) {
      return {
        level: 'Very Poor',
        color: 'text-red-500',
        bgColor: 'bg-red-500/10',
        borderColor: 'border-red-500/30',
        icon: Shield,
        general: 'Health alert: everyone may experience serious health effects.',
        outdoor: 'Avoid all outdoor physical activities. Stay indoors with windows closed.',
        sensitive: 'Remain indoors. Use air purifiers if available. Seek medical attention if symptoms occur.',
        children: 'Keep children indoors. Avoid outdoor school activities.',
      };
    }
    return {
      level: 'Hazardous',
      color: 'text-fuchsia-500',
      bgColor: 'bg-fuchsia-500/10',
      borderColor: 'border-fuchsia-500/30',
      icon: Shield,
      general: 'Health emergency: everyone is likely to be affected.',
      outdoor: 'Do not go outdoors. Emergency conditions. All outdoor activities should be cancelled.',
      sensitive: 'Stay indoors with air filtration. Consider evacuation if conditions persist.',
      children: 'Schools should cancel all outdoor activities. Consider remote learning.',
    };
  };

  const rec = getRecommendations(aqi);
  const Icon = rec.icon;

  return (
    <div className={`glass-panel rounded-xl p-5 ${rec.bgColor} border ${rec.borderColor}`}>
      <div className="flex items-center gap-3 mb-4">
        <div className={`p-2 rounded-lg ${rec.bgColor}`}>
          <Heart className={`w-5 h-5 ${rec.color}`} />
        </div>
        <div>
          <h3 className="font-semibold">Health Recommendations</h3>
          <p className={`text-sm ${rec.color}`}>Air Quality: {rec.level}</p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-start gap-3">
          <Icon className={`w-4 h-4 mt-0.5 ${rec.color} flex-shrink-0`} />
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">General</p>
            <p className="text-sm">{rec.general}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Wind className={`w-4 h-4 mt-0.5 ${rec.color} flex-shrink-0`} />
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Outdoor Activities</p>
            <p className="text-sm">{rec.outdoor}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Shield className={`w-4 h-4 mt-0.5 ${rec.color} flex-shrink-0`} />
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Sensitive Groups</p>
            <p className="text-sm">{rec.sensitive}</p>
          </div>
        </div>
      </div>

      {aqi > 100 && (
        <div className={`mt-4 pt-3 border-t ${rec.borderColor}`}>
          <p className="text-xs text-muted-foreground">
            💡 <strong>Tip:</strong> Consider using an N95 mask outdoors and keep windows closed.
          </p>
        </div>
      )}
    </div>
  );
};

export default HealthRecommendations;
