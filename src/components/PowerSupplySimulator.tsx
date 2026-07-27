import React, { useState, useEffect } from 'react';
import { 
  Radio, 
  Play, 
  Square, 
  RotateCcw, 
  AlertOctagon, 
  AlertTriangle, 
  CheckCircle2, 
  Zap, 
  Activity, 
  Info,
  Sparkles
} from 'lucide-react';

export const PowerSupplySimulator: React.FC = () => {
  const [powerOn, setPowerOn] = useState<boolean>(false);
  const [selectedPreset, setSelectedPreset] = useState<'normal' | 'primary-short' | 'leakage' | 'stuck-008' | 'stuck-020'>('normal');
  const [currentValue, setCurrentValue] = useState<number>(0.00);
  const [bootStageText, setBootStageText] = useState<string>('قبل الضغط على زر التشغيل (Standby)');
  const [waveData, setWaveData] = useState<number[]>([0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);

  // Handle Boot Sequence Simulation Timer
  useEffect(() => {
    let interval: any = null;

    if (!powerOn) {
      if (selectedPreset === 'primary-short') {
        setCurrentValue(2.00);
        setBootStageText('شورت صريح أولي! سحب أقصى أمبير قبل زر الباور');
      } else if (selectedPreset === 'leakage') {
        setCurrentValue(0.12);
        setBootStageText('تسريب أولي على خط VPH_PWR / VBAT قبل زر الباور');
      } else {
        setCurrentValue(0.00);
        setBootStageText('في انتظار الضغط على زر التشغيل (0.00A)');
      }
      return;
    }

    // Power On triggered: Simulate behavior over time
    let step = 0;
    interval = setInterval(() => {
      step++;

      if (selectedPreset === 'normal') {
        if (step === 1) {
          setCurrentValue(0.05);
          setBootStageText('لحظة الضغط على الزر (استيقاظ PMIC)');
        } else if (step === 2) {
          setCurrentValue(0.28);
          setBootStageText('Logic Booting: تحميل كود المعالج والذاكرة');
        } else if (step === 3) {
          setCurrentValue(0.75);
          setBootStageText('قراءة الذاكرة eMMC/UFS وتدقيق النظام');
        } else if (step === 4) {
          setCurrentValue(1.65);
          setBootStageText('إقلاع الواجهة وإضاءة الشاشة');
        } else if (step >= 5) {
          setCurrentValue(0.01);
          setBootStageText('Sleep Mode: الدخول في مرحلة الخمول والراحة');
        }
      } else if (selectedPreset === 'stuck-008') {
        setCurrentValue(0.08);
        setBootStageText('سحب ضعيف متوقف عند 0.08A! عدم استجابة الكريستالة أو PMIC');
      } else if (selectedPreset === 'stuck-020') {
        setCurrentValue(0.20);
        setBootStageText('سحب متوسط متوقف عند 0.20A! خلل بركمجي أو عطل بالذاكرة UFS');
      } else if (selectedPreset === 'primary-short') {
        setCurrentValue(2.00);
        setBootStageText('شورت صريح مستمر على خط VBAT/VPH!');
      } else if (selectedPreset === 'leakage') {
        setCurrentValue(0.45);
        setBootStageText('تسريب عالي واستخلاك مرتفع للتيار');
      }

      setWaveData(prev => [...prev.slice(1), currentValue]);
    }, 1200);

    return () => clearInterval(interval);
  }, [powerOn, selectedPreset, currentValue]);

  const presetDescriptions = {
    'normal': {
      titleAr: 'إقلاع طبيعي سليم (Normal Booting)',
      symptomAr: 'يتذبذب الأمبير بسلاسة من 0.05A إلى 0.90A ثم يرتفع لـ 1.65A وينتهي بالخمول 0.01A',
      diagnosisAr: 'جميع دوائر الطاقة والمعالج والذاكرة واقلاع النظام تعمل بكفاءة عالية.',
      stepsAr: ['الهاتف سليم هاردويرياً.', 'لا يوجد شورت أو تسريب في المسارات الأساسية.']
    },
    'primary-short': {
      titleAr: 'شورت صريح أولي (Primary Short)',
      symptomAr: 'سحب أقصى أمبير (2.00A) بمجرد توصيل الكابل وقبل الضغط على زر التشغيل!',
      diagnosisAr: 'يوجد عنصر تالف (مكثف توازي أو آيسي حماية OVP أو آيسي شحن) متصل مباشرة بمسار VBAT أو VPH_PWR.',
      stepsAr: ['افصل المصدر فوراً لتجنب إتلاف البوردة.', 'اقس الممانعة في وضع Diode Mode على كونكتور البطارية وخط VPH_PWR.', 'استخدم الكاميرا الحرارية أو طريقة الروزن لتحديد المكثف المحترق.']
    },
    'leakage': {
      titleAr: 'تسريب أولي خفيف (Primary Leakage)',
      symptomAr: 'سحب أمبير خفيف (0.05A - 0.20A) قبل الضغط على زر التشغيل.',
      diagnosisAr: 'تسريب في أحد المكثفات الثانوية على VPH_PWR يسبب تفريغ سريع لبطارية الهاتف.',
      stepsAr: ['افحص المكثفات المحيطة بآيسي الشحن وآيسي الصوت.', 'حقن فولتية منخفضة (2.0V) وتتبع السخونة الخفيفة.']
    },
    'stuck-008': {
      titleAr: 'سحب متوقف عند 0.08A (PMIC Boot Loop / Clock Fault)',
      symptomAr: 'يرتفع السحب لـ 0.08A ويظل ثابتاً بدون تذبذب.',
      diagnosisAr: 'فشل استيقاظ المعالج، أو تلف كريستالة التوقيت (26MHz Crystal Oscillator)، أو خلل في خروج جهود BUCK.',
      stepsAr: ['قس فولتية LDO و BUCK حول آيسي الطاقة (PMIC).', 'تأكد من إشارة نبض الكريستالة بالأوسيلوسكوب.']
    },
    'stuck-020': {
      titleAr: 'سحب متوقف عند 0.20A (Software / UFS Storage Fault)',
      symptomAr: 'يرتفع السحب لـ 0.20A ويظل ثابتاً ولا يقلع الهاتف.',
      diagnosisAr: 'المعالج يعطي إشارة لكنه يفشل في قراءة نظام التشغيل من الذاكرة UFS / eMMC أو تلف الفيرموير.',
      stepsAr: ['وصّل الهاتف بالحاسوب وتفقد التعرف في وضع EDL Mode / Port.', 'قم بعمل تفليش للنظام (Flash Firmware) أو إعادة صب/شبلنة الذاكرة.']
    }
  };

  const currentInfo = presetDescriptions[selectedPreset];

  return (
    <div className="flex-1 flex flex-col lg:flex-row bg-slate-950 text-slate-100 h-full p-4 gap-6 overflow-y-auto" dir="rtl">
      
      {/* Left Column: Power Supply Hardware Simulator */}
      <div className="w-full lg:w-96 bg-slate-900 p-6 rounded-3xl border-2 border-slate-800 shadow-2xl flex flex-col items-center justify-between gap-6">
        
        {/* Device Header */}
        <div className="w-full flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Radio className="w-5 h-5 text-amber-400" />
            <span className="font-mono font-bold text-sm text-slate-200">DC POWER SUPPLY 15V/5A</span>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 bg-amber-950 text-amber-400 border border-amber-800 rounded-full">
            REALTIME AMP METER
          </span>
        </div>

        {/* Big LED Digital Displays */}
        <div className="w-full grid grid-cols-2 gap-3">
          
          {/* Voltage LED */}
          <div className="bg-black border-2 border-slate-800 rounded-2xl p-3 text-center shadow-inner">
            <div className="text-[10px] font-mono text-slate-400">VOLTAGE (V)</div>
            <div className="font-mono font-extrabold text-3xl sm:text-4xl text-red-500 tracking-widest my-1 drop-shadow-[0_0_8px_rgba(239,68,68,0.4)]">
              4.20
            </div>
            <div className="text-[10px] font-mono text-red-700">DC VOLTS</div>
          </div>

          {/* Amperage LED */}
          <div className="bg-black border-2 border-slate-800 rounded-2xl p-3 text-center shadow-inner">
            <div className="text-[10px] font-mono text-slate-400">CURRENT (A)</div>
            <div className={`font-mono font-extrabold text-3xl sm:text-4xl tracking-widest my-1 drop-shadow-[0_0_8px_rgba(52,211,153,0.4)] ${
              currentValue >= 1.50 ? 'text-red-400' : currentValue > 0.00 ? 'text-emerald-400' : 'text-slate-600'
            }`}>
              {currentValue.toFixed(2)}
            </div>
            <div className="text-[10px] font-mono text-emerald-700">AMPERES</div>
          </div>

        </div>

        {/* Trigger Power Button & Reset Controls */}
        <div className="w-full flex items-center gap-3">
          <button
            onClick={() => setPowerOn(!powerOn)}
            className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-lg ${
              powerOn
                ? 'bg-red-600 hover:bg-red-500 text-white shadow-red-600/30'
                : 'bg-emerald-600 hover:bg-emerald-500 text-slate-950 shadow-emerald-600/30'
            }`}
          >
            {powerOn ? (
              <>
                <Square className="w-4 h-4 fill-current" />
                <span>إيقاف التشغيل</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                <span>الضغط على زر الباور (Boot)</span>
              </>
            )}
          </button>
        </div>

        {/* Preset Fault Selector */}
        <div className="w-full space-y-2">
          <label className="text-xs font-bold text-slate-400 block text-right">
            اختر حالة الهاتف / سيناريو السحب (Preset Scenario):
          </label>
          <div className="space-y-1.5 text-xs">
            <button
              onClick={() => { setSelectedPreset('normal'); setPowerOn(false); }}
              className={`w-full p-2.5 rounded-xl border text-right transition-all font-semibold ${
                selectedPreset === 'normal'
                  ? 'bg-emerald-950 text-emerald-300 border-emerald-500'
                  : 'bg-slate-950 hover:bg-slate-800 text-slate-300 border-slate-800'
              }`}
            >
              1. إقلاع طبيعي سليم (0.00A -&gt; 1.65A)
            </button>
            <button
              onClick={() => { setSelectedPreset('primary-short'); setPowerOn(false); }}
              className={`w-full p-2.5 rounded-xl border text-right transition-all font-semibold ${
                selectedPreset === 'primary-short'
                  ? 'bg-red-950 text-red-300 border-red-500'
                  : 'bg-slate-950 hover:bg-slate-800 text-slate-300 border-slate-800'
              }`}
            >
              2. شورت أولي صريح (2.00A Max Short)
            </button>
            <button
              onClick={() => { setSelectedPreset('leakage'); setPowerOn(false); }}
              className={`w-full p-2.5 rounded-xl border text-right transition-all font-semibold ${
                selectedPreset === 'leakage'
                  ? 'bg-amber-950 text-amber-300 border-amber-500'
                  : 'bg-slate-950 hover:bg-slate-800 text-slate-300 border-slate-800'
              }`}
            >
              3. تسريب أولي خفيف قبل زر الباور (0.12A)
            </button>
            <button
              onClick={() => { setSelectedPreset('stuck-008'); setPowerOn(false); }}
              className={`w-full p-2.5 rounded-xl border text-right transition-all font-semibold ${
                selectedPreset === 'stuck-008'
                  ? 'bg-sky-950 text-sky-300 border-sky-500'
                  : 'bg-slate-950 hover:bg-slate-800 text-slate-300 border-slate-800'
              }`}
            >
              4. سحب ثابت متوقف عند 0.08A (PMIC Loop)
            </button>
            <button
              onClick={() => { setSelectedPreset('stuck-020'); setPowerOn(false); }}
              className={`w-full p-2.5 rounded-xl border text-right transition-all font-semibold ${
                selectedPreset === 'stuck-020'
                  ? 'bg-purple-950 text-purple-300 border-purple-500'
                  : 'bg-slate-950 hover:bg-slate-800 text-slate-300 border-slate-800'
              }`}
            >
              5. سحب متوقف عند 0.20A (UFS/Software)
            </button>
          </div>
        </div>

      </div>

      {/* Right Column: Diagnostic & Technical Breakdown */}
      <div className="flex-1 flex flex-col gap-6">
        
        {/* Boot Stage Realtime Monitor */}
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-amber-400" />
              <h3 className="font-bold text-sm text-slate-100">مراقب استهلاك الأمبير والمرحلة الحالية</h3>
            </div>
            <span className="text-xs font-mono text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded-full border border-emerald-800">
              {currentValue.toFixed(2)} A
            </span>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 space-y-2">
            <div className="text-xs text-slate-400">الوصف الهندسي للمرحلة:</div>
            <div className="text-base font-bold text-amber-300">{bootStageText}</div>
          </div>
        </div>

        {/* Detailed Scenario Analysis */}
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="font-bold text-sm text-slate-100 flex items-center gap-2">
            <Info className="w-4 h-4 text-cyan-400" />
            <span>التقرير التشخيصي وتوصيات الصيانة:</span>
          </h3>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 space-y-3 text-xs">
            <div>
              <div className="text-slate-400">اسم العطل:</div>
              <div className="text-sm font-bold text-cyan-300">{currentInfo.titleAr}</div>
            </div>

            <div>
              <div className="text-slate-400">الأعراض الظاهرة:</div>
              <p className="text-slate-200 mt-0.5">{currentInfo.symptomAr}</p>
            </div>

            <div>
              <div className="text-slate-400">التشخيص التقني والسبب المحتمل:</div>
              <p className="text-slate-200 mt-0.5">{currentInfo.diagnosisAr}</p>
            </div>

            <div className="pt-2 border-t border-slate-800 space-y-1.5">
              <div className="text-slate-400 font-bold">خطوات العمل الموصى بها:</div>
              {currentInfo.stepsAr.map((step, idx) => (
                <div key={idx} className="flex items-start gap-2 text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
