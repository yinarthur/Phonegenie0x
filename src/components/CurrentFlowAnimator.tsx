import React, { useState, useEffect, useRef } from 'react';
import { 
  Zap, 
  Play, 
  Pause, 
  RotateCcw, 
  AlertTriangle, 
  Flame, 
  Activity, 
  Sliders, 
  Layers, 
  Volume2, 
  VolumeX, 
  Info, 
  CheckCircle2, 
  HelpCircle,
  Gauge,
  Thermometer,
  ShieldAlert,
  ArrowRight
} from 'lucide-react';

interface RailConfig {
  id: string;
  name: string;
  nameAr: string;
  nominalVoltage: number;
  nominalCurrentA: number;
  color: string;
  glowColor: string;
  descriptionAr: string;
  nodes: {
    id: string;
    label: string;
    type: 'Source' | 'IC' | 'Capacitor' | 'Inductor' | 'Resistor' | 'Diode' | 'Load';
    x: number; // percentage 0-100
    y: number; // percentage 0-100
    diodeValue: number | 'OL' | 0;
    voltage: number;
    descriptionAr: string;
    isGroundPoint?: boolean;
  }[];
}

const RAILS_DATA: RailConfig[] = [
  {
    id: 'vbus-5v',
    name: 'VBUS 5.0V',
    nameAr: 'مسار الشحن الرئيسي VBUS (5V)',
    nominalVoltage: 5.0,
    nominalCurrentA: 2.1,
    color: '#ef4444', // Red
    glowColor: 'rgba(239, 68, 68, 0.6)',
    descriptionAr: 'مسار تغذية منفذ الشحن USB-C. ينتقل الجهد 5V من كونكتور الشحن إلى آيسي الحماية OVP ثم إلى آيسي الشحن الرئيسي Charger IC.',
    nodes: [
      { id: 'n1', label: 'USB Port', type: 'Source', x: 10, y: 50, diodeValue: 520, voltage: 5.0, descriptionAr: 'منفذ الشحن Type-C (مدخل الجهد 5V من الشاحن)' },
      { id: 'n2', label: 'Fuse F100', type: 'Resistor', x: 25, y: 50, diodeValue: 518, voltage: 5.0, descriptionAr: 'فيوز حماية للتيار الزائد على خط VBUS' },
      { id: 'n3', label: 'Filter C101', type: 'Capacitor', x: 40, y: 70, diodeValue: 515, voltage: 5.0, descriptionAr: 'مكثف تنعيم وترشيح على مدخل الفولتية' },
      { id: 'n4', label: 'OVP IC (U101)', type: 'IC', x: 55, y: 50, diodeValue: 510, voltage: 5.0, descriptionAr: 'آيسي الحماية من الجهد العالي (Over-Voltage Protection)' },
      { id: 'n5', label: 'Cap C105', type: 'Capacitor', x: 72, y: 70, diodeValue: 505, voltage: 5.0, descriptionAr: 'مكثف استقرار خرج VBUS بعد آيسي OVP' },
      { id: 'n6', label: 'Charger IC (U200)', type: 'IC', x: 88, y: 50, diodeValue: 480, voltage: 5.0, descriptionAr: 'آيسي الشحن الرئيسي (ينظم الشحن ويولد VPH_PWR)' }
    ]
  },
  {
    id: 'vsys-vph',
    name: 'VPH_PWR / VSYS 3.8V',
    nameAr: 'خط الطاقة الرئيسي المنظّم VPH_PWR (3.8V)',
    nominalVoltage: 3.8,
    nominalCurrentA: 3.5,
    color: '#f97316', // Orange
    glowColor: 'rgba(249, 115, 22, 0.6)',
    descriptionAr: 'العصب الرئيسي للوردة! يتغذى من آيسي الشحن أو البطارية، ويوزع الفولتية إلى آيسي الباور PMIC وآيسيات الشبكة والصوت والإضاءة.',
    nodes: [
      { id: 'm1', label: 'Charger Output', type: 'Source', x: 10, y: 50, diodeValue: 410, voltage: 3.8, descriptionAr: 'مخرج الطاقة VPH من آيسي الشحن' },
      { id: 'm2', label: 'Buck Coil L200', type: 'Inductor', x: 28, y: 50, diodeValue: 408, voltage: 3.8, descriptionAr: 'ملف الشحن الرئيسي المحفز للتيار' },
      { id: 'm3', label: 'Main Cap C205', type: 'Capacitor', x: 45, y: 75, diodeValue: 405, voltage: 3.8, descriptionAr: 'مكثف توازٍ رئيسي (أكثر المكونات تسبباً بالشورت الصريح)' },
      { id: 'm4', label: 'Main PMIC (U300)', type: 'IC', x: 65, y: 50, diodeValue: 390, voltage: 3.8, descriptionAr: 'آيسي الباور الرئيسي (يوزع طاقة Buck & LDO للمكونات)' },
      { id: 'm5', label: 'Audio PA (U400)', type: 'IC', x: 85, y: 25, diodeValue: 400, voltage: 3.8, descriptionAr: 'مكبر صوت الجرس والمكالمات' },
      { id: 'm6', label: 'RF Transceiver', type: 'IC', x: 85, y: 75, diodeValue: 415, voltage: 3.8, descriptionAr: 'آيسي معالج الإشارة والشبكة' }
    ]
  },
  {
    id: 'vbat-4v',
    name: 'VBAT 4.2V',
    nameAr: 'مسار البطارية المباشر VBAT (3.7V - 4.2V)',
    nominalVoltage: 4.2,
    nominalCurrentA: 2.8,
    color: '#eab308', // Yellow
    glowColor: 'rgba(234, 179, 8, 0.6)',
    descriptionAr: 'مسار الجهد القادم من كونكتور البطارية مباشرة إلى آيسي الشحن وفيت الحماية.',
    nodes: [
      { id: 'b1', label: 'Battery Conn', type: 'Source', x: 12, y: 50, diodeValue: 450, voltage: 4.2, descriptionAr: 'كونكتور اتصال البطارية بالبوردة B2B' },
      { id: 'b2', label: 'Filter Cap C301', type: 'Capacitor', x: 32, y: 75, diodeValue: 448, voltage: 4.2, descriptionAr: 'مكثف توازٍ لمنع الضوضاء الكهربائية' },
      { id: 'b3', label: 'Sense Resistor R300', type: 'Resistor', x: 50, y: 50, diodeValue: 445, voltage: 4.2, descriptionAr: 'مقاومة حساسة لقياس تيار الشحن والتفريغ (Current Sensing)' },
      { id: 'b4', label: 'Batt FET (Q301)', type: 'IC', x: 70, y: 50, diodeValue: 440, voltage: 4.2, descriptionAr: 'ترانزستور حماية وفصل البطارية' },
      { id: 'b5', label: 'Charger BATT IN', type: 'IC', x: 88, y: 50, diodeValue: 430, voltage: 4.2, descriptionAr: 'مدخل البطارية في آيسي الشحن' }
    ]
  },
  {
    id: 'buck-cpu',
    name: 'BUCK_VDD_CPU 1.1V',
    nameAr: 'خط تغذية المعالج BUCK CPU (1.1V / 4A)',
    nominalVoltage: 1.1,
    nominalCurrentA: 4.2,
    color: '#10b981', // Emerald
    glowColor: 'rgba(16, 185, 129, 0.6)',
    descriptionAr: 'خط خفض الجهد BUCK ذو التيار العالي والجهد المنخفض المتجه لقلب معالج التطبيقات CPU.',
    nodes: [
      { id: 'c1', label: 'PMIC Buck Out', type: 'Source', x: 12, y: 50, diodeValue: 180, voltage: 1.1, descriptionAr: 'خرج دائرة Buck من آيسي الباور' },
      { id: 'c2', label: 'Buck Inductor L501', type: 'Inductor', x: 35, y: 50, diodeValue: 178, voltage: 1.1, descriptionAr: 'ملف الخفض الضخم المحفز للشحنات' },
      { id: 'c3', label: 'Low ESR Cap C505', type: 'Capacitor', x: 58, y: 75, diodeValue: 175, voltage: 1.1, descriptionAr: 'مكثفات ساليد منخفضة الممانعة للترشيح الفائق' },
      { id: 'c4', label: 'CPU Core (U500)', type: 'Load', x: 85, y: 50, diodeValue: 160, voltage: 1.1, descriptionAr: 'قلب المعالج التطبيقي Application Processor' }
    ]
  },
  {
    id: 'boost-led',
    name: 'BOOST_LED 20V',
    nameAr: 'خط رفع جهد إضاءة الشاشة Boost (20V - 25V)',
    nominalVoltage: 20.0,
    nominalCurrentA: 0.15,
    color: '#a855f7', // Purple
    glowColor: 'rgba(168, 85, 247, 0.6)',
    descriptionAr: 'دائرة الرفع المحثة BOOST لمضاعفة الجهد من 3.8V إلى 20V لتشغيل دايودات LED خلفية الشاشة.',
    nodes: [
      { id: 'l1', label: 'Display IC In', type: 'Source', x: 10, y: 50, diodeValue: 350, voltage: 3.8, descriptionAr: 'مدخل VPH لآيسي الإضاءة' },
      { id: 'l2', label: 'Boost Coil L600', type: 'Inductor', x: 30, y: 50, diodeValue: 348, voltage: 12.0, descriptionAr: 'ملف الرفع لتخزين ونبض الطاقة المغناطيسية' },
      { id: 'l3', label: 'Schottky Diode D600', type: 'Diode', x: 52, y: 50, diodeValue: 220, voltage: 19.8, descriptionAr: 'دايود شوكي يسمح بمرور التيار باتجاه واحد وتراكم الفولتية' },
      { id: 'l4', label: 'High-V Cap C602', type: 'Capacitor', x: 72, y: 75, diodeValue: 340, voltage: 20.0, descriptionAr: 'مكثف جهد عالي يتحمل حتى 35V' },
      { id: 'l5', label: 'Screen Anode PIN', type: 'Load', x: 88, y: 50, diodeValue: 330, voltage: 20.0, descriptionAr: 'بين الموجب لمصباح الشاشة بكونكتور LCD' }
    ]
  }
];

