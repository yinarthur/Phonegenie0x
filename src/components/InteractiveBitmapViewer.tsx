import React, { useState } from 'react';
import { 
  Layers, 
  Eye, 
  Zap, 
  Search, 
  CheckCircle2, 
  AlertTriangle, 
  Info, 
  Sparkles, 
  Crosshair, 
  Maximize2,
  RefreshCw,
  Activity
} from 'lucide-react';
import { pcbComponents, pcbNets } from '../data/pcbBoardData';
import { PCBComponent, PCBNet } from '../types';

interface InteractiveBitmapViewerProps {
  onSelectComponentForMultimeter?: (comp: PCBComponent) => void;
}

export const InteractiveBitmapViewer: React.FC<InteractiveBitmapViewerProps> = ({
  onSelectComponentForMultimeter
}) => {
  const [activeSide, setActiveSide] = useState<'front' | 'back'>('front');
  const [selectedComponentId, setSelectedComponentId] = useState<string>('comp-c101');
  const [activeNetId, setActiveNetId] = useState<string>('net-vbus');
  const [overlayMode, setOverlayMode] = useState<'net-colors' | 'diode-values' | 'voltages'>('net-colors');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const selectedComponent = pcbComponents.find(c => c.id === selectedComponentId) || pcbComponents[0];
  const activeNet = pcbNets.find(n => n.name === selectedComponent?.netName) || pcbNets[0];

  const filteredComponents = pcbComponents.filter(c => {
    const sideMatch = c.side === activeSide;
    const typeMatch = typeFilter === 'all' || c.type.toLowerCase() === typeFilter.toLowerCase();
    const searchMatch = !searchTerm || 
      c.label.toLowerCase().includes(searchTerm.toLowerCase()) || 
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.netName.toLowerCase().includes(searchTerm.toLowerCase());
    return sideMatch && typeMatch && searchMatch;
  });

  const handleComponentClick = (comp: PCBComponent) => {
    setSelectedComponentId(comp.id);
    const net = pcbNets.find(n => n.name === comp.netName);
    if (net) {
      setActiveNetId(net.id);
    }
  };

  const getNetColor = (netName: string) => {
    const net = pcbNets.find(n => n.name === netName);
    return net ? net.color : '#94a3b8';
  };

  return (
    <div className="flex-1 flex flex-col lg:flex-row bg-slate-950 text-slate-100 h-full overflow-hidden" dir="rtl">
      
      {/* Left / Main Interactive Canvas Area */}
      <div className="flex-1 flex flex-col p-4 border-l border-slate-800 space-y-4 overflow-y-auto">
        
        {/* Top Controls Bar */}
        <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 flex flex-wrap items-center justify-between gap-3">
          
          {/* Side Toggle */}
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
            <button
              onClick={() => setActiveSide('front')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                activeSide === 'front'
                  ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              الجهة الأمامية (Front Side AP)
            </button>
            <button
              onClick={() => setActiveSide('back')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                activeSide === 'back'
                  ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              الجهة الخلفية (Back Side RF)
            </button>
          </div>

          {/* Overlay Display Mode */}
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs">
            <span className="text-slate-400 px-2 font-mono text-[11px]">نمط العرض:</span>
            <button
              onClick={() => setOverlayMode('net-colors')}
              className={`px-2.5 py-1 rounded transition-colors ${
                overlayMode === 'net-colors' ? 'bg-slate-800 text-cyan-300 font-bold' : 'text-slate-400'
              }`}
            >
              ألوان Borneo
            </button>
            <button
              onClick={() => setOverlayMode('diode-values')}
              className={`px-2.5 py-1 rounded transition-colors ${
                overlayMode === 'diode-values' ? 'bg-slate-800 text-emerald-300 font-bold' : 'text-slate-400'
              }`}
            >
              قيم الممانعة (mV)
            </button>
            <button
              onClick={() => setOverlayMode('voltages')}
              className={`px-2.5 py-1 rounded transition-colors ${
                overlayMode === 'voltages' ? 'bg-slate-800 text-amber-300 font-bold' : 'text-slate-400'
              }`}
            >
              الفولتيات (V)
            </button>
          </div>

          {/* Filter Type */}
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="bg-slate-950 border border-slate-800 text-slate-300 text-xs rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-cyan-500"
          >
            <option value="all">كل المكونات</option>
            <option value="ic">الآيسيات (ICs)</option>
            <option value="capacitor">المكثفات (Capacitors)</option>
            <option value="inductor">الملفات (Inductors)</option>
            <option value="resistor">المقاومات (Resistors)</option>
            <option value="connector">الكونكتورات (Connectors)</option>
          </select>
        </div>

        {/* Mobile Scroll Hint Banner */}
        <div className="sm:hidden text-center text-[10px] text-cyan-400 bg-slate-950/80 py-1.5 px-3 rounded-lg border border-slate-800 font-mono flex items-center justify-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          <span>اسحب أفقياً باللمس لرؤية كامل البوردة والمكونات</span>
        </div>

        {/* Interactive PCB Canvas Simulator */}
        <div className="overflow-x-auto rounded-2xl border border-slate-800 shadow-inner custom-scrollbar bg-slate-900/90">
          <div className="relative min-w-[580px] sm:min-w-full min-h-[380px] p-4 sm:p-6 flex items-center justify-center overflow-hidden">
          
          {/* Background Grid Pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />

          {/* PCB Outline Board Graphic */}
          <div className="relative w-full max-w-xl aspect-[4/3] bg-emerald-950/70 border-4 border-emerald-700/60 rounded-3xl p-6 shadow-2xl flex flex-col justify-between overflow-hidden">
            
            {/* PCB Texture / Copper Traces Background */}
            <div className="absolute inset-0 opacity-20 bg-gradient-to-br from-emerald-900 via-emerald-950 to-teal-950 pointer-events-none" />

            {/* Side Label Tag */}
            <div className="absolute top-3 right-4 bg-emerald-900/80 text-emerald-300 border border-emerald-700/50 text-[10px] font-mono px-2.5 py-0.5 rounded-full z-10">
              {activeSide === 'front' ? 'SM-A515F MAIN BOARD (FRONT AP)' : 'SM-A515F MAIN BOARD (BACK RF/POWER)'}
            </div>

            {/* Active Trace Connections Render */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
              {pcbComponents
                .filter(c => c.side === activeSide && c.netName === selectedComponent?.netName)
                .map((comp, idx, arr) => {
                  if (idx === 0) return null;
                  const prev = arr[idx - 1];
                  const netColor = getNetColor(comp.netName);
                  return (
                    <g key={comp.id}>
                      {/* Outer Glow Line */}
                      <line
                        x1={`${prev.x}%`}
                        y1={`${prev.y}%`}
                        x2={`${comp.x}%`}
                        y2={`${comp.y}%`}
                        stroke={netColor}
                        strokeWidth="5"
                        strokeLinecap="round"
                        opacity="0.8"
                      />
                      {/* Animated Current Flow Dashes */}
                      <line
                        x1={`${prev.x}%`}
                        y1={`${prev.y}%`}
                        x2={`${comp.x}%`}
                        y2={`${comp.y}%`}
                        stroke="#ffffff"
                        strokeWidth="2.5"
                        strokeDasharray="6 8"
                        strokeLinecap="round"
                        className="animate-dash"
                      />
                    </g>
                  );
                })}
            </svg>

            {/* Render Components on PCB */}
            {filteredComponents.map((comp) => {
              const isSelected = comp.id === selectedComponentId;
              const isSameNet = comp.netName === selectedComponent?.netName;
              const netColor = getNetColor(comp.netName);

              return (
                <div
                  key={comp.id}
                  onClick={() => handleComponentClick(comp)}
                  style={{ left: `${comp.x}%`, top: `${comp.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-200 z-10 ${
                    isSelected ? 'scale-125 z-20' : 'hover:scale-110'
                  }`}
                >
                  <div
                    style={{
                      borderColor: isSelected ? '#38bdf8' : isSameNet ? netColor : 'rgba(148, 163, 184, 0.4)',
                      backgroundColor: isSelected ? 'rgba(14, 165, 233, 0.3)' : isSameNet ? `${netColor}33` : 'rgba(15, 23, 42, 0.8)'
                    }}
                    className={`px-2 py-1 rounded-md border-2 text-[10px] font-mono font-bold flex items-center gap-1 shadow-md ${
                      isSelected ? 'ring-2 ring-cyan-400 ring-offset-2 ring-offset-slate-950' : ''
                    }`}
                  >
                    <span className="text-white drop-shadow-sm">{comp.label}</span>

                    {/* Overlay Label value */}
                    {overlayMode === 'diode-values' && (
                      <span className="text-[9px] px-1 bg-slate-950/80 rounded text-emerald-400 font-bold">
                        {comp.diodeValue}mV
                      </span>
                    )}
                    {overlayMode === 'voltages' && (
                      <span className="text-[9px] px-1 bg-slate-950/80 rounded text-amber-400 font-bold">
                        {comp.voltage}V
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
            </div>
          </div>
        </div>

        {/* Legend / Color Codes Bar */}
        <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-slate-400 font-bold">دليل الألوان الشائع في Borneo Schematics:</span>
          <div className="flex flex-wrap items-center gap-3 text-[11px]">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500" />
              <span>VBUS 5V</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-orange-500" />
              <span>VPH_PWR / VSYS</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-emerald-500" />
              <span>Buck VDD CPU</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-cyan-500" />
              <span>I2C SCL/SDA</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-purple-500" />
              <span>Boost LED 25V</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-slate-500" />
              <span>GND الأرضي</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right / Component Details Inspector Sidebar */}
      <div className="w-full lg:w-80 bg-slate-900 p-4 border-t lg:border-t-0 lg:border-r border-slate-800 flex flex-col gap-4 overflow-y-auto">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Crosshair className="w-4 h-4 text-cyan-400" />
            <h3 className="font-bold text-sm text-slate-100">تفاصيل العنصر المحدد</h3>
          </div>
          <span className="px-2 py-0.5 bg-cyan-950 text-cyan-300 border border-cyan-800 text-[10px] font-mono rounded-full">
            {selectedComponent.label}
          </span>
        </div>

        {/* Selected Component Card */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
          <div>
            <div className="text-xs text-slate-400 font-mono">{selectedComponent.type}</div>
            <div className="text-base font-bold text-cyan-300 mt-0.5">{selectedComponent.name}</div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs font-mono pt-2 border-t border-slate-800/80">
            <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
              <div className="text-[10px] text-slate-400">قراءة الممانعة</div>
              <div className="font-bold text-emerald-400 text-sm">{selectedComponent.diodeValue} mV</div>
            </div>
            <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
              <div className="text-[10px] text-slate-400">الفولتية التشغيلية</div>
              <div className="font-bold text-amber-400 text-sm">{selectedComponent.voltage} V</div>
            </div>
          </div>

          <div className="space-y-1 text-xs">
            <div className="text-slate-400 font-semibold">اسم المسار (Net Name):</div>
            <div className="font-mono text-cyan-300 font-bold bg-slate-900 p-2 rounded border border-slate-800">
              {selectedComponent.netName}
            </div>
          </div>

          <div className="space-y-1 text-xs">
            <div className="text-slate-400 font-semibold">الوظيفة والتأثير الهندسي:</div>
            <p className="text-slate-300 leading-relaxed bg-slate-900/60 p-2.5 rounded border border-slate-800/60">
              {selectedComponent.descriptionAr}
            </p>
          </div>

          {onSelectComponentForMultimeter && (
            <button
              onClick={() => onSelectComponentForMultimeter(selectedComponent)}
              className="w-full mt-2 py-2 px-3 bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow-md shadow-emerald-600/20"
            >
              <Activity className="w-4 h-4" />
              <span>فحص هذا العنصر بالمجهزة (Multimeter)</span>
            </button>
          )}
        </div>

        {/* Connected Components in Same Net */}
        <div className="space-y-2">
          <div className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-cyan-400" />
            <span>العناصر المتصلة بنفس المسار ({activeNet?.name}):</span>
          </div>
          <div className="space-y-1.5">
            {pcbComponents
              .filter(c => c.netName === selectedComponent.netName)
              .map(c => (
                <button
                  key={c.id}
                  onClick={() => handleComponentClick(c)}
                  className={`w-full flex items-center justify-between p-2 rounded-lg text-xs font-mono transition-colors text-right ${
                    c.id === selectedComponent.id
                      ? 'bg-cyan-950 text-cyan-300 border border-cyan-700 font-bold'
                      : 'bg-slate-950 hover:bg-slate-850 text-slate-300 border border-slate-800'
                  }`}
                >
                  <span>{c.label} ({c.type})</span>
                  <span className="text-[10px] text-slate-400">{c.side === 'front' ? 'Front' : 'Back'}</span>
                </button>
              ))}
          </div>
        </div>

      </div>
    </div>
  );
};
