import React, { useEffect, useRef, useMemo } from 'react';
import { generateMapPoints, getAQIColor, zones } from '@/data/aqiData';

interface AQICanvasMapProps {
  selectedZone?: string;
  onZoneClick?: (zone: string) => void;
}

const AQICanvasMap: React.FC<AQICanvasMapProps> = ({ selectedZone, onZoneClick }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const data = useMemo(() => generateMapPoints(500), []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    // Map bounds
    const minLat = 17.35;
    const maxLat = 17.55;
    const minLon = 78.28;
    const maxLon = 78.58;

    const latToY = (lat: number) => rect.height - ((lat - minLat) / (maxLat - minLat)) * rect.height;
    const lonToX = (lon: number) => ((lon - minLon) / (maxLon - minLon)) * rect.width;

    // Clear and draw background gradient
    const bgGradient = ctx.createLinearGradient(0, 0, 0, rect.height);
    bgGradient.addColorStop(0, '#0a0f1a');
    bgGradient.addColorStop(1, '#1a1f2e');
    ctx.fillStyle = bgGradient;
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Draw grid
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 10; i++) {
      const x = (i / 10) * rect.width;
      const y = (i / 10) * rect.height;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, rect.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(rect.width, y);
      ctx.stroke();
    }

    // Draw data points with glow
    data.forEach((point) => {
      const x = lonToX(point.lon);
      const y = latToY(point.lat);
      const radius = Math.max(4, (point.aqi / 250) * 12);
      const color = getAQIColor(point.aqi);

      // Glow effect
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius * 2);
      gradient.addColorStop(0, color + '80');
      gradient.addColorStop(0.5, color + '40');
      gradient.addColorStop(1, color + '00');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, radius * 2, 0, Math.PI * 2);
      ctx.fill();

      // Core point
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    });

    // Draw zone markers
    zones.forEach((zone) => {
      const x = lonToX(zone.lon);
      const y = latToY(zone.lat);
      const isSelected = zone.name === selectedZone;
      const color = isSelected ? '#00ffff' : getAQIColor(zone.baseAqi);

      // Outer glow for selected
      if (isSelected) {
        const glow = ctx.createRadialGradient(x, y, 0, x, y, 30);
        glow.addColorStop(0, 'rgba(0, 255, 255, 0.4)');
        glow.addColorStop(1, 'rgba(0, 255, 255, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(x, y, 30, 0, Math.PI * 2);
        ctx.fill();
      }

      // Marker
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, isSelected ? 10 : 8, 0, Math.PI * 2);
      ctx.fill();

      // Border
      ctx.strokeStyle = 'white';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Label
      ctx.fillStyle = 'white';
      ctx.font = isSelected ? 'bold 11px Inter' : '10px Inter';
      ctx.textAlign = 'center';
      ctx.fillText(zone.name, x, y - 15);
    });

    // Draw title
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.font = '12px Inter';
    ctx.textAlign = 'left';
    ctx.fillText('Kukatpally / JNTU / Loveable Region', 15, 25);

    // Draw compass
    const compassX = rect.width - 40;
    const compassY = 40;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(compassX, compassY - 15);
    ctx.lineTo(compassX, compassY + 15);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(compassX - 15, compassY);
    ctx.lineTo(compassX + 15, compassY);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.font = 'bold 10px Inter';
    ctx.textAlign = 'center';
    ctx.fillText('N', compassX, compassY - 20);

  }, [data, selectedZone]);

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas || !onZoneClick) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const minLat = 17.35;
    const maxLat = 17.55;
    const minLon = 78.28;
    const maxLon = 78.58;

    const latToY = (lat: number) => rect.height - ((lat - minLat) / (maxLat - minLat)) * rect.height;
    const lonToX = (lon: number) => ((lon - minLon) / (maxLon - minLon)) * rect.width;

    // Check if click is near any zone
    for (const zone of zones) {
      const zx = lonToX(zone.lon);
      const zy = latToY(zone.lat);
      const dist = Math.sqrt((x - zx) ** 2 + (y - zy) ** 2);
      if (dist < 20) {
        onZoneClick(zone.name);
        break;
      }
    }
  };

  return (
    <canvas
      ref={canvasRef}
      onClick={handleClick}
      className="w-full h-full cursor-pointer"
      style={{ display: 'block' }}
    />
  );
};

export default AQICanvasMap;
