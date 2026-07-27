import React, { useState } from 'react';
import { 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowLeft, 
  RotateCcw, 
  HelpCircle, 
  Cpu, 
  Zap, 
  Info,
  Wrench
} from 'lucide-react';

interface ScenarioNode {
  id: string;
  questionAr: string;
  stepNumber: number;
  options: {
    labelAr: string;
    nextId?: string;
    finalSolutionAr?: string;
    componentHighlight?: string;
  }[];
}

const diagnosticScenarios: Record<string, ScenarioNode> = {
  'start': {
    id: 'start',
    stepNumber: 1,
    questionAr: 'ما هو العرض الرئيسي والمشكلة التي يعاني منها الهاتف؟',
    options: [
      { labelAr: '1. الهاتف ميت بالكامل ولا يقلع (Dead Phone)', nextId: 'dead-step-1' },
      { labelAr: '2. عطل الشحن (لا يشحن / شحن وهمي / حرارة مرتفعة)', nextId: 'charge-step-1' },
      { labelAr: '3. الهاتف يقلع ويصدر صوتاً لكن الشاشة سوداء (No Display)', nextId: 'display-step-1' },
      { labelAr: '4. تسريب وسخونة سريعة في البطارية (Short / Drain)', nextId: 'short-step-1' }
    ]
  },

  // Scenario 1: Dead Phone
  'dead-step-1': {
    id: 'dead-step-1',
    stepNumber: 2,
    questionAr: 'عند توصيل الهاتف بـ DC Power Supply، ما هي قراءة الأمبير قبل الضغط على زر الباور؟',
    options: [
      { labelAr: 'قراءة 0.00A (لا يوجد سحب أولي)', nextId: 'dead-step-2' },
      { labelAr: 'سحب أقصى أمبير 2.00A فوراً (شورت صريح أولي)', finalSolutionAr: 'يوجد شورت صريح في خط VPH_PWR أو VBAT! افحص مكثف التانك C202 أو آيسي الشحن U200 باستخدام الكاميرا الحرارية أو الروزن.', componentHighlight: 'C202' },
      { labelAr: 'سحب خفيف 0.08A ثنائي وقبل الزر (تسريب)', finalSolutionAr: 'يوجد تسريب أولي على مسار VPH_PWR! افحص مكثفات آيسي الصوت وآيسي الشحن.', componentHighlight: 'U200' }
    ]
  },
  'dead-step-2': {
    id: 'dead-step-2',
    stepNumber: 3,
    questionAr: 'عند الضغط على زر الباور، كيف يتصرف مؤشر الأمبير؟',
    options: [
      { labelAr: 'يرتفع لـ 0.08A ويظل ثابتاً بدون تذبذب', finalSolutionAr: 'سحب 0.08A ثابت يشير لعطل في كريستالة التوقيت 26MHz Oscillator أو تلف آيسي الطاقة PMIC U300 أو عدم خروج جهود BUCK.', componentHighlight: 'U300' },
      { labelAr: 'يرتفع لـ 0.20A ويظل ثابتاً', finalSolutionAr: 'سحب 0.20A ثابت يشير لفشل المعالج في قراءة الذاكرة UFS/eMMC. قم بعمل تفليش برمجيات أو إعادة صب/شبلنة الذاكرة U500.', componentHighlight: 'U500' },
      { labelAr: 'لا يرتفع إطلاقاً (0.00A ثابت)', finalSolutionAr: 'تأكد من سلامة زر التشغيل ومسار PWR_KEY، وقس الفولتية على الزر (1.8V). إذا كانت 0V فقم بتغيير آيسي الطاقة U300.', componentHighlight: 'U300' }
    ]
  },

  // Scenario 2: Charging Fault
  'charge-step-1': {
    id: 'charge-step-1',
    stepNumber: 2,
    questionAr: 'عند قياس الفولتية بوضع DC Voltmeter على مكثف D101 خلف منفذ الشحن VBUS، هل توجد 5.0V؟',
    options: [
      { labelAr: 'نعم توجد 5.0V سليمة', nextId: 'charge-step-2' },
      { labelAr: 'لا توجد 0.00V (قطع في الجهد)', finalSolutionAr: 'الخلل من فلاتة B2B Cable أو سوكيت الشحن J100 نفسه! قم بتنظيف منفذ الشحن أو استبدال كونكتور J100.', componentHighlight: 'J100' }
    ]
  },
  'charge-step-2': {
    id: 'charge-step-2',
    stepNumber: 3,
    questionAr: 'عند قياس الخرج بعد آيسي حماية الجهد OVP IC U101، هل توجد 5.0V؟',
    options: [
      { labelAr: 'نعم توجد 5.0V', finalSolutionAr: 'آيسي الشحن الرئيسي Charger IC U200 تالف أو يوجد قطع في خطوط CC1/CC2 أو D+/D-. قس الممانعة على R301 وبدل آيسي الشحن U200.', componentHighlight: 'U200' },
      { labelAr: 'لا توجد (0.00V خلف OVP)', finalSolutionAr: 'آيسي حماية الجهد العالي OVP IC U101 تالف وفصل المسار. قم بتغيير U101 أو عمل جسر تخطي Bypass بين المكثف C101 والدخل.', componentHighlight: 'U101' }
    ]
  },

  // Scenario 3: Display Fault
  'display-step-1': {
    id: 'display-step-1',
    stepNumber: 2,
    questionAr: 'عند قياس الممانعة بوضع Diode Mode على كونكتور الشاشة J800، هل توجد أي رجُـل تعطي 0.000V (شورت) أو OL (قطع)؟',
    options: [
      { labelAr: 'نعم توجد رجل شورت 0.000V على خط الإضاءة BOOST', finalSolutionAr: 'الدايود الشوكي D701 أو آيسي الإضاءة U700 به شورت صريح! قس الممانعة واستبدل D701.', componentHighlight: 'D701' },
      { labelAr: 'جميع الممانعات سليمة (300-700mV)', finalSolutionAr: 'تأكد من وجود الفولتيات التشغيلية VDD (+5V, -5V) وآيسي الإضاءة U700 وملف الرفع L701.', componentHighlight: 'L701' }
    ]
  },

  // Scenario 4: Short Circuit / Heat
  'short-step-1': {
    id: 'short-step-1',
    stepNumber: 2,
    questionAr: 'عند استخدام الكاميرا الحرارية أو مادة الروزن مع حقن 2.0V على مسار VPH_PWR، أي منطقة تسخن فوراً؟',
    options: [
      { labelAr: 'مكثف توازي صغير بجانب PMIC', finalSolutionAr: 'قم بإزالة المكثف التالف C202 فقط بدون الحاجة لرفع آيسي الطاقة U300.', componentHighlight: 'C202' },
      { labelAr: 'آيسي الطاقة الرئيسي U300 نفسه يسخن جداً', finalSolutionAr: 'قس ملفات BUCK حول PMIC، إذا كانت سليمة فقم برفع آيسي الطاقة U300 وتبديله بآيسي جديد.', componentHighlight: 'U300' }
    ]
  }
};

