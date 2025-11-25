import React from 'react';
import { OrbitParams } from '../types';
import { Sliders, Play, Eye, Activity } from 'lucide-react';

interface Props {
  params: OrbitParams;
  setParams: React.Dispatch<React.SetStateAction<OrbitParams>>;
}

const ControlPanel: React.FC<Props> = ({ params, setParams }) => {
  
  const handleChange = (key: keyof OrbitParams, value: number | boolean) => {
    setParams(prev => ({ ...prev, [key]: value }));
  };

  // Determine the type of orbit
  const getOrbitType = () => {
    if (params.forwardAmp === params.backwardAmp) return "直线运动 (Straight Line)";
    if (params.backwardAmp === 0) return "纯正进动 (Pure Forward)";
    if (params.forwardAmp === 0) return "纯反进动 (Pure Backward)";
    if (params.forwardAmp > params.backwardAmp) return "椭圆 - 正进动 (Forward Ellipse)";
    return "椭圆 - 反进动 (Backward Ellipse)";
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-full flex flex-col gap-6">
      <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
        <Sliders className="w-5 h-5 text-indigo-600" />
        <h2 className="text-lg font-bold text-slate-800">控制参数 (Controls)</h2>
      </div>

      <div className="space-y-6 flex-1">
        {/* Forward Amplitude */}
        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              正进动幅值 (Forward Amp)
            </label>
            <span className="text-sm font-bold text-green-600">{params.forwardAmp}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={params.forwardAmp}
            onChange={(e) => handleChange('forwardAmp', Number(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-green-500"
          />
        </div>

        {/* Backward Amplitude */}
        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
              反进动幅值 (Backward Amp)
            </label>
            <span className="text-sm font-bold text-red-600">{params.backwardAmp}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={params.backwardAmp}
            onChange={(e) => handleChange('backwardAmp', Number(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-red-500"
          />
        </div>

        {/* Speed */}
        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
              <Play className="w-3 h-3" />
              演示速度 (Speed)
            </label>
            <span className="text-sm font-bold text-indigo-600">x{params.speed}</span>
          </div>
          <input
            type="range"
            min="0"
            max="3"
            step="0.1"
            value={params.speed}
            onChange={(e) => handleChange('speed', Number(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
        </div>

        {/* Toggles */}
        <div className="flex gap-4 pt-2">
          <button
            onClick={() => handleChange('showVectors', !params.showVectors)}
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              params.showVectors 
                ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' 
                : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
            }`}
          >
            <Eye className="w-4 h-4" />
            {params.showVectors ? '隐藏矢量' : '显示矢量'}
          </button>
        </div>

        {/* Status Card */}
        <div className="mt-4 p-4 bg-slate-50 rounded-lg border border-slate-200">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-4 h-4 text-blue-600" />
            <span className="text-xs font-bold uppercase text-slate-500 tracking-wider">当前状态</span>
          </div>
          <p className="text-md font-semibold text-slate-800">{getOrbitType()}</p>
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;
