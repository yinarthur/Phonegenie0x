import React from 'react';
import { 
  BookOpen, 
  Cpu, 
  Gauge, 
  Workflow, 
  Zap, 
  Wrench, 
  ShieldAlert, 
  Layers, 
  Activity, 
  Sparkles, 
  FileText,
  Radio,
  Sliders,
  Tv,
  Film
} from 'lucide-react';
import { ActiveTab, CourseModule } from '../types';

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  selectedModuleId: string;
  setSelectedModuleId: (id: string) => void;
  modules: CourseModule[];
  isOpenMobile: boolean;
  setIsOpenMobile: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  selectedModuleId,
  setSelectedModuleId,
  modules,
  isOpenMobile,
  setIsOpenMobile
}) => {
  const getModuleIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cpu': return <Cpu className="w-4 h-4" />;
      case 'Gauge': return <Gauge className="w-4 h-4" />;
      case 'Workflow': return <Workflow className="w-4 h-4" />;
      case 'Zap': return <Zap className="w-4 h-4" />;
      case 'Wrench': return <Wrench className="w-4 h-4" />;
      case 'ShieldAlert': return <ShieldAlert className="w-4 h-4" />;
      default: return <BookOpen className="w-4 h-4" />;
    }
  };

  return (
    <>
      {/* Mobile Drawer Backdrop Overlay */}
      {isOpenMobile && (
        <div 
          onClick={() => setIsOpenMobile(false)}
          className="lg:hidden fixed inset-0 z-20 bg-slate-950/80 backdrop-blur-sm transition-opacity"
        />
      )}

      <aside 
        className={`fixed lg:static inset-y-0 right-0 z-30 w-72 sm:w-80 lg:w-72 bg-slate-900 border-l border-slate-800 text-slate-300 flex flex-col transition-transform duration-300 ease-in-out shadow-2xl lg:shadow-none ${
          isOpenMobile ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'
        }`}
        dir="rtl"
      >
      <div className="p-4 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-cyan-400" />
          <h2 className="font-bold text-sm text-slate-100">فهرس الموسوعة والأدوات</h2>
        </div>
        <button 
          onClick={() => setIsOpenMobile(false)}
          className="lg:hidden text-slate-400 hover:text-slate-100 text-xs px-2 py-1 bg-slate-800 rounded"
        >
          إغلاق
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-6 custom-scrollbar">
        {/* Interactive Lab Tools Section */}
        <div>
          <div className="px-2 mb-2 text-[11px] font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5" />
            <span>المختبر التفاعلي والمحاكاة</span>
          </div>
          <div className="space-y-1">
            <button
              onClick={() => {
                setActiveTab('current-flow');
                setIsOpenMobile(false);
              }}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'current-flow'
                  ? 'bg-gradient-to-r from-cyan-900/80 to-blue-900/80 text-cyan-300 border border-cyan-700/50 shadow-sm'
                  : 'hover:bg-slate-800 text-slate-300'
              }`}
            >
              <Zap className="w-4 h-4 text-red-400" />
              <div className="text-right">
                <div className="font-semibold">تتبع تدفق التيار والمسارات</div>
                <div className="text-[10px] text-slate-400">محاكي حركة الإلكترونات والشورت حركياً</div>
              </div>
            </button>

            <button
              onClick={() => {
                setActiveTab('visual-lessons');
                setIsOpenMobile(false);
              }}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'visual-lessons'
                  ? 'bg-gradient-to-r from-cyan-900/80 to-blue-900/80 text-cyan-300 border border-cyan-700/50 shadow-sm'
                  : 'hover:bg-slate-800 text-slate-300'
              }`}
            >
              <Film className="w-4 h-4 text-cyan-400" />
              <div className="text-right">
                <div className="font-semibold">الدروس والشروحات التفاعلية</div>
                <div className="text-[10px] text-slate-400">مشاهدة خطوات الصيانة بنمط فيديو تفاعلي</div>
              </div>
            </button>

            <button
              onClick={() => {
                setActiveTab('bitmap');
                setIsOpenMobile(false);
              }}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'bitmap'
                  ? 'bg-gradient-to-r from-cyan-900/80 to-blue-900/80 text-cyan-300 border border-cyan-700/50 shadow-sm'
                  : 'hover:bg-slate-800 text-slate-300'
              }`}
            >
              <Layers className="w-4 h-4 text-cyan-400" />
              <div className="text-right">
                <div className="font-semibold">مخطط البوردة (Bitmap)</div>
                <div className="text-[10px] text-slate-400">تتبع المسارات وقراءات Borneo / ZXW</div>
              </div>
            </button>

            <button
              onClick={() => {
                setActiveTab('multimeter');
                setIsOpenMobile(false);
              }}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'multimeter'
                  ? 'bg-gradient-to-r from-cyan-900/80 to-blue-900/80 text-cyan-300 border border-cyan-700/50 shadow-sm'
                  : 'hover:bg-slate-800 text-slate-300'
              }`}
            >
              <Gauge className="w-4 h-4 text-emerald-400" />
              <div className="text-right">
                <div className="font-semibold">مختبر الملتيميتر والممانعة</div>
                <div className="text-[10px] text-slate-400">محاكي المجسات والإنحياز العكسي</div>
              </div>
            </button>

            <button
              onClick={() => {
                setActiveTab('power-supply');
                setIsOpenMobile(false);
              }}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'power-supply'
                  ? 'bg-gradient-to-r from-cyan-900/80 to-blue-900/80 text-cyan-300 border border-cyan-700/50 shadow-sm'
                  : 'hover:bg-slate-800 text-slate-300'
              }`}
            >
              <Radio className="w-4 h-4 text-amber-400" />
              <div className="text-right">
                <div className="font-semibold">محاكي الباور سبالي والتستر</div>
                <div className="text-[10px] text-slate-400">سحب التيار ومراحل الإقلاع (Booting)</div>
              </div>
            </button>

            <button
              onClick={() => {
                setActiveTab('circuits');
                setIsOpenMobile(false);
              }}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'circuits'
                  ? 'bg-gradient-to-r from-cyan-900/80 to-blue-900/80 text-cyan-300 border border-cyan-700/50 shadow-sm'
                  : 'hover:bg-slate-800 text-slate-300'
              }`}
            >
              <Sliders className="w-4 h-4 text-purple-400" />
              <div className="text-right">
                <div className="font-semibold">محاكي الدوائر (Buck & Boost)</div>
                <div className="text-[10px] text-slate-400">رسومات تفاعلية لرفع وخفض الجهد</div>
              </div>
            </button>

            <button
              onClick={() => {
                setActiveTab('diagnostic-wizard');
                setIsOpenMobile(false);
              }}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'diagnostic-wizard'
                  ? 'bg-gradient-to-r from-cyan-900/80 to-blue-900/80 text-cyan-300 border border-cyan-700/50 shadow-sm'
                  : 'hover:bg-slate-800 text-slate-300'
              }`}
            >
              <Sparkles className="w-4 h-4 text-sky-400" />
              <div className="text-right">
                <div className="font-semibold">المشخص التفاعلي للأعطال</div>
                <div className="text-[10px] text-slate-400">خطوات متسلسلة لحل الأعطال</div>
              </div>
            </button>
          </div>
        </div>

        {/* Modules Curriculum Section */}
        <div>
          <div className="px-2 mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5" />
            <span>وحدات الموسوعة التعليمية</span>
          </div>
          <div className="space-y-1">
            {modules.map((mod) => {
              const isSelected = activeTab === 'curriculum' && selectedModuleId === mod.id;
              return (
                <button
                  key={mod.id}
                  onClick={() => {
                    setActiveTab('curriculum');
                    setSelectedModuleId(mod.id);
                    setIsOpenMobile(false);
                  }}
                  className={`w-full flex items-start gap-2.5 p-2.5 rounded-lg text-right text-xs transition-all ${
                    isSelected
                      ? 'bg-cyan-950 text-cyan-200 border-r-4 border-cyan-500 font-semibold shadow-inner'
                      : 'hover:bg-slate-800/80 text-slate-300'
                  }`}
                >
                  <div className={`mt-0.5 p-1 rounded-md ${isSelected ? 'bg-cyan-900 text-cyan-300' : 'bg-slate-800 text-slate-400'}`}>
                    {getModuleIcon(mod.iconName)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="truncate font-medium text-slate-200">
                      الوحدة {mod.moduleNumber}: {mod.titleAr.split(':')[1] || mod.titleAr}
                    </div>
                    <div className="text-[10px] text-slate-400 truncate mt-0.5">
                      {mod.descriptionAr}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="p-3 border-t border-slate-800 bg-slate-950/60 text-[11px] text-slate-400 text-center">
        <span>المستند المعتمد لتشخيص وصيانة البوردة</span>
        <div className="text-[10px] text-cyan-500 font-mono mt-0.5">Version 2026.1 • Field Master</div>
      </div>
    </aside>
    </>
  );
};
