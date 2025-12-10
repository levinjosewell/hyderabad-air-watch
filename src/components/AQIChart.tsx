import React, { useMemo } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { getZoneHistory, getAQIColor } from '@/data/aqiData';

interface AQIChartProps {
  zone: string;
  days?: number;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const aqi = payload[0].value;
    return (
      <div className="glass-panel rounded-lg p-3 border border-primary/20">
        <p className="text-xs text-muted-foreground mb-1">{label}</p>
        <p className="font-mono text-lg font-bold" style={{ color: getAQIColor(aqi) }}>
          AQI: {aqi}
        </p>
        <div className="flex gap-4 mt-2 text-xs">
          <span className="text-muted-foreground">
            PM2.5: <span className="text-foreground font-mono">{payload[1]?.value}</span>
          </span>
          <span className="text-muted-foreground">
            PM10: <span className="text-foreground font-mono">{payload[2]?.value}</span>
          </span>
        </div>
      </div>
    );
  }
  return null;
};

const AQIChart: React.FC<AQIChartProps> = ({ zone, days = 365 }) => {
  const data = useMemo(() => {
    const history = getZoneHistory(zone, days);
    // Sample data for performance (show every 3rd day for smooth chart)
    return history.filter((_, i) => i % 3 === 0);
  }, [zone, days]);

  const gradientOffset = useMemo(() => {
    const dataMax = Math.max(...data.map((d) => d.aqi));
    const dataMin = Math.min(...data.map((d) => d.aqi));
    
    if (dataMax <= 0) return 0;
    if (dataMin >= 0) return 1;
    
    return dataMax / (dataMax - dataMin);
  }, [data]);

  return (
    <div className="w-full h-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="aqiGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(180, 100%, 50%)" stopOpacity={0.8} />
              <stop offset="50%" stopColor="hsl(180, 100%, 50%)" stopOpacity={0.3} />
              <stop offset="100%" stopColor="hsl(180, 100%, 50%)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="pm25Gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(280, 100%, 65%)" stopOpacity={0.5} />
              <stop offset="100%" stopColor="hsl(280, 100%, 65%)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="hsl(220, 20%, 20%)"
            vertical={false}
          />
          <XAxis
            dataKey="date"
            tick={{ fill: 'hsl(215, 20%, 55%)', fontSize: 10 }}
            tickLine={{ stroke: 'hsl(220, 20%, 20%)' }}
            axisLine={{ stroke: 'hsl(220, 20%, 20%)' }}
            tickFormatter={(value) => {
              const date = new Date(value);
              return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
            }}
            interval="preserveStartEnd"
            minTickGap={50}
          />
          <YAxis
            tick={{ fill: 'hsl(215, 20%, 55%)', fontSize: 10 }}
            tickLine={{ stroke: 'hsl(220, 20%, 20%)' }}
            axisLine={{ stroke: 'hsl(220, 20%, 20%)' }}
            domain={[0, 'dataMax + 30']}
          />
          <Tooltip content={<CustomTooltip />} />
          
          {/* Threshold lines */}
          <ReferenceLine y={50} stroke="hsl(145, 80%, 35%)" strokeDasharray="5 5" strokeOpacity={0.5} />
          <ReferenceLine y={100} stroke="hsl(120, 60%, 45%)" strokeDasharray="5 5" strokeOpacity={0.5} />
          <ReferenceLine y={150} stroke="hsl(45, 100%, 50%)" strokeDasharray="5 5" strokeOpacity={0.5} />
          <ReferenceLine y={200} stroke="hsl(30, 100%, 50%)" strokeDasharray="5 5" strokeOpacity={0.5} />
          
          <Area
            type="monotone"
            dataKey="pm10"
            stroke="transparent"
            fill="url(#pm25Gradient)"
            fillOpacity={0.3}
          />
          <Area
            type="monotone"
            dataKey="pm25"
            stroke="transparent"
            fill="url(#pm25Gradient)"
            fillOpacity={0.5}
          />
          <Area
            type="monotone"
            dataKey="aqi"
            stroke="hsl(180, 100%, 50%)"
            strokeWidth={2}
            fill="url(#aqiGradient)"
            fillOpacity={1}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AQIChart;
