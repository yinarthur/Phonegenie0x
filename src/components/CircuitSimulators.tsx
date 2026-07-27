import React, { useState } from 'react';
import { 
  Sliders, 
  Zap, 
  ShieldAlert, 
  Layers, 
  ArrowLeft, 
  CheckCircle2, 
  Info,
  Sparkles,
  Activity
} from 'lucide-react';

export const CircuitSimulators: React.FC = () => {
  const [activeCircuit, setActiveCircuit] = useState<'buck' | 'boost' | 'pullup' | 'ovp'>('buck');

  // Interactive state variables
  const [buckInputV, setBuckInputV] = useState<number>(4.2);
  const [buckDutyCycle, setBuckDutyCycle] = useState<number>(22); // %

  const [boostInputV, setBoostInputV] = useState<number>(3.8);
  const [boostFrequency, setBoostFrequency] = useState<number>(85); // %

  const [i2cBusState, setI2cBusState] = useState<'idle' | 'low' | 'high'>('idle');

  const [ovpInputV, setOvpInputV] = useState<number>(5.0);

  // Computed outputs
  const calculatedBuckOutputV = (buckInputV * (buckDutyCycle / 100)).toFixed(2);
  const calculatedBoostOutputV = (boostInputV * (1 + (boostFrequency / 100) * 5)).toFixed(1);
  const ovpIsProtected = ovpInputV > 5.8;

  return (
    <div className="flex-1 flex flex-col bg-slate-950 text-slate-100 p-4 sm:p-6 overflow-y-auto space-y-6" dir="rtl">
      
      {/* Header & Tabs */}
      <div className="bg-slate-900 p-4 sm:p-6 rounded-2xl border border-slate-800 space-y-4">
        <div>
          <span className="inline-block px-3 py-1 bg-purple-950 text-purple-300 border border-purple-800 text-xs font-semibold rounded-full mb-2">
            المحاكي التفاعلي للدوائر الإلكترونية
          </span>
          <h2 className="text-xl font-bold text-slate-100">فهم آليات عمل الدوائر الأساسية في الهواتف الذكية</h2>
          <p className="text-xs text-slate-400 mt-1">اختر الدائرة وقم بضبط المتغيرات لمشاهدة استجابة الفولتية والإشارات في الوقت الفعلي</p>
        </div>

        {/* Tabs Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-semibold">
          <button
            onClick={() => setActiveCircuit('buck')}
            className={`p-3 rounded-xl border transition-all text-center ${
              activeCircuit === 'buck'
                ? 'bg-emerald-950 text-emerald-300 border-emerald-500 shadow-lg shadow-emerald-950'
                : 'bg-slate-950 hover:bg-slate-850 text-slate-300 border-slate-800'
            }`}
          >
            1. دائرة خفض الجهد (BUCK)
          </button>
          <button
            onClick={() => setActiveCircuit('boost')}
            className={`p-3 rounded-xl border transition-all text-center ${
              activeCircuit === 'boost'
                ? 'bg-purple-950 text-purple-300 border-purple-500 shadow-lg shadow-purple-950'
                : 'bg-slate-950 hover:bg-slate-850 text-slate-300 border-slate-800'
            }`}
          >
            2. دائرة رفع الجهد (BOOST)
          </button>
          <button
            onClick={() => setActiveCircuit('pullup')}
            className={`p-3 rounded-xl border transition-all text-center ${
              activeCircuit === 'pullup'
                ? 'bg-cyan-950 text-cyan-300 border-cyan-500 shadow-lg shadow-cyan-950'
                : 'bg-slate-950 hover:bg-slate-850 text-slate-300 border-slate-800'
            }`}
          >
            3. مقاومات الرفع (Pull-Up)
          </button>
          <button
            onClick={() => setActiveCircuit('ovp')}
            className={`p-3 rounded-xl border transition-all text-center ${
              activeCircuit === 'ovp'
                ? 'bg-amber-950 text-amber-300 border-amber-500 shadow-lg shadow-amber-950'
                : 'bg-slate-950 hover:bg-slate-850 text-slate-300 border-slate-800'
            }`}
          >
            4. آيسي الحماية (OVP IC)
          </button>
        </div>
      </div>

      {/* Circuit 1: Buck Converter */}
      {activeCircuit === 'buck' && (
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-base font-bold text-emerald-400">دائرة BUCK (خفض الجهد وزيادة التيار للمعالج)</h3>
              <p className="text-xs text-slate-400 mt-0.5">تتميز بملف ضخم (Buck Coil) ومكثف توازي لتوفير تيار عالٍ ونقي (0.9V - 1.2V / 3A+)</p>
            </div>
            <span className="font-mono text-emerald-400 font-bold bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
              VOUT = {calculatedBuckOutputV} V
            </span>
          </div>

          {/* Interactive Controls & Diagram */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-slate-300 font-bold flex justify-between">
                  <span>فولتية الدخل VPH_PWR:</span>
                  <span className="font-mono text-cyan-400">{buckInputV} V</span>
                </label>
                <input
                  type="range"
                  min="3.0"
                  max="4.4"
                  step="0.1"
                  value={buckInputV}
                  onChange={(e) => setBuckInputV(parseFloat(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 font-bold flex justify-between">
                  <span>نسبة التبديل (PWM Duty Cycle):</span>
                  <span className="font-mono text-emerald-400">{buckDutyCycle}%</span>
                </label>
                <input
                  type="range"
                  min="10"
                  max="50"
                  step="1"
                  value={buckDutyCycle}
                  onChange={(e) => setBuckDutyCycle(parseInt(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 space-y-1">
                <div className="text-slate-400 font-semibold">نتيجة التحويل:</div>
                <div className="text-emerald-300 font-mono font-bold text-sm">
                  الجهد الخارجي للمعالج VDD_CPU: {calculatedBuckOutputV}V
                </div>
              </div>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col justify-center space-y-3 text-xs text-slate-300">
              <div className="p-3 bg-emerald-950/40 border border-emerald-800/60 rounded-lg space-y-1">
                <div className="font-bold text-emerald-300">الشرح الهندسي:</div>
                <p className="leading-relaxed">
                  يقوم آيسي الطاقة (PMIC) بفتح وإغلاق الترانزستورات بسرعة فائقة. يقوم ملف الباك (Buck Coil L301) بتخزين الطاقة في مجال مغناطيسي ثم تفريغها بتيار مضاعف لضمان تغذية أنوية المعالج بدون هبوط الفولتية.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Circuit 2: Boost Circuit */}
      {activeCircuit === 'boost' && (
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-base font-bold text-purple-400">دائرة BOOST (رفع الجهد لإضاءة الشاشة)</h3>
              <p className="text-xs text-slate-400 mt-0.5">تحويل جهد البطارية (3.8V) إلى فولتية عالية تصل إلى (24.5V) لتشغيل ليدات إضاءة الشاشة</p>
            </div>
            <span className="font-mono text-purple-400 font-bold bg-purple-950 px-3 py-1 rounded-full border border-purple-800">
              VOUT = {calculatedBoostOutputV} V
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-slate-300 font-bold flex justify-between">
                  <span>جهد البطارية VBAT:</span>
                  <span className="font-mono text-purple-400">{boostInputV} V</span>
                </label>
                <input
                  type="range"
                  min="3.2"
                  max="4.3"
                  step="0.1"
                  value={boostInputV}
                  onChange={(e) => setBoostInputV(parseFloat(e.target.value))}
                  className="w-full accent-purple-500 cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 font-bold flex justify-between">
                  <span>تردد الرفع (Boost Switching PWM):</span>
                  <span className="font-mono text-purple-400">{boostFrequency}%</span>
                </label>
                <input
                  type="range"
                  min="20"
                  max="100"
                  step="5"
                  value={boostFrequency}
                  onChange={(e) => setBoostFrequency(parseInt(e.target.value))}
                  className="w-full accent-purple-500 cursor-pointer"
                />
              </div>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col justify-center space-y-3 text-xs text-slate-300">
              <div className="p-3 bg-purple-950/40 border border-purple-800/60 rounded-lg space-y-1">
                <div className="font-bold text-purple-300">المكونات المسؤولة عن الرفع:</div>
                <ul className="space-y-1 text-slate-300 list-disc pr-4">
                  <li>آيسي الإضاءة (Backlight IC U700)</li>
                  <li>ملف الرفع (Boost Coil L701)</li>
                  <li>دايود شوكي (Schottky Diode D701) لتوفير القوة الاتجاهية المباشرة</li>
                  <li>مكثف الخرج العالي (25V Capacitor)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Circuit 3: Pull-Up Resistor */}
      {activeCircuit === 'pullup' && (
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-base font-bold text-cyan-400">مقاومات الرفع (Pull-Up Resistors - I2C Bus)</h3>
              <p className="text-xs text-slate-400 mt-0.5">مقاومات 2.2K تربط خطوط التخاطب (I2C SCL/SDA) بفولتية reference (1.8V)</p>
            </div>
          </div>

          <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-4 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-300 font-bold">حالة خط البيانات I2C SDA:</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setI2cBusState('idle')}
                  className={`px-3 py-1.5 rounded-lg border font-bold ${
                    i2cBusState === 'idle' ? 'bg-cyan-950 text-cyan-300 border-cyan-500' : 'bg-slate-900 text-slate-400'
                  }`}
                >
                  HIGH (1.8V Idle)
                </button>
                <button
                  onClick={() => setI2cBusState('low')}
                  className={`px-3 py-1.5 rounded-lg border font-bold ${
                    i2cBusState === 'low' ? 'bg-indigo-950 text-indigo-300 border-indigo-500' : 'bg-slate-900 text-slate-400'
                  }`}
                >
                  LOW (0V Pulse)
                </button>
              </div>
            </div>

            <div className="p-4 bg-slate-900 rounded-lg border border-slate-800 leading-relaxed text-slate-300">
              {i2cBusState === 'idle' ? (
                <p>تضمن مقاومة الرفع (2.2K) بقاء خط البيانات عند مستوى منطقي مرتفع (1.8V High) أثناء الخمول وعدم تذبذب الإشارة عشوائياً.</p>
              ) : (
                <p>عندما يريد المعالج أو الحساس إرسال "0"، يقوم بسحب الخط للأرضي. ثم تعيد مقاومة الرفع الخط فوراً إلى 1.8V.</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Circuit 4: OVP IC Protection */}
      {activeCircuit === 'ovp' && (
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-base font-bold text-amber-400">آيسي حماية الشاحن (Over-Voltage Protection - OVP IC)</h3>
              <p className="text-xs text-slate-400 mt-0.5">يفصل التغذية عن آيسي الشحن فوراً إذا ارتفع الفولت من الشاحن فوق 5.8V لحماية اللوحة</p>
            </div>
            <span className={`font-mono font-bold px-3 py-1 rounded-full border ${
              ovpIsProtected
                ? 'bg-red-950 text-red-400 border-red-800'
                : 'bg-emerald-950 text-emerald-400 border-emerald-800'
            }`}>
              {ovpIsProtected ? 'OVP OFF (فصل الحماية)' : 'OVP ON (توصيل آمن)'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-slate-300 font-bold flex justify-between">
                  <span>فولتية الشاحن القادمة من منفذ USB:</span>
                  <span className="font-mono text-amber-400">{ovpInputV} V</span>
                </label>
                <input
                  type="range"
                  min="4.0"
                  max="12.0"
                  step="0.2"
                  value={ovpInputV}
                  onChange={(e) => setOvpInputV(parseFloat(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                <div className="text-slate-400 font-semibold">حالة الجهد الواصل لآيسي الشحن (VBUS_OUT):</div>
                <div className={`font-mono font-bold text-sm mt-1 ${
                  ovpIsProtected ? 'text-red-400' : 'text-emerald-400'
                }`}>
                  {ovpIsProtected ? '0.00 V (مقطوع لحماية البوردة)' : `${ovpInputV} V (تغذية آمنة)`}
                </div>
              </div>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col justify-center space-y-2 text-xs text-slate-300">
              <div className="p-3 bg-amber-950/40 border border-amber-800/60 rounded-lg space-y-1">
                <div className="font-bold text-amber-300">نصيحة الصيانة عند تلف OVP:</div>
                <p className="leading-relaxed">
                  عند تلف آيسي OVP يقطع الشحن بالكامل (0.00V). يمكن في الحالات الاضطرارية عمل جسر (Bypass Bridge) بين مكثف الدخل ومكثف الخرج للآيسي للتأكد من المسبب.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
