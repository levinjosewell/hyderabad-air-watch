import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import AQIMap3D from '@/components/AQIMap3D';
import AQICanvasMap from '@/components/AQICanvasMap';
import AQIChart from '@/components/AQIChart';
import LiveMonitorWidget from '@/components/LiveMonitorWidget';
import PredictionWidget from '@/components/PredictionWidget';
import ZoneSelector from '@/components/ZoneSelector';
import AlertBanner from '@/components/AlertBanner';
import StatsBar from '@/components/StatsBar';
import HealthRecommendations from '@/components/HealthRecommendations';
import { predictAQI } from '@/data/aqiData';
import { BarChart3, Map, Activity, Layers, Cpu, Sparkles } from 'lucide-react';

const Index = () => {
  const [selectedZone, setSelectedZone] = useState('Loveable');
  const [activeTab, setActiveTab] = useState<'map' | 'map3d' | 'chart'>('map');
  const [currentAqi, setCurrentAqi] = useState(95);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial data load
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const prediction = predictAQI(17.44, 78.38, 0);
    setCurrentAqi(prediction.aqi);
  }, [selectedZone]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-primary/20 rounded-full animate-spin border-t-primary mx-auto" />
            <Sparkles className="w-6 h-6 text-primary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
          </div>
          <div>
            <h2 className="text-xl font-semibold">Loading AQIVision</h2>
            <p className="text-sm text-muted-foreground">Initializing ML models and data...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-primary/3 to-transparent rounded-full" />
      </div>

      <div className="relative z-10">
        <Header />
        
        <main className="p-4 md:p-6 space-y-6 max-w-[1800px] mx-auto">
          {/* Alert Banner */}
          <AlertBanner />
          
          {/* Stats Bar */}
          <StatsBar />

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            {/* Left Sidebar - Zone Selector */}
            <div className="xl:col-span-3 space-y-4">
              <ZoneSelector 
                selectedZone={selectedZone} 
                onSelectZone={setSelectedZone} 
              />
              <LiveMonitorWidget />
            </div>

            {/* Center - Map/Chart */}
            <div className="xl:col-span-6 space-y-4">
              {/* Tab switcher */}
              <div className="glass-panel rounded-xl p-1 flex gap-1">
                <button
                  onClick={() => setActiveTab('map')}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg transition-all ${
                    activeTab === 'map'
                      ? 'bg-primary/20 text-primary'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/30'
                  }`}
                >
                  <Map className="w-4 h-4" />
                  <span className="text-sm font-medium">2D Map</span>
                </button>
                <button
                  onClick={() => setActiveTab('map3d')}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg transition-all ${
                    activeTab === 'map3d'
                      ? 'bg-primary/20 text-primary'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/30'
                  }`}
                >
                  <Cpu className="w-4 h-4" />
                  <span className="text-sm font-medium">3D WebGL</span>
                  <span className="text-xs px-1.5 py-0.5 rounded bg-accent/20 text-accent">GPU</span>
                </button>
                <button
                  onClick={() => setActiveTab('chart')}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg transition-all ${
                    activeTab === 'chart'
                      ? 'bg-primary/20 text-primary'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/30'
                  }`}
                >
                  <BarChart3 className="w-4 h-4" />
                  <span className="text-sm font-medium">Trends</span>
                  <span className="text-xs px-1.5 py-0.5 rounded bg-primary/20 text-primary">365d</span>
                </button>
              </div>

              {/* Content area */}
              <div className="glass-panel rounded-xl overflow-hidden" style={{ height: '500px' }}>
                {activeTab === 'map' && (
                  <AQICanvasMap 
                    selectedZone={selectedZone} 
                    onZoneClick={setSelectedZone}
                  />
                )}
                {activeTab === 'map3d' && (
                  <AQIMap3D selectedZone={selectedZone} />
                )}
                {activeTab === 'chart' && (
                  <div className="p-4 h-full flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-semibold">Historical AQI Trend</h3>
                        <p className="text-sm text-muted-foreground">
                          {selectedZone} • Last 365 days
                        </p>
                      </div>
                      <div className="flex items-center gap-4 text-xs">
                        <div className="flex items-center gap-1">
                          <div className="w-3 h-1 bg-primary rounded" />
                          <span className="text-muted-foreground">AQI</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <div className="w-3 h-1 bg-accent/50 rounded" />
                          <span className="text-muted-foreground">PM2.5</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex-1">
                      <AQIChart zone={selectedZone} days={365} />
                    </div>
                  </div>
                )}
              </div>

              {/* Map info */}
              <div className="glass-panel-light rounded-xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Layers className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm font-medium">
                      {activeTab === 'map3d' ? 'Deck.gl HexagonLayer' : activeTab === 'map' ? 'Canvas 2D Renderer' : 'Recharts Area Chart'}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {activeTab === 'map3d' 
                        ? 'GPU-accelerated 3D visualization • 800 data points' 
                        : activeTab === 'map' 
                          ? 'Real-time 2D heatmap • 500 data points'
                          : 'Historical trend analysis • 365 days of data'
                      }
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-green-400" />
                  <span className="text-xs text-muted-foreground">Live</span>
                </div>
              </div>
            </div>

            {/* Right Sidebar - Prediction & Health */}
            <div className="xl:col-span-3 space-y-4">
              <PredictionWidget />
              <HealthRecommendations aqi={currentAqi} />
            </div>
          </div>

          {/* Footer info */}
          <div className="glass-panel-light rounded-xl p-4 flex flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-6">
              <span>📍 Focus: Kukatpally, JNTU, Loveable Area</span>
              <span>🗄️ Historical Data: 2019-2025</span>
              <span>🤖 Model: RandomForestRegressor</span>
            </div>
            <div className="flex items-center gap-2">
              <span>Built with</span>
              <span className="text-primary font-medium">React</span>
              <span>+</span>
              <span className="text-primary font-medium">Deck.gl</span>
              <span>+</span>
              <span className="text-accent font-medium">WebGL</span>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Index;
