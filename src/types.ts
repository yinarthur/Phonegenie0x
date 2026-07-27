export type ActiveTab = 
  | 'curriculum'
  | 'bitmap'
  | 'multimeter'
  | 'power-supply'
  | 'circuits'
  | 'diagnostic-wizard'
  | 'current-flow'
  | 'visual-lessons'
  | 'quick-ref';

export interface ModuleSection {
  id: string;
  title: string;
  titleAr: string;
  subtitle?: string;
  contentAr: string;
  keyPoints?: string[];
  tableData?: {
    headers: string[];
    rows: (string | number)[][];
  };
  diagramType?: 'pcb-layers' | 'components' | 'diode-table' | 'boot-sequence' | 'charging-tree' | 'deca-methodology' | 'repair-matrix';
}

export interface CourseModule {
  id: string;
  moduleNumber: number;
  title: string;
  titleAr: string;
  descriptionAr: string;
  iconName: string;
  sections: ModuleSection[];
}

export interface PCBComponent {
  id: string;
  name: string;
  type: 'Capacitor' | 'Resistor' | 'Inductor' | 'Diode' | 'IC' | 'Connector' | 'TestPoint' | 'Fuse';
  label: string; // e.g., C201, R105, L301, U100 (PMIC)
  side: 'front' | 'back';
  x: number; // percentage coordinates 0-100
  y: number;
  netName: string;
  diodeValue: number | 'OL' | 0; // mV or OL or 0 for GND
  voltage: number; // Volts
  descriptionAr: string;
  connectedTo: string[]; // array of component IDs connected on same net
  isGnd?: boolean;
}

export interface PCBNet {
  id: string;
  name: string;
  color: string;
  diodeValue: number | 'OL' | 0;
  voltage: number;
  descriptionAr: string;
}

export interface BootStage {
  stage: string;
  stageAr: string;
  minCurrentA: number;
  maxCurrentA: number;
  descriptionAr: string;
  status: 'normal' | 'short' | 'leakage' | 'dead';
  causeAr?: string;
}

export interface FaultPreset {
  id: string;
  nameAr: string;
  symptomAr: string;
  currentDrawA: number;
  voltageV: number;
  behaviorDescriptionAr: string;
  suspectedComponents: string[];
  recommendedStepsAr: string[];
}

export interface DiagnosticStep {
  id: number;
  titleAr: string;
  actionAr: string;
  expectedResultAr: string;
  failDiagnosisAr: string;
  toolRequired: 'Visual/Microscope' | 'Multimeter (Diode)' | 'Multimeter (Voltage)' | 'DC Power Supply' | 'Oscilloscope / Protocol';
}