export const DiagnosticWizard: React.FC = () => {
  const [currentNodeId, setCurrentNodeId] = useState<string>('start');
  const [history, setHistory] = useState<string[]>([]);

  const currentNode = diagnosticScenarios[currentNodeId] || diagnosticScenarios['start'];

  const handleSelectOption = (opt: ScenarioNode['options'][0]) => {
    if (opt.nextId) {
      setHistory(prev => [...prev, currentNodeId]);
      setCurrentNodeId(opt.nextId);
    }
  };

  const handleReset = () => {
    setCurrentNodeId('start');
    setHistory([]);
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-950 text-slate-100 p-4 sm:p-6 overflow-y-auto" dir="rtl">
      <div className="max-w-3xl mx-auto w-full space-y-6">
        
        {/* Wizard Header */}
        <div className="bg-gradient-to-r from-cyan-950 via-slate-900 to-slate-900 p-6 rounded-2xl border border-cyan-800/60 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-cyan-900/40 border border-cyan-700/50 rounded-xl">
              <Sparkles className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-100">المشخص التفاعلي للأعطال (Guided Diagnostic Wizard)</h2>
              <p className="text-xs text-slate-300 mt-0.5">اتبع الشجرة التشخيصية خطوة بخطوة للوصول إلى السبب والعنصر المسبب للخلل</p>
            </div>
          </div>

          <button
            onClick={handleReset}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg border border-slate-700 transition-colors text-xs flex items-center gap-1"
          >
            <RotateCcw className="w-4 h-4" />
            <span className="hidden sm:inline">البدء من جديد</span>
          </button>
        </div>

        {/* Diagnostic Question Card */}
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-6 shadow-lg">
          
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="px-3 py-1 bg-cyan-950 text-cyan-300 border border-cyan-800 text-xs font-semibold rounded-full">
              الخطوة رقم {currentNode.stepNumber}
            </span>
            <span className="text-xs font-mono text-slate-400">DECISION TREE NODE</span>
          </div>

          <h3 className="text-base sm:text-lg font-bold text-cyan-300 leading-snug">
            {currentNode.questionAr}
          </h3>

          {/* Options Buttons */}
          <div className="space-y-3">
            {currentNode.options.map((opt, idx) => (
              <div key={idx} className="space-y-2">
                <button
                  onClick={() => handleSelectOption(opt)}
                  className="w-full text-right p-4 rounded-xl bg-slate-950 hover:bg-slate-850 border border-slate-800 hover:border-cyan-500/80 text-xs sm:text-sm font-semibold text-slate-200 transition-all flex items-center justify-between group"
                >
                  <span>{opt.labelAr}</span>
                  <ArrowLeft className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 group-hover:-translate-x-1 transition-all shrink-0 mr-2" />
                </button>

                {/* Final Solution Result Output if selected option is final */}
                {opt.finalSolutionAr && (
                  <div className="p-5 bg-emerald-950/80 border-2 border-emerald-500 rounded-2xl space-y-3 text-xs shadow-xl animate-fade-in">
                    <div className="flex items-center gap-2 text-emerald-300 font-bold text-sm">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      <span>النتيجة والتشخيص النهائي والحل المعتمد:</span>
                    </div>

                    <p className="text-slate-200 leading-relaxed font-medium bg-slate-950/80 p-3 rounded-xl border border-emerald-800/60">
                      {opt.finalSolutionAr}
                    </p>

                    {opt.componentHighlight && (
                      <div className="flex items-center justify-between text-emerald-400 font-mono text-[11px] pt-1">
                        <span>المكون المسئول بالمخطط:</span>
                        <span className="px-2.5 py-1 bg-emerald-900 border border-emerald-700 rounded-lg font-bold">
                          {opt.componentHighlight}
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
};
