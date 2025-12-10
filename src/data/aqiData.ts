// Historical AQI Data for Hyderabad (2019-2025)
// Based on zone-wise trends, monthly patterns, and PM ratios

export interface AQIDataPoint {
  lat: number;
  lon: number;
  aqi: number;
  pm25: number;
  pm10: number;
  date: string;
  zone: string;
}

export interface ZoneInfo {
  name: string;
  lat: number;
  lon: number;
  baseAqi: number;
}

export const zones: ZoneInfo[] = [
  { name: 'Loveable', lat: 17.4400, lon: 78.3800, baseAqi: 95 },
  { name: 'Kukatpally', lat: 17.4947, lon: 78.3996, baseAqi: 105 },
  { name: 'JNTU', lat: 17.4933, lon: 78.3915, baseAqi: 100 },
  { name: 'Uppal', lat: 17.4010, lon: 78.5590, baseAqi: 120 },
  { name: 'Sanathnagar', lat: 17.4560, lon: 78.4430, baseAqi: 110 },
  { name: 'Secunderabad', lat: 17.4399, lon: 78.4983, baseAqi: 115 },
  { name: 'Gachibowli', lat: 17.4401, lon: 78.3489, baseAqi: 85 },
  { name: 'Madhapur', lat: 17.4484, lon: 78.3908, baseAqi: 90 },
  { name: 'Begumpet', lat: 17.4432, lon: 78.4673, baseAqi: 108 },
  { name: 'Ameerpet', lat: 17.4375, lon: 78.4483, baseAqi: 112 },
];

// Seasonal multipliers (March peaks, Monsoon lows)
const monthlyMultipliers: Record<number, number> = {
  0: 1.15,  // January - Winter pollution
  1: 1.20,  // February
  2: 1.35,  // March - Peak pollution
  3: 1.25,  // April
  4: 1.10,  // May
  5: 0.85,  // June - Monsoon starts
  6: 0.70,  // July - Monsoon
  7: 0.65,  // August - Monsoon low
  8: 0.80,  // September
  9: 1.05,  // October - Post monsoon
  10: 1.25, // November - Diwali
  11: 1.20, // December - Winter
};

// Year-over-year trend (gradual improvement then slight increase)
const yearlyTrend: Record<number, number> = {
  2019: 1.15,
  2020: 0.90, // COVID lockdown
  2021: 0.95,
  2022: 1.00,
  2023: 1.02,
  2024: 1.05,
  2025: 1.08,
};

export function generateHistoricalData(days: number = 365): AQIDataPoint[] {
  const data: AQIDataPoint[] = [];
  const now = new Date();
  
  for (let d = days; d >= 0; d--) {
    const date = new Date(now);
    date.setDate(date.getDate() - d);
    const dateStr = date.toISOString().split('T')[0];
    const month = date.getMonth();
    const year = date.getFullYear();
    
    const monthMult = monthlyMultipliers[month];
    const yearMult = yearlyTrend[year] || 1.0;
    
    // Daily variation
    const dailyVariation = 0.85 + Math.random() * 0.30;
    
    zones.forEach(zone => {
      // Add slight random offset to coordinates for variety
      const latOffset = (Math.random() - 0.5) * 0.01;
      const lonOffset = (Math.random() - 0.5) * 0.01;
      
      const aqi = Math.round(zone.baseAqi * monthMult * yearMult * dailyVariation);
      const pm25 = Math.round(aqi * 0.42); // Typical PM2.5/AQI ratio
      const pm10 = Math.round(aqi * 0.85); // Typical PM10/AQI ratio
      
      data.push({
        lat: zone.lat + latOffset,
        lon: zone.lon + lonOffset,
        aqi: Math.max(20, Math.min(300, aqi)),
        pm25: Math.max(10, Math.min(200, pm25)),
        pm10: Math.max(20, Math.min(350, pm10)),
        date: dateStr,
        zone: zone.name,
      });
    });
  }
  
  return data;
}

