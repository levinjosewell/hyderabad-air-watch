import React from 'react';
import { Wind, Cpu, Database, Zap } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="glass-panel border-b border-border/50 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/30 blur-xl rounded-full" />
            <div className="relative p-2.5 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30">
              <Wind className="w-6 h-6 text-primary" />
            </div>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">
              <span className="text-primary">AQI</span>
              <span className="text-foreground">Vision</span>
            </h1>
            <p className="text-xs text-muted-foreground">
              Hyderabad Air Quality Intelligence Platform
            </p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Cpu className="w-4 h-4 text-primary" />
            <span>GPU Accelerated</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Database className="w-4 h-4 text-accent" />
            <span>2019-2025 Data</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Zap className="w-4 h-4 text-yellow-400" />
            <span>ML Predictions</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel-light">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs font-medium">System Online</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
