import React, { useState } from 'react';
import { 
  Gauge, 
  Volume2, 
  Zap, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  Info, 
  RotateCcw,
  Sparkles,
  HelpCircle
} from 'lucide-react';
import { pcbComponents } from '../data/pcbBoardData';
import { PCBComponent } from '../types';

interface MultimeterSimulatorProps {
  initialComponent?: PCBComponent;
}

export const MultimeterSimulator: React.FC<MultimeterSimulatorProps> = ({
  initialComponent
}) => {
  const [multimeterMode, setMultimeterMode] = useState<'diode' | 'dc-voltage' | 'continuity' | 'resistance'>('diode');
  const [selectedComponent, setSelectedComponent] = useState<PCBComponent>(initialComponent || pcbComponents[0]);
  const [redProbePoint, setRedProbePoint] = useState<string>('GND');
  const [blackProbePoint, setBlackProbePoint] = useState<string>(initialComponent?.label || pcbComponents[0].label);
  const [isBeeping, setIsBeeping] = useState<boolean>(false);

  // Re-calculate live multimeter measurement based on mode and probes
  const calculateReading = () => {
    const comp = pcbComponents.find(c => c.label === blackProbePoint) || selectedComponent;

    // Probe logic: Standard Diode Reverse Bias = Red Probe on GND, Black Probe on Target Point
    if (multimeterMode === 'diode') {
      if (comp.isGnd || comp.diodeValue === 0) {
        return { value: '0.000', unit: 'V', state: 'short', statusAr: 'شورت صريح للأرضي (Short to GND)' };
      }
      if (comp.diodeValue === 'OL') {
        return { value: 'O.L', unit: 'mV', state: 'open', statusAr: 'قطع في المسار (Open Circuit)' };
      }
      if (typeof comp.diodeValue === 'number') {
        if (comp.diodeValue < 150) {
          return { value: comp.diodeValue.toFixed(0), unit: 'mV', state: 'leakage', statusAr: 'تسريب / شورت جزئي (Leakage)' };
        }
        if (comp.diodeValue >= 300 && comp.diodeValue <= 750) {
          return { value: comp.diodeValue.toFixed(0), unit: 'mV', state: 'normal', statusAr: 'ممانعة سليمة وموصلة بالآيسي (Normal)' };
        }
        return { value: comp.diodeValue.toFixed(0), unit: 'mV', state: 'high', statusAr: 'قراءة مرتفعة (خنق بالمسار)' };
      }
    }

    if (multimeterMode === 'dc-voltage') {
      return { value: comp.voltage.toFixed(2), unit: 'V DC', state: 'voltage', statusAr: `فولتية تشغيلية متولدة: ${comp.voltage}V` };
    }

    if (multimeterMode === 'continuity') {
      if (comp.isGnd || comp.diodeValue === 0) {
        return { value: '000.0', unit: 'Ω', state: 'beep', statusAr: 'جرس مستمر! اتصال صريح بالأرضي' };
      }
      return { value: 'O.L', unit: 'Ω', state: 'open', statusAr: 'لا يوجد جرس (المقاومة أكبر من 100Ω)' };
    }

    if (multimeterMode === 'resistance') {
      if (comp.isGnd) return { value: '0.1', unit: 'Ω', state: 'short', statusAr: 'مقاومة شبه معدومة للأرضي' };
      return { value: '4.7k', unit: 'Ω', state: 'normal', statusAr: 'مقاومة المسار الطبيعية' };
    }

    return { value: 'O.L', unit: '', state: 'open', statusAr: 'غير محدد' };
  };

  const reading = calculateReading();

  return (
    <div className="flex-1 flex flex-col lg:flex-row bg-slate-950 text-slate-100 h-full p-4 gap-6 overflow-y-auto" dir="rtl">
      
      {/* Left Column: Virtual Digital Multimeter Device */}
      <div className="w-full lg:w-96 bg-slate-900 p-6 rounded-3xl border-2 border-slate-800 shadow-2xl flex flex-col items-center justify-between gap-6">
        
        {/* Brand Header */}
        <div className="w-full flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Gauge className="w-5 h-5 text-emerald-400" />
            <span className="font-mono font-bold text-sm text-slate-200">MASTER MULTIMETER PRO-X</span>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 bg-emerald-950 text-emerald-400 border border-emerald-800 rounded-full">
            AUTORANGE
          </span>
        </div>

        {/* Digital LCD Screen */}
        <div className="w-full bg-[#141e16] border-4 border-slate-950 rounded-2xl p-4 shadow-inner relative flex flex-col justify-between min-h-[140px]">
          {/* Beep Audio Indicator */}
          {reading.state === 'beep' && (
            <div className="absolute top-3 left-3 text-emerald-400 animate-pulse flex items-center gap-1 text-xs font-mono">
              <Volume2 className="w-4 h-4" />
              <span>BEEP!</span>
            </div>
          )}

          <div className="text-[10px] font-mono text-emerald-600 tracking-widest uppercase flex items-center justify-between">
            <span>MODE: {multimeterMode.toUpperCase()}</span>
            <span>HOLD / REL</span>
          </div>

          {/* Big LCD Digits */}
          <div className="text-center my-2">
            <div className="font-mono font-extrabold text-4xl sm:text-5xl text-emerald-400 tracking-wider drop-shadow-[0_0_12px_rgba(52,211,153,0.3)]">
              {reading.value}
            </div>
            <div className="text-xs font-mono text-emerald-500 font-bold mt-1">
              {reading.unit}
            </div>
          </div>

          <div className="text-[11px] font-mono text-emerald-600/90 text-right truncate">
            {reading.statusAr}
          </div>
        </div>

        {/* Mode Selector Dial Buttons */}
        <div className="w-full space-y-2">
          <label className="text-xs font-bold text-slate-400 block text-right">
            اختر وضعية القياس (Measurement Mode):
          </label>
          <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
            <button
              onClick={() => setMultimeterMode('diode')}
              className={`p-2.5 rounded-xl border text-center transition-all ${
                multimeterMode === 'diode'
                  ? 'bg-emerald-950 text-emerald-300 border-emerald-500 shadow-md shadow-emerald-950'
                  : 'bg-slate-950 hover:bg-slate-800 text-slate-300 border-slate-800'
              }`}
            >
              الممانعة (Diode Mode)
            </button>
            <button
              onClick={() => setMultimeterMode('dc-voltage')}
              className={`p-2.5 rounded-xl border text-center transition-all ${
                multimeterMode === 'dc-voltage'
                  ? 'bg-amber-950 text-amber-300 border-amber-500 shadow-md shadow-amber-950'
                  : 'bg-slate-950 hover:bg-slate-800 text-slate-300 border-slate-800'
              }`}
            >
              الفولتية (DC Voltmeter)
            </button>
            <button
              onClick={() => setMultimeterMode('continuity')}
              className={`p-2.5 rounded-xl border text-center transition-all ${
                multimeterMode === 'continuity'
                  ? 'bg-cyan-950 text-cyan-300 border-cyan-500 shadow-md shadow-cyan-950'
                  : 'bg-slate-950 hover:bg-slate-800 text-slate-300 border-slate-800'
              }`}
            >
              الجرس والاتصالية
            </button>
            <button
              onClick={() => setMultimeterMode('resistance')}
              className={`p-2.5 rounded-xl border text-center transition-all ${
                multimeterMode === 'resistance'
                  ? 'bg-purple-950 text-purple-300 border-purple-500 shadow-md shadow-purple-950'
                  : 'bg-slate-950 hover:bg-slate-800 text-slate-300 border-slate-800'
              }`}
            >
              المقاومة (Resistance Ω)
            </button>
          </div>
        </div>

        {/* Probes Status Visualizer */}
        <div className="w-full bg-slate-950 p-3 rounded-2xl border border-slate-800 space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-red-400 font-bold flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
              المجس الأحمر (+):
            </span>
            <span className="font-mono text-slate-200">{redProbePoint}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400 font-bold flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-200" />
              المجس الأسود (-):
            </span>
            <span className="font-mono text-cyan-300 font-bold">{blackProbePoint}</span>
          </div>
        </div>

      </div>

      {/* Right Column: Interactive Test Board & Diagnostic Analysis */}
      <div className="flex-1 flex flex-col gap-6">
        
        {/* PCB Interactive Component Selector */}
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h3 className="font-bold text-sm text-slate-100">اختر نقطة الفحص على البوردة (Test Point)</h3>
              <p className="text-xs text-slate-400 mt-0.5">انقر على أي مكون ليقوم المجس الأسود بلمسه مباشرة</p>
            </div>
            <span className="text-xs font-mono text-cyan-400 bg-cyan-950 px-2.5 py-1 rounded-full border border-cyan-800">
              SM-A515F PCB
            </span>
          </div>

          {/* Grid of Test Point Components */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
            {pcbComponents.map((comp) => {
              const isSelected = comp.label === blackProbePoint;
              return (
                <button
                  key={comp.id}
                  onClick={() => {
                    setSelectedComponent(comp);
                    setBlackProbePoint(comp.label);
                  }}
                  className={`p-3 rounded-xl text-right border transition-all flex flex-col justify-between gap-1 ${
                    isSelected
                      ? 'bg-cyan-950 border-cyan-500 text-cyan-200 ring-1 ring-cyan-500'
                      : 'bg-slate-950 hover:bg-slate-850 border-slate-800 text-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="font-mono font-bold text-xs">{comp.label}</span>
                    <span className="text-[10px] text-slate-400">{comp.type}</span>
                  </div>
                  <div className="text-[11px] truncate text-slate-300">{comp.name}</div>
                  <div className="text-[10px] font-mono text-cyan-400 mt-1">{comp.netName}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Measurement Technical Explanation Box */}
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-3">
          <h3 className="font-bold text-sm text-slate-100 flex items-center gap-2">
            <Info className="w-4 h-4 text-cyan-400" />
            <span>التحليل العلمي والتفسير التقني للقراءة:</span>
          </h3>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 space-y-2 text-xs text-slate-300 leading-relaxed">
            <div className="font-bold text-cyan-300 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>تقييم حالة المسار: {reading.statusAr}</span>
            </div>

            {multimeterMode === 'diode' && (
              <p>
                في وضع الانحياز العكسي (Diode Mode)، يرسل الملتيميتر تياراً ضئيلاً جداً عبر المجس الأسود إلى النقطة المراد قياسها ({blackProbePoint}) وتمر الفولتية داخل شريحة الآيسي المتصلة بالمسار لتصل للأرضي ({redProbePoint}). القراءة ({reading.value} mV) تعبر عن هبوط الجهد الداخلي للشريحة.
              </p>
            )}

            {multimeterMode === 'dc-voltage' && (
              <p>
                تم قياس الجهد التشغيلي المباشر على المسار عند توصيل الشاحن أو مصدر الطاقة. القراءة الحالية ({reading.value} V) تشير إلى التغذية الفعلية الواصلة للعنصر.
              </p>
            )}

            <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px]">
              <span className="text-slate-400">الحد الطبيعي المقبول للمسار:</span>
              <span className="font-mono text-emerald-400 font-bold">300 mV — 700 mV</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
