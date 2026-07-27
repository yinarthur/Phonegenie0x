import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  SkipForward, 
  SkipBack, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  CheckCircle2, 
  Sparkles, 
  Film, 
  Tv, 
  Zap, 
  ArrowLeft, 
  Layers, 
  Wrench, 
  Clock, 
  HelpCircle,
  FileText,
  Activity,
  Flame,
  Gauge
} from 'lucide-react';

interface VisualStep {
  stepNumber: number;
  titleAr: string;
  durationSec: number;
  descriptionAr: string;
  activeComponentLabel: string;
  expectedVoltageV: number;
  expectedDiodeValue: number | 'OL' | 0;
  railColor: string;
  boardHighlightCoordinates: { x: number; y: number };
  repairTipAr: string;
}

interface VisualLesson {
  id: string;
  titleAr: string;
  categoryAr: string;
  durationAr: string;
  thumbnailColor: string;
  summaryAr: string;
  steps: VisualStep[];
}

const VISUAL_LESSONS: VisualLesson[] = [
  {
    id: 'lesson-charging-path',
    titleAr: 'رحلة التيار الكاملة من منفذ الشاحن إلى البطارية (VBUS Path)',
    categoryAr: 'دائرة الشحن والتغذية',
    durationAr: '3 دقائق تعليمية',
    thumbnailColor: 'from-red-600 to-orange-600',
    summaryAr: 'شرح تفاعلي خطوة بخطوة يوضح كيف ينتقل جهد 5.0V عبر فيوز الحماية وآيسي OVP وصولاً لآيسي الشحن وتنظيم طاقة البطارية VPH.',
    steps: [
      {
        stepNumber: 1,
        titleAr: 'توصيل الشاحن ودخول جهد 5V عند كونكتور USB',
        durationSec: 5,
        descriptionAr: 'عند توصيل كابل الشاحن، يدخل جهد 5.0V DC عبر بينات VBUS في كونكتور الشحن السفلي متجهاً نحو البوردة الرئيسية.',
        activeComponentLabel: 'CON100 (USB-C)',
        expectedVoltageV: 5.0,
        expectedDiodeValue: 520,
        railColor: '#ef4444',
        boardHighlightCoordinates: { x: 15, y: 50 },
        repairTipAr: 'افحص سلامة أرجلي الكونكتور نظرياً وبالمجهر للتحقق من عدم وجود كسر أو أكسدة.'
      },
      {
        stepNumber: 2,
        titleAr: 'المرور عبر فيوز الحماية F100 ومكثف الترشيح C101',
        durationSec: 5,
        descriptionAr: 'يمر الجهد عبر الفيوز F100 لحماية البوردة من التيارات المرتفعة المفاجئة، ثم يصفى الجهد بواسطة المكثف C101.',
        activeComponentLabel: 'F100 & C101',
        expectedVoltageV: 5.0,
        expectedDiodeValue: 518,
        railColor: '#ef4444',
        boardHighlightCoordinates: { x: 32, y: 50 },
        repairTipAr: 'إذا وجد الفيوز مقطوعاً (OL على طرفيه)، فهذا يعني حدوث شورت حاد تم امتصاصه بنجاح.'
      },
      {
        stepNumber: 3,
        titleAr: 'فحص ودخول آيسي الحماية OVP (Over-Voltage Protection)',
        durationSec: 6,
        descriptionAr: 'يدخل الجهد لآيسي OVP الذي يفحص القيمة، إذا كان الجهد بين 4.5V و 5.5V يغلق الترانزستور الداخلي ويمرر الجهد لمخرجه.',
        activeComponentLabel: 'U101 (OVP IC)',
        expectedVoltageV: 5.0,
        expectedDiodeValue: 510,
        railColor: '#ef4444',
        boardHighlightCoordinates: { x: 52, y: 50 },
        repairTipAr: 'يمكن عمل جومبر (حشرة bridge) مؤقت بين مدخل ومخرج OVP للتأكد مما إذا كان سبب قطع الشحن.'
      },
      {
        stepNumber: 4,
        titleAr: 'وصول VBUS إلى آيسي الشحن الرئيسي Charger IC',
        durationSec: 6,
        descriptionAr: 'يصل الجهد 5V النقي إلى مدخل VBUS بالآيسي، فيبدأ الآيسي بتوليد خط VPH_PWR والتواصل مع معالج الهاتف عبر خطوط I2C.',
        activeComponentLabel: 'U200 (Charger IC)',
        expectedVoltageV: 5.0,
        expectedDiodeValue: 480,
        railColor: '#ef4444',
        boardHighlightCoordinates: { x: 72, y: 50 },
        repairTipAr: 'تحقق من وجود إشارة التفعيل EN وفولتية REGN الداخلية (5V) قبل استبدال الآيسي.'
      },
      {
        stepNumber: 5,
        titleAr: 'توليد جهد الشحن VBAT وإمداد البطارية بطاقة الشحن',
        durationSec: 6,
        descriptionAr: 'يقوم آيسي الشحن بتحويل الطاقة وتنظيم الجهد بين 3.8V و 4.35V لتغذية البطارية عبر ملف الشحن L200.',
        activeComponentLabel: 'VBAT Out -> BATT CON',
        expectedVoltageV: 4.2,
        expectedDiodeValue: 450,
        railColor: '#eab308',
        boardHighlightCoordinates: { x: 88, y: 50 },
        repairTipAr: 'عند قراءة 0.0V على كونكتور البطارية رغم توصيل الشاحن، افحص مقاومة الحساسية R300.'
      }
    ]
  },
  {
    id: 'lesson-boot-sequence',
    titleAr: 'تسلسل خطوات الإقلاع وتدفق الفولتية عند الضغط على زر الباور',
    categoryAr: 'دائرة الباور والإقلاع',
    durationAr: '4 دقائق تعليمية',
    thumbnailColor: 'from-blue-600 to-cyan-600',
    summaryAr: 'تتبع حركة الإشارة عند الضغط على زر التشغيل PWR_ON، توليد جهد VPH_PWR، وإخراج ملفات Buck لتغذية المعالج والذاكرة.',
    steps: [
      {
        stepNumber: 1,
        titleAr: 'توفير جهد الاستعداد VPH_PWR لآيسي الباور PMIC',
        durationSec: 5,
        descriptionAr: 'تكون فولتية البطارية VPH (3.8V) موجودة ومستقرة وموزعة على آيسي الباور PMIC بمجرد تركيب البطارية.',
        activeComponentLabel: 'U300 (PMIC VPH IN)',
        expectedVoltageV: 3.8,
        expectedDiodeValue: 400,
        railColor: '#f97316',
        boardHighlightCoordinates: { x: 20, y: 50 },
        repairTipAr: 'إذا كان سحب الباور سبلاي 0.00A تماماً عند توصيله، فاحص مسار VPH قبل آيسي الباور.'
      },
      {
        stepNumber: 2,
        titleAr: 'الضغط على زر الباور وسحب خط PWR_ON إلى الأرضي',
        durationSec: 5,
        descriptionAr: 'عند الضغط على مفتاح التشغيل، ينخفض جهد PWRKEY من 1.8V إلى 0.0V متصلاً بالأرضي لإرسال أمر البدء لآيسي الباور.',
        activeComponentLabel: 'J700 (Power Key Pad)',
        expectedVoltageV: 1.8,
        expectedDiodeValue: 620,
        railColor: '#38bdf8',
        boardHighlightCoordinates: { x: 40, y: 30 },
        repairTipAr: 'تأكد من وجود 1.8V على رجل زر الباور قبل الضغط عليه.'
      },
      {
        stepNumber: 3,
        titleAr: 'خروج فولتيات الخفض BUCK لتغذية المعالج والذاكرة',
        durationSec: 6,
        descriptionAr: 'يبدأ PMIC بضخ الجهود العالية التيار عبر ملفات Buck: BUCK_VDD_CPU (1.1V), BUCK_CORE (0.9V), BUCK_RAM (1.2V).',
        activeComponentLabel: 'L501 / L502 / L503 (Buck Coils)',
        expectedVoltageV: 1.1,
        expectedDiodeValue: 180,
        railColor: '#10b981',
        boardHighlightCoordinates: { x: 62, y: 50 },
        repairTipAr: 'انخفاض الممانعة على ملفات Buck أمر طبيعي جداً (بين 80mV و 200mV) بسبب كبر المعالج.'
      },
      {
        stepNumber: 4,
        titleAr: 'صدور إشارة الضبط PS_HOLD واستقرار النظام الكامل',
        durationSec: 6,
        descriptionAr: 'بعد تحميل السوفتوير من الذاكرة UFS/eMMC، يرسل المعالج إشارة PS_HOLD (1.8V) لآيسي الباور ليعلن استقرار الإقلاع.',
        activeComponentLabel: 'U500 (CPU) -> U300 (PMIC)',
        expectedVoltageV: 1.8,
        expectedDiodeValue: 550,
        railColor: '#a855f7',
        boardHighlightCoordinates: { x: 85, y: 50 },
        repairTipAr: 'إذا هبط سحب الباور سبلاي للصفر فور إفلات زر الباور، فالمشكلة في فقدان إشارة PS_HOLD أو ملفات السوفتوير.'
      }
    ]
  },
  {
    id: 'lesson-short-detection',
    titleAr: 'سر كشف وتتبع الشورت الصريح والتسريب بالكاميرا الحرارية والحقن',
    categoryAr: 'التشخيص والدعم الفني',
    durationAr: '3.5 دقائق تعليمية',
    thumbnailColor: 'from-purple-600 to-pink-600',
    summaryAr: 'شرح علمي يوضح كيف يتحول التيار إلى حرارة عند المكون التالف، وكيف نضبط الباور سبلاي لحقن الفولتية بأمان.',
    steps: [
      {
        stepNumber: 1,
        titleAr: 'قياس الممانعة بالملتيميتر واكتشاف قراءة 000mV (Short)',
        durationSec: 5,
        descriptionAr: 'عند وضع المجس الأحمر على الأرضي والمود الأسود على المسار، تظهر القراءة 0.000V ورنين مستمر يدل على اتصال صريح بالأرضي.',
        activeComponentLabel: 'Multimeter Diode Test',
        expectedVoltageV: 0.0,
        expectedDiodeValue: 0,
        railColor: '#ef4444',
        boardHighlightCoordinates: { x: 25, y: 50 },
        repairTipAr: 'لا تحقن فولتية أعلى من الفولتية التشغيلية للمسار تجنباً لتدمير المعالج!'
      },
      {
        stepNumber: 2,
        titleAr: 'ضبط الباور سبلاي على فولتية المسار وتفعيل حد التيار CC',
        durationSec: 5,
        descriptionAr: 'نظبط الباور سبلاي على 3.8V لمسار VPH أو 1.0V لمسار CPU مع رفع التيار إلى 3A لضمان توليد حرارة كافية.',
        activeComponentLabel: 'DC Power Supply Injection',
        expectedVoltageV: 3.8,
        expectedDiodeValue: 0,
        railColor: '#f97316',
        boardHighlightCoordinates: { x: 50, y: 50 },
        repairTipAr: 'ضع مادة الروزن (Rosin Flux) أو استخدم الكاميرا الحرارية لرؤية انصهار الروزن بوضوح.'
      },
      {
        stepNumber: 3,
        titleAr: 'تتبع المكون الساخن وانصهار الروزن / توهج الكاميرا الحرارية',
        durationSec: 6,
        descriptionAr: 'بسبب سريان أقصى تيار متراكم عبر المكثف التالف، تتصاعد حرارته فوراً ليصل إلى 80°C - 100°C ويتكشف المكثف المحروق.',
        activeComponentLabel: 'Faulty Capacitor C205',
        expectedVoltageV: 0.02,
        expectedDiodeValue: 0,
        railColor: '#ef4444',
        boardHighlightCoordinates: { x: 78, y: 50 },
        repairTipAr: 'قم برفع المكثف التالف بالمكواة أو الكاوي ثم أعد قياس الممانعة للتأكد من اختفاء الشورت.'
      }
    ]
  }
];

