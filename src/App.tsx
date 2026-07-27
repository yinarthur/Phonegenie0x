/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { ModuleView } from './components/ModuleView';
import { InteractiveBitmapViewer } from './components/InteractiveBitmapViewer';
import { MultimeterSimulator } from './components/MultimeterSimulator';
import { PowerSupplySimulator } from './components/PowerSupplySimulator';
import { CircuitSimulators } from './components/CircuitSimulators';
import { DiagnosticWizard } from './components/DiagnosticWizard';
import { CurrentFlowAnimator } from './components/CurrentFlowAnimator';
import { VisualLessonPlayer } from './components/VisualLessonPlayer';
import { QuickReferenceModal } from './components/QuickReferenceModal';
import { courseModules } from './data/curriculumData';
import { ActiveTab, PCBComponent } from './types';
import { Menu } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('curriculum');
  const [selectedModuleId, setSelectedModuleId] = useState<string>(courseModules[0].id);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isQuickRefOpen, setIsQuickRefOpen] = useState<boolean>(false);
  const [isOpenMobileSidebar, setIsOpenMobileSidebar] = useState<boolean>(false);
  const [selectedComponentForMultimeter, setSelectedComponentForMultimeter] = useState<PCBComponent | undefined>(undefined);

  // Find current active course module
  const currentModuleIndex = courseModules.findIndex(m => m.id === selectedModuleId);
  const currentModule = courseModules[currentModuleIndex] || courseModules[0];

  const handleNavigateNext = () => {
    if (currentModuleIndex < courseModules.length - 1) {
      setSelectedModuleId(courseModules[currentModuleIndex + 1].id);
    }
  };

  const handleNavigatePrev = () => {
    if (currentModuleIndex > 0) {
      setSelectedModuleId(courseModules[currentModuleIndex - 1].id);
    }
  };

  const handleSelectComponentForMultimeter = (comp: PCBComponent) => {
    setSelectedComponentForMultimeter(comp);
    setActiveTab('multimeter');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans antialiased selection:bg-cyan-500 selection:text-slate-950" dir="rtl">
      
      {/* Top Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        onOpenQuickRef={() => setIsQuickRefOpen(true)}
        onToggleMobileSidebar={() => setIsOpenMobileSidebar(!isOpenMobileSidebar)}
      />

      {/* Main Body Layout with Sidebar */}
      <div className="flex-1 flex overflow-hidden relative">
        
        {/* Sidebar Navigation */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          selectedModuleId={selectedModuleId}
          setSelectedModuleId={setSelectedModuleId}
          modules={courseModules}
          isOpenMobile={isOpenMobileSidebar}
          setIsOpenMobile={setIsOpenMobileSidebar}
        />

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col overflow-hidden bg-slate-950">
          {activeTab === 'curriculum' && (
            <ModuleView
              module={currentModule}
              onNavigateNext={currentModuleIndex < courseModules.length - 1 ? handleNavigateNext : undefined}
              onNavigatePrev={currentModuleIndex > 0 ? handleNavigatePrev : undefined}
              setActiveTab={setActiveTab}
            />
          )}

          {activeTab === 'bitmap' && (
            <InteractiveBitmapViewer
              onSelectComponentForMultimeter={handleSelectComponentForMultimeter}
            />
          )}

          {activeTab === 'multimeter' && (
            <MultimeterSimulator
              initialComponent={selectedComponentForMultimeter}
            />
          )}

          {activeTab === 'power-supply' && (
            <PowerSupplySimulator />
          )}

          {activeTab === 'circuits' && (
            <CircuitSimulators />
          )}

          {activeTab === 'diagnostic-wizard' && (
            <DiagnosticWizard />
          )}

          {activeTab === 'current-flow' && (
            <CurrentFlowAnimator />
          )}

          {activeTab === 'visual-lessons' && (
            <VisualLessonPlayer />
          )}
        </main>
      </div>

      {/* Quick Reference Modal */}
      <QuickReferenceModal
        isOpen={isQuickRefOpen}
        onClose={() => setIsQuickRefOpen(false)}
      />

    </div>
  );
}
