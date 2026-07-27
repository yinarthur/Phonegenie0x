import React from 'react';
import { FileText, X, Search, CheckCircle2, Zap, Info } from 'lucide-react';

interface QuickReferenceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const QuickReferenceModal: React.FC<QuickReferenceModalProps> = ({
  isOpen,
  onClose
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto" dir="rtl">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl text-slate-100 overflow-hidden">
        
        {/* Modal Header */}
        <div className="p-4 bg-slate-850 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-cyan-400" />
            <h3 className="font-bold text-sm text-slate-100">دليل القراءات والمصطلحات السريع (Field Cheat-Sheet)</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs">
          
          {/* Diode Values Table */}
          <div className="space-y-2">
            <h4 className="font-bold text-cyan-300 text-sm flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>جدول الممانعات القياسي (Diode Mode Reverse Bias)</span>
            </h4>
            <div className="border border-slate-800 rounded-xl overflow-hidden bg-slate-950">
              <table className="w-full text-right">
                <thead className="bg-slate-900 text-cyan-400 border-b border-slate-800">
                  <tr>
                    <th className="p-2.5">نطاق القراءة</th>
                    <th className="p-2.5">التشخيص التقني</th>
                    <th className="p-2.5">التصرف المطلوب</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-300 font-mono">
                  <tr>
                    <td className="p-2.5 font-bold text-emerald-400">300 - 700 mV</td>
                    <td className="p-2.5">مسار سليم وموصول بالآيسي</td>
                    <td className="p-2.5">استكمل باقي الفحوصات</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold text-red-400">0.000 V / 0Ω</td>
                    <td className="p-2.5">شورت صريح للأرضي (Short)</td>
                    <td className="p-2.5">افحص مكثفات التوازي وحقن فولتية</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold text-amber-400">150 - 300 mV</td>
                    <td className="p-2.5">تسريب / شورت جزئي (Leakage)</td>
                    <td className="p-2.5">افحص تسريب آيسيات ومكثفات التوازي</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold text-slate-400">Open Load (OL)</td>
                    <td className="p-2.5">قطع بالمسار / عدم تركيب الآيسي</td>
                    <td className="p-2.5">تتبع مسار التوالي والفيوزات</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Key Voltage Rails */}
          <div className="space-y-2">
            <h4 className="font-bold text-cyan-300 text-sm flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>الجهود التشغيلية الأساسية (Main Voltage Rails)</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono">
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                <div className="text-cyan-400 font-bold">VBUS</div>
                <div className="text-slate-300">5.0V DC (جهد منفذ الشحن)</div>
              </div>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                <div className="text-amber-400 font-bold">VBAT</div>
                <div className="text-slate-300">3.7V - 4.2V DC (جهد البطارية)</div>
              </div>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                <div className="text-orange-400 font-bold">VPH_PWR / VSYS</div>
                <div className="text-slate-300">3.0V - 4.3V DC (خط الطاقة الرئيسي)</div>
              </div>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                <div className="text-purple-400 font-bold">BOOST_LED</div>
                <div className="text-slate-300">15.0V - 25.0V DC (جهد الإضاءة)</div>
              </div>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-850 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold transition-colors"
          >
            إغلاق المرجع
          </button>
        </div>

      </div>
    </div>
  );
};