export const VisualLessonPlayer: React.FC = () => {
  const [selectedLessonId, setSelectedLessonId] = useState<string>('lesson-charging-path');
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [audioEnabled, setAudioEnabled] = useState<boolean>(true);

  const activeLesson = VISUAL_LESSONS.find(l => l.id === selectedLessonId) || VISUAL_LESSONS[0];
  const activeStep = activeLesson.steps[currentStepIndex] || activeLesson.steps[0];

  // Auto Advance step timer when playing
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setTimeout(() => {
        if (currentStepIndex < activeLesson.steps.length - 1) {
          setCurrentStepIndex(prev => prev + 1);
        } else {
          setIsPlaying(false);
          setCurrentStepIndex(0); // Reset loop
        }
      }, (activeStep.durationSec * 1000) / playbackSpeed);
    }
    return () => clearTimeout(timer);
  }, [isPlaying, currentStepIndex, activeLesson, playbackSpeed, activeStep]);

  const handleLessonSelect = (id: string) => {
    setSelectedLessonId(id);
    setCurrentStepIndex(0);
    setIsPlaying(false);
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-950 text-slate-100 p-4 space-y-4 overflow-y-auto" dir="rtl">
      
      {/* Top Video Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-gradient-to-tr from-cyan-600 via-blue-600 to-indigo-600 rounded-2xl text-white shadow-lg shadow-cyan-500/20">
            <Film className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <span>سينما الدروس والتوضيحات الحركية (Visual Lessons Player)</span>
              <span className="px-2 py-0.5 text-[10px] bg-cyan-950 text-cyan-300 border border-cyan-800 rounded-full font-mono">
                Interactive Video-Style
              </span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              مشاهدة خطوات الصيانة وتدفق الفولتيات كفيديو تفاعلي مع التحكم بالخطوات والزمن
            </p>
          </div>
        </div>

        {/* Audio narrator toggle */}
        <button
          onClick={() => setAudioEnabled(!audioEnabled)}
          className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-all ${
            audioEnabled 
              ? 'bg-cyan-950 text-cyan-300 border-cyan-700 shadow-md' 
              : 'bg-slate-800 text-slate-400 border-slate-700'
          }`}
        >
          {audioEnabled ? <Volume2 className="w-4 h-4 text-cyan-400" /> : <VolumeX className="w-4 h-4" />}
          <span>{audioEnabled ? 'المؤثرات الصوتية مفعّلة' : 'كتم الصوت'}</span>
        </button>
      </div>

      {/* Main Grid: Player Video Screen (2 Cols) + Lessons Catalog Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        
        {/* Visual Player Display Screen */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between space-y-4 shadow-2xl relative">
          
          {/* Screen Top Header Bar */}
          <div className="flex items-center justify-between bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs font-mono">
            <div className="flex items-center gap-2 text-cyan-300">
              <Tv className="w-4 h-4 text-cyan-400" />
              <span className="font-bold truncate max-w-xs">{activeLesson.titleAr}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-400">
              <span>الخطوة {currentStepIndex + 1} من {activeLesson.steps.length}</span>
            </div>
          </div>

          {/* Interactive Screen Display Canvas */}
          <div className="relative min-h-[360px] bg-slate-950 rounded-2xl border-2 border-slate-800/80 p-6 flex flex-col justify-between overflow-hidden shadow-inner">
            
            {/* Background PCB Trace Graphics */}
            <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:18px_18px] opacity-40" />

            {/* Glowing Active Rail Flow Path */}
            <div className="relative z-10 space-y-4">
              
              {/* Step Title Header Box */}
              <div className="bg-slate-900/90 border border-slate-800 p-3 sm:p-3.5 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 backdrop-blur-sm">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-cyan-600 text-slate-950 font-extrabold flex items-center justify-center text-xs font-mono shadow-md shrink-0">
                    {activeStep.stepNumber}
                  </span>
                  <h3 className="font-bold text-xs sm:text-sm text-cyan-300 leading-snug">
                    {activeStep.titleAr}
                  </h3>
                </div>
                <div className="flex items-center gap-2 font-mono text-xs self-end sm:self-auto">
                  <span className="px-2 py-0.5 sm:py-1 bg-amber-950/80 text-amber-300 border border-amber-800 rounded-lg text-[11px] sm:text-xs">
                    {activeStep.expectedVoltageV} V
                  </span>
                  <span className="px-2 py-0.5 sm:py-1 bg-emerald-950/80 text-emerald-300 border border-emerald-800 rounded-lg text-[11px] sm:text-xs">
                    {activeStep.expectedDiodeValue} mV
                  </span>
                </div>
              </div>

              {/* Step Graphic Stage with Glowing Components */}
              <div className="relative h-44 bg-slate-900/60 rounded-xl border border-slate-800 p-3 sm:p-4 flex items-center justify-between px-4 sm:px-8 overflow-hidden">
                
                {/* SVG Trace Line */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  <line
                    x1="5%"
                    y1="50%"
                    x2="95%"
                    y2="50%"
                    stroke={activeStep.railColor}
                    strokeWidth="5"
                    strokeDasharray="6 6"
                    className="animate-pulse"
                  />
                </svg>

                {/* Animated Particle Pulse towards Active Spot */}
                <div 
                  className="absolute top-1/2 -translate-y-1/2 w-8 h-8 rounded-full blur-md animate-ping"
                  style={{
                    left: `${Math.max(25, Math.min(75, activeStep.boardHighlightCoordinates.x))}%`,
                    backgroundColor: activeStep.railColor
                  }}
                />

                {/* Highlighted Component Target Box */}
                <div 
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 p-2.5 sm:p-3 bg-slate-950 border-2 rounded-2xl flex flex-col items-center gap-1 shadow-2xl transition-all duration-500 z-20 max-w-[200px] text-center"
                  style={{
                    left: `${Math.max(25, Math.min(75, activeStep.boardHighlightCoordinates.x))}%`,
                    borderColor: activeStep.railColor
                  }}
                >
                  <Zap className="w-4 h-4 sm:w-5 sm:h-5 animate-bounce" style={{ color: activeStep.railColor }} />
                  <span className="font-bold text-[11px] sm:text-xs font-mono text-white truncate max-w-[170px]">{activeStep.activeComponentLabel}</span>
                  <span className="text-[9px] sm:text-[10px] text-cyan-400 font-mono">نقطة الفحص الفعالة</span>
                </div>

              </div>

              {/* Step Audio & Explanation Text Box */}
              <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-xl space-y-2 backdrop-blur-sm">
                <p className="text-xs text-slate-200 leading-relaxed font-sans">
                  {activeStep.descriptionAr}
                </p>
                
                <div className="p-2.5 bg-cyan-950/40 border border-cyan-800/60 rounded-lg text-xs text-cyan-200 flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-cyan-300">نصيحة الصيانة العملية (Field Tip): </span>
                    <span>{activeStep.repairTipAr}</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Video Progress Bar */}
            <div className="relative z-10 mt-3 space-y-1">
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden flex">
                {activeLesson.steps.map((st, idx) => (
                  <div
                    key={st.stepNumber}
                    onClick={() => setCurrentStepIndex(idx)}
                    className={`h-full border-r border-slate-950 cursor-pointer transition-all ${
                      idx === currentStepIndex
                        ? 'bg-cyan-400 flex-1'
                        : idx < currentStepIndex
                        ? 'bg-cyan-700 flex-1'
                        : 'bg-slate-700 flex-1'
                    }`}
                  />
                ))}
              </div>
            </div>

          </div>

          {/* Player Navigation Controls Bar */}
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex flex-wrap items-center justify-between gap-3">
            
            {/* Play, Pause, Next, Prev */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentStepIndex(prev => Math.max(0, prev - 1))}
                disabled={currentStepIndex === 0}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 text-xs transition-colors"
                title="الخطوة السابقة"
              >
                <SkipBack className="w-4 h-4" />
              </button>

              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-md ${
                  isPlaying
                    ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                    : 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white'
                }`}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{isPlaying ? 'إيقاف مؤقت' : 'تشغيل الدرس التفاعلي'}</span>
              </button>

              <button
                onClick={() => setCurrentStepIndex(prev => Math.min(activeLesson.steps.length - 1, prev + 1))}
                disabled={currentStepIndex === activeLesson.steps.length - 1}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 text-xs transition-colors"
                title="الخطوة التالية"
              >
                <SkipForward className="w-4 h-4" />
              </button>
            </div>

            {/* Speed Multiplier */}
            <div className="flex items-center gap-1 text-xs font-mono bg-slate-900 p-1 border border-slate-800 rounded-lg">
              <span className="text-slate-400 px-1 text-[11px]">سرعة التشغيل:</span>
              {[1, 1.5, 2].map(spd => (
                <button
                  key={spd}
                  onClick={() => setPlaybackSpeed(spd)}
                  className={`px-2 py-0.5 rounded transition-colors ${
                    playbackSpeed === spd ? 'bg-cyan-600 text-slate-950 font-bold' : 'text-slate-400'
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>

          </div>

        </div>

        {/* Right Catalog: List of Visual Lessons */}
        <div className="space-y-3">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-3">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <Tv className="w-4 h-4 text-cyan-400" />
              <h3 className="font-bold text-sm text-slate-100">مكتبة الفيديوهات والدروس التفاعلية</h3>
            </div>

            <div className="space-y-2.5">
              {VISUAL_LESSONS.map((lesson) => {
                const isSelected = lesson.id === selectedLessonId;
                return (
                  <button
                    key={lesson.id}
                    onClick={() => handleLessonSelect(lesson.id)}
                    className={`w-full text-right p-3 rounded-xl border transition-all space-y-2 ${
                      isSelected
                        ? 'bg-slate-850 border-cyan-500 shadow-lg ring-1 ring-cyan-500/50'
                        : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-cyan-950 text-cyan-300 border border-cyan-800">
                        {lesson.categoryAr}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{lesson.durationAr}</span>
                      </span>
                    </div>

                    <h4 className="font-bold text-xs text-slate-100 leading-snug">
                      {lesson.titleAr}
                    </h4>

                    <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                      {lesson.summaryAr}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