export const CurrentFlowAnimator: React.FC = () => {
  const [selectedRailId, setSelectedRailId] = useState<string>('vbus-5v');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [animSpeed, setAnimSpeed] = useState<number>(1); // 0.5x, 1x, 2x
  const [faultMode, setFaultMode] = useState<'normal' | 'short' | 'leakage' | 'open'>('normal');
  const [selectedNodeId, setSelectedNodeId] = useState<string>('n3'); // Capacitor C101 default
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [thermalTemp, setThermalTemp] = useState<number>(25); // Celsius
  const [activeProbePoint, setActiveProbePoint] = useState<{ x: number; y: number } | null>(null);

  const activeRail = RAILS_DATA.find(r => r.id === selectedRailId) || RAILS_DATA[0];
  const selectedNode = activeRail.nodes.find(n => n.id === selectedNodeId) || activeRail.nodes[0];

  // Audio Context Ref for sound generator
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Play sound tone on status changes or probe click
  const playBeep = (freq = 440, type: OscillatorType = 'sine', duration = 0.15) => {
    if (!soundEnabled) return;
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') ctx.resume();

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      console.warn("Web Audio API error", e);
    }
  };

  // Temperature update effect based on faultMode
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (faultMode === 'short') {
      playBeep(880, 'sawtooth', 0.3);
      interval = setInterval(() => {
        setThermalTemp(prev => Math.min(prev + 4, 98.5));
      }, 300);
    } else if (faultMode === 'leakage') {
      playBeep(520, 'triangle', 0.2);
      interval = setInterval(() => {
        setThermalTemp(prev => Math.min(prev + 1.5, 54.0));
      }, 400);
    } else {
      interval = setInterval(() => {
        setThermalTemp(prev => Math.max(prev - 2, 25.0));
      }, 300);
    }
    return () => clearInterval(interval);
  }, [faultMode]);

  // Compute live readings for current rail state under current fault
  const getMeasuredValues = () => {
    let currentVoltage = activeRail.nominalVoltage;
    let currentAmps = activeRail.nominalCurrentA;
    let diodeVal: number | 'OL' | 0 = selectedNode.diodeValue;
    let statusTextAr = 'المسار عملي وسليم 100%، الشحنات الكهربائية تتنقل بسلاسة.';
    let statusBadgeColor = 'bg-emerald-950 text-emerald-300 border-emerald-700';

    if (faultMode === 'short') {
      currentVoltage = 0.02; // Collapse to near zero
      currentAmps = 5.0; // Max Power Supply Limit CC mode
      diodeVal = 0; // Short to GND
      statusTextAr = 'شورت صريح للخط الأرضي (Short Circuit)! انخفاض كامل للفولتية لسفر وسحب عالي جداً بالتيار (5.0A). الضحية يسخن بشدة!';
      statusBadgeColor = 'bg-red-950 text-red-300 border-red-700 animate-pulse';
    } else if (faultMode === 'leakage') {
      currentVoltage = Number((activeRail.nominalVoltage * 0.75).toFixed(2));
      currentAmps = Number((activeRail.nominalCurrentA * 1.8).toFixed(2));
      diodeVal = Math.round(typeof selectedNode.diodeValue === 'number' ? selectedNode.diodeValue * 0.4 : 120);
      statusTextAr = 'تسريب جزئي (Partial Leakage)! الفولتية متذبذبة وتهبط جزئياً مع سحب زائد بالتيار وارتفاع حراري طفيف.';
      statusBadgeColor = 'bg-amber-950 text-amber-300 border-amber-700';
    } else if (faultMode === 'open') {
      currentVoltage = 0.0;
      currentAmps = 0.0;
      diodeVal = 'OL';
      statusTextAr = 'قطع بالمسار (Open Circuit / Cut Line)! توقف كامل لسريان الإلكترونات ولن تظهر أي فولتية بعد نقطة القطع.';
      statusBadgeColor = 'bg-slate-800 text-slate-300 border-slate-700';
    }

    return { currentVoltage, currentAmps, diodeVal, statusTextAr, statusBadgeColor };
  };

  const currentReadings = getMeasuredValues();

  return (
    <div className="flex-1 flex flex-col bg-slate-950 text-slate-100 p-4 space-y-4 overflow-y-auto" dir="rtl">
      
      {/* Top Banner & Control Controls */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-gradient-to-tr from-cyan-600 to-blue-600 rounded-xl shadow-md text-white">
              <Zap className="w-5 h-5 animate-bounce" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
                <span>مختبر محاكاة وتتبع تدفق التيار والمسارات</span>
                <span className="text-[10px] bg-cyan-950 text-cyan-300 border border-cyan-800 px-2 py-0.5 rounded-full font-mono">
                  Live Animated Flow
                </span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                تتبع حركة الإلكترونات الحية عبر خطوط الطاقة والكونكتورات واكتشف أثر الشورت والتسريب بصرياً
              </p>
            </div>
          </div>
        </div>

        {/* Rail Selector Dropdown */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <select
            value={selectedRailId}
            onChange={(e) => {
              setSelectedRailId(e.target.value);
              playBeep(600, 'sine', 0.1);
            }}
            className="flex-1 md:flex-none bg-slate-950 border border-slate-800 text-cyan-300 text-xs font-bold rounded-xl px-3 py-2 focus:outline-none focus:border-cyan-500 shadow-inner"
          >
            {RAILS_DATA.map(rail => (
              <option key={rail.id} value={rail.id}>
                {rail.nameAr}
              </option>
            ))}
          </select>

          {/* Sound Toggle */}
          <button
            onClick={() => {
              setSoundEnabled(!soundEnabled);
              playBeep(soundEnabled ? 300 : 700, 'sine', 0.15);
            }}
            className={`p-2 rounded-xl border text-xs transition-colors flex items-center gap-1 ${
              soundEnabled ? 'bg-cyan-950 text-cyan-300 border-cyan-700' : 'bg-slate-800 text-slate-400 border-slate-700'
            }`}
            title="تفعيل التنبيهات الصوتية الحركية"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Main Board Interactive Canvas + Right Measurement Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        
        {/* Main Interactive Circuit Trace Board Area (2 Cols on lg) */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between space-y-4 shadow-xl relative overflow-hidden">
          
          {/* Controls Bar above Board */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800/80 z-10">
            
            {/* Play/Pause & Speed */}
            <div className="flex items-center justify-between sm:justify-start gap-2">
              <button
                onClick={() => {
                  setIsPlaying(!isPlaying);
                  playBeep(isPlaying ? 400 : 800, 'sine', 0.1);
                }}
                className={`p-2 px-3 rounded-lg font-bold text-xs flex items-center gap-1.5 transition-all shadow-md ${
                  isPlaying 
                    ? 'bg-amber-600 hover:bg-amber-500 text-slate-950' 
                    : 'bg-emerald-600 hover:bg-emerald-500 text-slate-950'
                }`}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{isPlaying ? 'إيقاف حركي' : 'تشغيل التدفق'}</span>
              </button>

              <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg p-1 text-[11px] gap-1">
                <span className="text-slate-400 px-1 font-mono">السرعة:</span>
                {[0.5, 1, 2].map(spd => (
                  <button
                    key={spd}
                    onClick={() => setAnimSpeed(spd)}
                    className={`px-2 py-0.5 rounded transition-colors ${
                      animSpeed === spd ? 'bg-cyan-600 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {spd}x
                  </button>
                ))}
              </div>
            </div>

            {/* Fault Injector Modes */}
            <div className="grid grid-cols-2 xs:flex xs:items-center gap-1 bg-slate-900 p-1 border border-slate-800 rounded-lg text-xs">
              <span className="text-slate-400 px-1 font-bold text-[11px] col-span-2 xs:col-span-1 text-center xs:text-right">حالة البوردة:</span>
              <button
                onClick={() => setFaultMode('normal')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all ${
                  faultMode === 'normal' ? 'bg-emerald-600 text-slate-950 font-bold shadow-md' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                سليمة 100%
              </button>
              <button
                onClick={() => setFaultMode('short')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all ${
                  faultMode === 'short' ? 'bg-red-600 text-white font-bold shadow-md animate-pulse' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                شورت صريح (GND)
              </button>
              <button
                onClick={() => setFaultMode('leakage')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all ${
                  faultMode === 'leakage' ? 'bg-amber-600 text-slate-950 font-bold shadow-md' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                تسريب (Leakage)
              </button>
              <button
                onClick={() => setFaultMode('open')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all ${
                  faultMode === 'open' ? 'bg-slate-700 text-slate-200 font-bold shadow-md' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                قطع مسار (Open)
              </button>
            </div>

          </div>

          {/* Mobile Scroll Hint Banner */}
          <div className="sm:hidden text-center text-[10px] text-cyan-400 bg-slate-950/80 py-1.5 px-3 rounded-lg border border-slate-800 font-mono flex items-center justify-center gap-1.5">
            <Info className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span>اسحب أفقياً باللمس للتنقل بين كافة مكونات ومحطات المسار</span>
          </div>

          {/* PCB Visual Trace Scrollable Canvas Container */}
          <div className="overflow-x-auto rounded-xl border-2 border-slate-800 shadow-2xl custom-scrollbar">
            <div className="relative min-w-[650px] sm:min-w-full min-h-[380px] bg-slate-950 p-6 flex items-center justify-center overflow-hidden">
            
            {/* Background Grid Pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:20px_20px] opacity-50" />

            {/* Simulated PCB Copper Texture */}
            <div className="absolute inset-0 opacity-15 bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-950 pointer-events-none" />

            {/* Board Title Label */}
            <div className="absolute top-3 right-4 font-mono text-[11px] text-slate-400 bg-slate-900/90 px-3 py-1 rounded-full border border-slate-800 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: activeRail.color }} />
              <span>{activeRail.nameAr}</span>
            </div>

            {/* Thermal Camera Indicator in Short/Leakage Mode */}
            {(faultMode === 'short' || faultMode === 'leakage') && (
              <div className="absolute bottom-3 left-4 bg-slate-900/90 border border-slate-800 px-3 py-1.5 rounded-xl flex items-center gap-2 font-mono text-xs z-20 shadow-lg">
                <Thermometer className={`w-4 h-4 ${thermalTemp > 70 ? 'text-red-500 animate-bounce' : 'text-amber-400'}`} />
                <span className="text-slate-300">كاميرا حرارية:</span>
                <span className={`font-bold ${thermalTemp > 70 ? 'text-red-400' : 'text-amber-400'}`}>
                  {thermalTemp.toFixed(1)}°C
                </span>
              </div>
            )}

            {/* SVG Trace Line and Particle Flow */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
              <defs>
                <filter id="glow-effect" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
                
                {/* Gradient for Trace */}
                <linearGradient id="trace-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor={activeRail.color} stopOpacity="0.8" />
                  <stop offset="100%" stopColor={faultMode === 'short' ? '#ef4444' : activeRail.color} stopOpacity="1" />
                </linearGradient>
              </defs>

              {/* Draw Main Trace Connecting Nodes Sequentially */}
              {activeRail.nodes.map((node, idx, arr) => {
                if (idx === 0) return null;
                const prev = arr[idx - 1];
                
                // If Open Circuit and this is node n3 or later, don't draw line after break
                if (faultMode === 'open' && idx >= 3) {
                  return null;
                }

                return (
                  <g key={`line-${node.id}`}>
                    {/* Base Copper Track */}
                    <line
                      x1={`${prev.x}%`}
                      y1={`${prev.y}%`}
                      x2={`${node.x}%`}
                      y2={`${node.y}%`}
                      stroke={faultMode === 'short' ? '#ef4444' : activeRail.color}
                      strokeWidth="6"
                      strokeLinecap="round"
                      opacity={faultMode === 'open' && idx >= 2 ? '0.3' : '0.85'}
                      filter="url(#glow-effect)"
                    />

                    {/* Animated Electron Flow Particles */}
                    {isPlaying && faultMode !== 'open' && (
                      <line
                        x1={`${prev.x}%`}
                        y1={`${prev.y}%`}
                        x2={`${node.x}%`}
                        y2={`${node.y}%`}
                        stroke="#ffffff"
                        strokeWidth="3"
                        strokeDasharray="8 12"
                        strokeLinecap="round"
                        className="animate-dash"
                        style={{
                          animationDuration: `${(faultMode === 'short' ? 0.3 : 1.2) / animSpeed}s`
                        }}
                      />
                    )}
                  </g>
                );
              })}

              {/* If Short Circuit: Draw Short Connection to Ground GND at Selected Capacitor */}
              {faultMode === 'short' && selectedNode && (
                <g>
                  <line
                    x1={`${selectedNode.x}%`}
                    y1={`${selectedNode.y}%`}
                    x2={`${selectedNode.x}%`}
                    y2="92%"
                    stroke="#ef4444"
                    strokeWidth="5"
                    strokeDasharray="4 4"
                    className="animate-pulse"
                  />
                  <text
                    x={`${selectedNode.x}%`}
                    y="96%"
                    textAnchor="middle"
                    fill="#ef4444"
                    fontSize="11"
                    fontWeight="bold"
                  >
                    GND (Short Diverted)
                  </text>
                </g>
              )}
            </svg>

            {/* Render Component Nodes on Board */}
            {activeRail.nodes.map((node) => {
              const isSelected = node.id === selectedNodeId;
              const isFaultSpot = (faultMode === 'short' || faultMode === 'leakage') && isSelected;

              return (
                <div
                  key={node.id}
                  onClick={() => {
                    setSelectedNodeId(node.id);
                    playBeep(700, 'sine', 0.1);
                  }}
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 z-20 ${
                    isSelected ? 'scale-110' : 'hover:scale-105'
                  }`}
                >
                  <div
                    className={`p-3 rounded-2xl border-2 flex flex-col items-center gap-1 shadow-2xl transition-all ${
                      isFaultSpot && faultMode === 'short'
                        ? 'bg-red-950 border-red-500 text-red-100 ring-4 ring-red-500/50 animate-bounce'
                        : isSelected
                        ? 'bg-slate-900 border-cyan-400 text-cyan-300 ring-2 ring-cyan-400/40'
                        : 'bg-slate-950/90 border-slate-700 text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      {node.type === 'Capacitor' && <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />}
                      {node.type === 'IC' && <span className="w-2.5 h-2.5 bg-cyan-400 rounded-sm" />}
                      {node.type === 'Inductor' && <span className="w-2.5 h-2.5 rounded-full bg-purple-400" />}
                      {node.type === 'Source' && <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />}

                      <span className="font-bold text-xs font-mono">{node.label}</span>
                    </div>

                    <div className="text-[10px] font-mono opacity-80 flex items-center gap-1">
                      <span>{faultMode === 'short' ? '0.00V' : `${node.voltage}V`}</span>
                      <span>•</span>
                      <span>{faultMode === 'short' ? '0 mV' : `${node.diodeValue}mV`}</span>
                    </div>

                    {isFaultSpot && faultMode === 'short' && (
                      <div className="flex items-center gap-1 text-[10px] font-bold text-red-400 mt-0.5 animate-pulse">
                        <Flame className="w-3 h-3 text-red-500" />
                        <span>منطقة السخونة</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            </div>
          </div>

          {/* Explanation Footer Bar */}
          <div className={`p-3 rounded-xl border text-xs flex items-start gap-2.5 ${currentReadings.statusBadgeColor}`}>
            <Info className="w-4 h-4 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">تحليل حالة المسار المباشرة: </span>
              <span>{currentReadings.statusTextAr}</span>
            </div>
          </div>

        </div>

        {/* Right Column: Digital Multimeter & Live Oscilloscope Panel */}
        <div className="space-y-4">
          
          {/* Virtual Oscilloscope & Live Meter Display */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-4">
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Gauge className="w-4 h-4 text-cyan-400" />
                <h3 className="font-bold text-sm text-slate-100">قياسات النقطة المحددة</h3>
              </div>
              <span className="font-mono text-xs bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800 text-cyan-300">
                {selectedNode.label}
              </span>
            </div>

            {/* Oscilloscope Screen Box */}
            <div className="bg-slate-950 rounded-xl border border-slate-800 p-3 space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>OSCILLOSCOPE WAVEFORM</span>
                <span className="text-emerald-400 font-bold">20ms / DIV</span>
              </div>

              {/* Canvas/SVG Oscilloscope Waveform */}
              <div className="relative h-28 bg-slate-950 rounded-lg border border-slate-800/80 overflow-hidden flex items-center justify-center">
                {/* Scope Grid Lines */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:14px_14px] opacity-40" />

                {/* Live Waveform Path */}
                <svg className="absolute inset-0 w-full h-full">
                  <path
                    d={
                      faultMode === 'short'
                        ? "M 0 90 L 300 90" // Flat line at bottom
                        : faultMode === 'leakage'
                        ? "M 0 60 Q 30 75 60 55 T 120 65 T 180 50 T 240 70 T 300 60" // Rippled unstable line
                        : faultMode === 'open'
                        ? "M 0 100 L 300 100"
                        : "M 0 35 L 300 35" // Clean DC Voltage line
                    }
                    fill="none"
                    stroke={
                      faultMode === 'short' ? '#ef4444' : faultMode === 'leakage' ? '#f59e0b' : '#10b981'
                    }
                    strokeWidth="2.5"
                    className="animate-pulse"
                  />
                </svg>

                <div className="absolute bottom-2 right-2 text-[10px] font-mono text-slate-400 bg-slate-900/90 px-2 py-0.5 rounded border border-slate-800">
                  {faultMode === 'short' ? 'DC FLAT 0V' : faultMode === 'leakage' ? 'RIPPLE NOISE' : 'STABLE DC'}
                </div>
              </div>
            </div>

            {/* Readout Numbers Grid */}
            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400">الفولتية الحالية (Voltage)</div>
                <div className={`font-bold text-lg mt-0.5 ${faultMode === 'short' ? 'text-red-400' : 'text-amber-400'}`}>
                  {currentReadings.currentVoltage} V
                </div>
              </div>

              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400">الممانعة (Diode Mode)</div>
                <div className={`font-bold text-lg mt-0.5 ${faultMode === 'short' ? 'text-red-400' : 'text-emerald-400'}`}>
                  {currentReadings.diodeVal} {currentReadings.diodeVal !== 'OL' ? 'mV' : ''}
                </div>
              </div>

              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 col-span-2">
                <div className="text-[10px] text-slate-400">سحب التيار المتوقع (Current Draw)</div>
                <div className="font-bold text-lg text-cyan-300 mt-0.5 flex items-center justify-between">
                  <span>{currentReadings.currentAmps} A</span>
                  <span className="text-[10px] font-normal text-slate-400">
                    {faultMode === 'short' ? 'سحب كامل (CC Limit)' : 'استهلاك تشغيلي عادي'}
                  </span>
                </div>
              </div>
            </div>

            {/* Selected Component Full Tech Explanation */}
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2 text-xs">
              <div className="font-bold text-cyan-300 flex items-center justify-between">
                <span>الوظيفة الفنية للعنصر:</span>
                <span className="text-[10px] text-slate-400">{selectedNode.type}</span>
              </div>
              <p className="text-slate-300 leading-relaxed">
                {selectedNode.descriptionAr}
              </p>
            </div>

          </div>

          {/* Quick Repair Tips Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 text-xs space-y-2">
            <h4 className="font-bold text-slate-200 flex items-center gap-1.5 text-xs">
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              <span>قواعد تشخيص الشورت في هذا المسار:</span>
            </h4>
            <ul className="space-y-1.5 text-slate-300 text-[11px] list-disc list-inside">
              <li>المكثفات المتوازية هي المشتبه به الأول (90% من أعطال الشورت).</li>
              <li>عند وجود شورت، استخدم حقن الجهد بباور سبلاي وضبط الفولتية عند جهد المسار الأصلي.</li>
              <li>استخدم الكاميرا الحرارية أو الروزن (Rosin) لتحديد المكون الذي يتوهج حرارياً بسرعة.</li>
            </ul>
          </div>

        </div>

      </div>

    </div>
  );
};