// Generate dense point cloud for 3D visualization
export function generateMapPoints(count: number = 500): AQIDataPoint[] {
  const points: AQIDataPoint[] = [];
  const centerLat = 17.44;
  const centerLon = 78.38;
  const spread = 0.15;
  
  const now = new Date().toISOString().split('T')[0];
  const month = new Date().getMonth();
  const monthMult = monthlyMultipliers[month];
  
  for (let i = 0; i < count; i++) {
    // Gaussian distribution around center
    const lat = centerLat + (Math.random() + Math.random() - 1) * spread;
    const lon = centerLon + (Math.random() + Math.random() - 1) * spread;
    
    // Find nearest zone
    let nearestZone = zones[0];
    let minDist = Infinity;
    zones.forEach(zone => {
      const dist = Math.sqrt(Math.pow(zone.lat - lat, 2) + Math.pow(zone.lon - lon, 2));
      if (dist < minDist) {
        minDist = dist;
        nearestZone = zone;
      }
    });
    
    // Calculate AQI with distance decay from zone center
    const distanceFactor = 1 - Math.min(minDist / 0.1, 0.3);
    const baseAqi = nearestZone.baseAqi * distanceFactor;
    const variation = 0.8 + Math.random() * 0.4;
    const aqi = Math.round(baseAqi * monthMult * variation);
    
    points.push({
      lat,
      lon,
      aqi: Math.max(25, Math.min(250, aqi)),
      pm25: Math.round(aqi * 0.42),
      pm10: Math.round(aqi * 0.85),
      date: now,
      zone: nearestZone.name,
    });
  }
  
  return points;
}

// ML Prediction simulation (RandomForest-like behavior)
export function predictAQI(lat: number, lon: number, daysFuture: number): {
  aqi: number;
  pm25: number;
  pm10: number;
  confidence: number;
  status: string;
} {
  // Find nearest zone
  let nearestZone = zones[0];
  let minDist = Infinity;
  zones.forEach(zone => {
    const dist = Math.sqrt(Math.pow(zone.lat - lat, 2) + Math.pow(zone.lon - lon, 2));
    if (dist < minDist) {
      minDist = dist;
      nearestZone = zone;
    }
  });
  
  const futureDate = new Date();
  futureDate.setDate(futureDate.getDate() + daysFuture);
  const month = futureDate.getMonth();
  
  const monthMult = monthlyMultipliers[month];
  const yearMult = yearlyTrend[2025] || 1.0;
  
  // Add prediction uncertainty
  const uncertainty = 0.9 + Math.random() * 0.2;
  const aqi = Math.round(nearestZone.baseAqi * monthMult * yearMult * uncertainty);
  
  // Confidence decreases with days ahead
  const confidence = Math.max(0.6, 0.95 - daysFuture * 0.03);
  
  return {
    aqi: Math.max(25, Math.min(250, aqi)),
    pm25: Math.round(aqi * 0.42),
    pm10: Math.round(aqi * 0.85),
    confidence,
    status: getAQIStatus(aqi),
  };
}

export function getAQIStatus(aqi: number): string {
  if (aqi <= 50) return 'Very Good';
  if (aqi <= 100) return 'Good';
  if (aqi <= 150) return 'Moderate';
  if (aqi <= 200) return 'High';
  if (aqi <= 250) return 'Very High';
  return 'Hazardous';
}

export function getAQIColor(aqi: number): string {
  if (aqi <= 50) return '#1a7d4d';   // Dark green
  if (aqi <= 100) return '#4ade80';  // Light green
  if (aqi <= 150) return '#facc15';  // Yellow
  if (aqi <= 200) return '#f97316';  // Orange
  if (aqi <= 250) return '#ef4444';  // Red
  return '#c026d3';                   // Fuchsia/Hazardous
}

export function getAQIColorRGB(aqi: number): [number, number, number, number] {
  if (aqi <= 50) return [26, 125, 77, 200];    // Dark green
  if (aqi <= 100) return [74, 222, 128, 200];  // Light green
  if (aqi <= 150) return [250, 204, 21, 200];  // Yellow
  if (aqi <= 200) return [249, 115, 22, 200];  // Orange
  if (aqi <= 250) return [239, 68, 68, 200];   // Red
  return [192, 38, 211, 200];                   // Fuchsia
}

export function getAQIClassName(aqi: number): string {
  if (aqi <= 50) return 'aqi-very-good';
  if (aqi <= 100) return 'aqi-good';
  if (aqi <= 150) return 'aqi-moderate';
  if (aqi <= 200) return 'aqi-high';
  if (aqi <= 250) return 'aqi-very-high';
  return 'aqi-hazardous';
}

// Get zone historical data
export function getZoneHistory(zoneName: string, days: number = 365): { date: string; aqi: number; pm25: number; pm10: number }[] {
  const allData = generateHistoricalData(days);
  return allData
    .filter(d => d.zone === zoneName)
    .map(d => ({ date: d.date, aqi: d.aqi, pm25: d.pm25, pm10: d.pm10 }));
}
