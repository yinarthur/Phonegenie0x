import React, { useState } from 'react';
import { 
  BookOpen, 
  CheckCircle2, 
  HelpCircle, 
  Layers, 
  Cpu, 
  Info, 
  ArrowLeft, 
  ArrowRight,
  ExternalLink,
  Table as TableIcon,
  Sparkles
} from 'lucide-react';
import { CourseModule, ActiveTab } from '../types';

interface ModuleViewProps {
  module: CourseModule;
  onNavigateNext?: () => void;
  onNavigatePrev?: () => void;
  setActiveTab: (tab: ActiveTab) => void;
}

export const ModuleView: React.FC<ModuleViewProps> = ({
  module,
  onNavigateNext,
  onNavigatePrev,
  setActiveTab
}) => {
  const [activeSectionId, setActiveSectionId] = useState<string>(module.sections[0]?.id || '');
  const [selectedComponentFilter, setSelectedComponentFilter] = useState<string>('all');

  // Keep active section in sync if module changes
  React.useEffect(() => {
    if (module.sections.length > 0) {
      setActiveSectionId(module.sections[0].id);
    }
  }, [module.id]);

  const currentSection = module.sections.find(s => s.id === activeSectionId) || module.sections[0];

  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-950 text-slate-100" dir="rtl">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Module Header Banner */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-850 to-cyan-950 p-6 rounded-2xl border border-slate-800 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="inline-block px-3 py-1 bg-cyan-950 text-cyan-300 border border-cyan-800 text-xs font-semibold rounded-full mb-2">
                الوحدة التعليمية رقم {module.moduleNumber}
              </span>
              <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {module.titleAr}
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                {module.descriptionAr}
              </p>
            </div>
            <div className="p-3 bg-cyan-900/30 border border-cyan-700/30 rounded-xl hidden sm:flex items-center justify-center">
              <BookOpen className="w-8 h-8 text-cyan-400" />
            </div>
          </div>

          {/* Quick Nav Links to Tools */}
          <div className="mt-4 pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-400">تطبيق عملي سريع:</span>
            <button 
              onClick={() => setActiveTab('bitmap')}
              className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-cyan-300 rounded border border-slate-700 flex items-center gap-1 transition-colors"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>مخطط Borneo / ZXW</span>
            </button>
            <button 
              onClick={() => setActiveTab('multimeter')}
              className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-emerald-300 rounded border border-slate-700 flex items-center gap-1 transition-colors"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>محاكي الملتيميتر</span>
            </button>
            <button 
              onClick={() => setActiveTab('power-supply')}
              className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-amber-300 rounded border border-slate-700 flex items-center gap-1 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>محاكي الباور سبالي</span>
            </button>
          </div>
        </div>

        {/* Section Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-slate-800">
          {module.sections.map((sec) => (
            <button
              key={sec.id}
              onClick={() => setActiveSectionId(sec.id)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                activeSectionId === sec.id
                  ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {sec.titleAr.split('(')[0]}
            </button>
          ))}
        </div>

        {/* Current Section Content */}
        {currentSection && (
          <div className="space-y-6">
            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
              <div>
                <h2 className="text-lg font-bold text-cyan-300 mb-1">
                  {currentSection.titleAr}
                </h2>
                {currentSection.subtitle && (
                  <p className="text-xs text-slate-400 font-medium">
                    {currentSection.subtitle}
                  </p>
                )}
              </div>

              <div className="text-sm text-slate-300 leading-relaxed space-y-2">
                <p>{currentSection.contentAr}</p>
              </div>

              {/* Key Bullet Points */}
              {currentSection.keyPoints && currentSection.keyPoints.length > 0 && (
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 space-y-2">
                  <h3 className="text-xs font-bold text-slate-200 flex items-center gap-1.5 mb-2">
                    <Info className="w-4 h-4 text-cyan-400" />
                    <span>النقاط الجوهرية والمنهجية:</span>
                  </h3>
                  <ul className="space-y-2">
                    {currentSection.keyPoints.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Dynamic Table Rendering */}
              {currentSection.tableData && (
                <div className="mt-4 border border-slate-800 rounded-xl overflow-hidden bg-slate-950">
                  <div className="p-3 bg-slate-900 border-b border-slate-800 flex items-center gap-2">
                    <TableIcon className="w-4 h-4 text-cyan-400" />
                    <span className="text-xs font-bold text-slate-200">الجدول المعتمد والمواصفة القياسية</span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-right text-xs">
                      <thead className="bg-slate-900/80 text-cyan-400 border-b border-slate-800">
                        <tr>
                          {currentSection.tableData.headers.map((h, i) => (
                            <th key={i} className="px-4 py-3 font-semibold">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/60 text-slate-300">
                        {currentSection.tableData.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-slate-900/50 transition-colors">
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className="px-4 py-3 font-mono text-xs font-medium">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Special Diagram Visualizers based on section */}
              {currentSection.diagramType === 'pcb-layers' && (
                <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-3">
                  <h3 className="text-xs font-bold text-cyan-400">رسم توضيحي: بنية البوردة المقسومة (Stacked Board / Interposer)</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-center">
                    <div className="p-3 bg-cyan-950/40 border border-cyan-800/60 rounded-lg">
                      <div className="text-xs font-bold text-cyan-300">البوردة العلوية (AP Board)</div>
                      <div className="text-[11px] text-slate-400 mt-1">المعالج، الذاكرة، آيسي الطاقة، الشاشة</div>
                    </div>
                    <div className="p-3 bg-amber-950/40 border border-amber-800/60 rounded-lg flex flex-col justify-center">
                      <div className="text-xs font-bold text-amber-300">إطار التوصيل الأوسط (Interposer)</div>
                      <div className="text-[11px] text-slate-400 mt-1">نقاط شبلنة وتوصيل الإشارات بين الطبقتين</div>
                    </div>
                    <div className="p-3 bg-indigo-950/40 border border-indigo-800/60 rounded-lg">
                      <div className="text-xs font-bold text-indigo-300">البوردة السفلية (RF Board)</div>
                      <div className="text-[11px] text-slate-400 mt-1">دوائر الشبكة والترددات، الواي فاي، الشحن</div>
                    </div>
                  </div>
                </div>
              )}

              {currentSection.diagramType === 'boot-sequence' && (
                <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-4">
                  <h3 className="text-xs font-bold text-amber-400">مراحل استهلاك الأمبير الطبيعي على الباور سبالي</h3>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-2.5 bg-slate-900 rounded-lg border border-slate-800 text-xs">
                      <span className="font-mono text-cyan-400 font-bold">0.000 A</span>
                      <span className="text-slate-300">قبل الضغط على الزر (لا يوجد تسريب أولي)</span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 bg-slate-900 rounded-lg border border-slate-800 text-xs">
                      <span className="font-mono text-cyan-400 font-bold">0.02A - 0.08A</span>
                      <span className="text-slate-300">لحظة الضغط على الزر (استيقاظ PMIC)</span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 bg-slate-900 rounded-lg border border-slate-800 text-xs">
                      <span className="font-mono text-amber-400 font-bold">0.15A - 0.90A</span>
                      <span className="text-slate-300">Logic Booting (استدعاء الكود وقراءة eMMC/UFS)</span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 bg-slate-900 rounded-lg border border-slate-800 text-xs">
                      <span className="font-mono text-emerald-400 font-bold">1.00A - 2.30A</span>
                      <span className="text-slate-300">إقلاع الواجهة وإضاءة الشاشة</span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 bg-slate-900 rounded-lg border border-slate-800 text-xs">
                      <span className="font-mono text-slate-400 font-bold">&lt; 0.010 A</span>
                      <span className="text-slate-300">Sleep Mode (مرحلة السكون والخمول)</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Footer Navigation Buttons */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-800">
          <button
            onClick={onNavigatePrev}
            disabled={!onNavigatePrev}
            className="flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none text-slate-200 text-xs font-semibold rounded-lg border border-slate-800 transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
            <span>الوحدة السابقة</span>
          </button>

          <button
            onClick={onNavigateNext}
            disabled={!onNavigateNext}
            className="flex items-center gap-2 px-4 py-2 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 disabled:pointer-events-none text-slate-950 text-xs font-bold rounded-lg transition-colors shadow-md shadow-cyan-600/20"
          >
            <span>الوحدة التالية</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
