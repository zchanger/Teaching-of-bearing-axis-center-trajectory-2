import React, { useState } from 'react';
import { OrbitParams } from './types';
import OrbitCanvas from './components/OrbitCanvas';
import ControlPanel from './components/ControlPanel';
import EducationPanel from './components/EducationPanel';
import { Activity } from 'lucide-react';

const App: React.FC = () => {
  // Initial Simulation State
  const [orbitParams, setOrbitParams] = useState<OrbitParams>({
    forwardAmp: 70,
    backwardAmp: 30,
    speed: 1.5,
    showVectors: true,
    showComponents: true
  });

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              OrbitLogic <span className="text-slate-400 font-normal text-sm ml-2">| 轴承轨迹教学演示</span>
            </h1>
          </div>
          <div className="text-xs text-slate-500 hidden sm:block">
            基于分解合成理论 (Decomposition Theory)
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Visualizer (7/12) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Canvas Container */}
            <div className="aspect-square w-full max-h-[600px] mx-auto">
               <OrbitCanvas params={orbitParams} />
            </div>
            
            {/* Quick Tip */}
            <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-4 text-sm text-indigo-800 flex gap-3">
              <div className="shrink-0 mt-0.5">💡</div>
              <p>
                尝试调整 <strong>正进动</strong> 和 <strong>反进动</strong> 的幅值。当它们相等时，轨迹将变成一条直线。当反进动大于正进动时，轨迹将呈现“反向”运行。
              </p>
            </div>
          </div>

          {/* Right Column: Controls & Theory (5/12) */}
          <div className="lg:col-span-5 flex flex-col gap-6 h-full">
            <ControlPanel params={orbitParams} setParams={setOrbitParams} />
            <EducationPanel />
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-auto py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
          <p>© 2024 OrbitLogic Education. Designed for Rotordynamics Visualization.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
