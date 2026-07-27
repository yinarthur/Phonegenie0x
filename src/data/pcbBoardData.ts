import { PCBComponent, PCBNet } from '../types';

export const pcbNets: PCBNet[] = [
  {
    id: 'net-vbus',
    name: 'VBUS_5V',
    color: '#ef4444', // Red
    diodeValue: 520,
    voltage: 5.0,
    descriptionAr: 'مسار جهد الشحن الرئيسي القادم من منفذ الشحن عبر كابل B2B إلى آيسي الشحن لحماية OVP.'
  },
  {
    id: 'net-vph',
    name: 'VPH_PWR / VSYS',
    color: '#f97316', // Orange
    diodeValue: 410,
    voltage: 4.2,
    descriptionAr: 'مسار الطاقة الرئيسي المتولد من آيسي الشحن لتغذية اللوحة بالكامل (PMIC, Audio, RF, Display).'
  },
  {
    id: 'net-vbat',
    name: 'VBAT_4.2V',
    color: '#eab308', // Yellow
    diodeValue: 450,
    voltage: 3.8,
    descriptionAr: 'مسار جهد البطارية المباشر الواصل بين كونكتور البطارية وآيسي الشحن.'
  },
  {
    id: 'net-buck',
    name: 'BUCK_VDD_CPU',
    color: '#10b981', // Green
    diodeValue: 280,
    voltage: 0.9,
    descriptionAr: 'مسار خفض الجهد والتيار العالي الصادر من ملفات الباك حول PMIC لتغذية أنوية المعالج.'
  },
  {
    id: 'net-i2c-scl',
    name: 'I2C_SCL_1.8V',
    color: '#06b6d4', // Cyan
    diodeValue: 610,
    voltage: 1.8,
    descriptionAr: 'خط ساعة التخاطب التسلسلي المربوط بمقاومة رفع (Pull-Up Resistor) إلى 1.8V.'
  },
  {
    id: 'net-i2c-sda',
    name: 'I2C_SDA_1.8V',
    color: '#3b82f6', // Blue
    diodeValue: 615,
    voltage: 1.8,
    descriptionAr: 'خط بيانات التخاطب التسلسلي للتحكم بالحساسات والشاشة وآيسي الشحن.'
  },
  {
    id: 'net-boost-led',
    name: 'BOOST_LED_25V',
    color: '#a855f7', // Purple
    diodeValue: 680,
    voltage: 24.5,
    descriptionAr: 'مسار رفع الجهد الخاص بإضاءة الشاشة الصادر من دائرة البوست دايود وملف الرفع.'
  },
  {
    id: 'net-bat-thm',
    name: 'BAT_THM_NTC',
    color: '#ec4899', // Pink
    diodeValue: 580,
    voltage: 1.2,
    descriptionAr: 'مسار الثيرمستور لمراقبة درجة حرارة البطارية وحمايتها أثناء الشحن.'
  },
  {
    id: 'net-gnd',
    name: 'GND (Ground)',
    color: '#64748b', // Slate Grey
    diodeValue: 0,
    voltage: 0,
    descriptionAr: 'الأرضي العام للوحة الأم (0.000V / 000Ω صوت جرس).'
  }
];

export const pcbComponents: PCBComponent[] = [
  // FRONT SIDE
  {
    id: 'comp-j100',
    name: 'Type-C USB Connector',
    type: 'Connector',
    label: 'J100',
    side: 'front',
    x: 50,
    y: 88,
    netName: 'VBUS_5V',
    diodeValue: 520,
    voltage: 5.0,
    descriptionAr: 'كونكتور منفذ الشحن السفلي (5V VBUS + CC1/CC2 + D+/D-)',
    connectedTo: ['comp-c101', 'comp-u101']
  },
  {
    id: 'comp-c101',
    name: 'VBUS Filter Capacitor',
    type: 'Capacitor',
    label: 'C101',
    side: 'front',
    x: 48,
    y: 78,
    netName: 'VBUS_5V',
    diodeValue: 520,
    voltage: 5.0,
    descriptionAr: 'مكثف تنقية وتنعيم على مسار VBUS الشحن المباشر (توازي)',
    connectedTo: ['comp-j100', 'comp-u101']
  },
  {
    id: 'comp-u101',
    name: 'OVP IC (Over-Voltage Protection)',
    type: 'IC',
    label: 'U101',
    side: 'front',
    x: 52,
    y: 70,
    netName: 'VBUS_5V',
    diodeValue: 515,
    voltage: 5.0,
    descriptionAr: 'آيسي حماية الارتفاع المفاجئ للفولتية (OVP) يفصل إذا تجاوز الفولت 5.8V',
    connectedTo: ['comp-c101', 'comp-u200']
  },
  {
    id: 'comp-u200',
    name: 'PMIF / Main Charger IC',
    type: 'IC',
    label: 'U200',
    side: 'front',
    x: 35,
    y: 52,
    netName: 'VPH_PWR / VSYS',
    diodeValue: 410,
    voltage: 4.2,
    descriptionAr: 'آيسي الشحن الرئيسي المسؤول عن تحويل VBUS إلى VPH_PWR وشحن البطارية',
    connectedTo: ['comp-l201', 'comp-c202', 'comp-u300']
  },
  {
    id: 'comp-l201',
    name: 'VPH Power Coil',
    type: 'Inductor',
    label: 'L201',
    side: 'front',
    x: 30,
    y: 45,
    netName: 'VPH_PWR / VSYS',
    diodeValue: 410,
    voltage: 4.2,
    descriptionAr: 'ملف توليد مسار الطاقة الرئيسي VPH_PWR الصادر من آيسي الشحن',
    connectedTo: ['comp-u200', 'comp-c202']
  },
  {
    id: 'comp-c202',
    name: 'VPH Tank Capacitor',
    type: 'Capacitor',
    label: 'C202',
    side: 'front',
    x: 28,
    y: 55,
    netName: 'VPH_PWR / VSYS',
    diodeValue: 410,
    voltage: 4.2,
    descriptionAr: 'مكثف توازي ضخم لتنعيم فولتية VPH_PWR (من الشائع أن يعمل شورت)',
    connectedTo: ['comp-l201', 'comp-u300']
  },
  {
    id: 'comp-j300',
    name: 'Battery Connector (B2B)',
    type: 'Connector',
    label: 'J300',
    side: 'front',
    x: 75,
    y: 82,
    netName: 'VBAT_4.2V',
    diodeValue: 450,
    voltage: 3.8,
    descriptionAr: 'كونكتور البطارية الرئيسي (VBAT, GND, BAT_THM, BAT_ID)',
    connectedTo: ['comp-r301', 'comp-u200']
  },
  {
    id: 'comp-r301',
    name: 'BAT_THM Thermal Resistor',
    type: 'Resistor',
    label: 'R301',
    side: 'front',
    x: 70,
    y: 75,
    netName: 'BAT_THM_NTC',
    diodeValue: 580,
    voltage: 1.2,
    descriptionAr: 'مقاومة حرارية NTC 10Kمربوطة بكونكتور البطارية لمراقبة السخونة',
    connectedTo: ['comp-j300']
  },
  {
    id: 'comp-u300',
    name: 'PMIC (Main Power IC)',
    type: 'IC',
    label: 'U300',
    side: 'front',
    x: 45,
    y: 35,
    netName: 'BUCK_VDD_CPU',
    diodeValue: 280,
    voltage: 0.9,
    descriptionAr: 'آيسي الطاقة الرئيسي المسؤول عن إخراج خطوط Buck و LDO للمعالج والذاكرة',
    connectedTo: ['comp-l301', 'comp-l302', 'comp-u400']
  },
  {
    id: 'comp-l301',
    name: 'CPU Buck Coil 1',
    type: 'Inductor',
    label: 'L301',
    side: 'front',
    x: 52,
    y: 28,
    netName: 'BUCK_VDD_CPU',
    diodeValue: 280,
    voltage: 0.9,
    descriptionAr: 'ملف Buck ضخم لتغذية أنوية المعالج السريعة (تيار عالٍ 3A+)',
    connectedTo: ['comp-u300', 'comp-u400']
  },
  {
    id: 'comp-l302',
    name: 'GPU Buck Coil 2',
    type: 'Inductor',
    label: 'L302',
    side: 'front',
    x: 38,
    y: 28,
    netName: 'BUCK_VDD_CPU',
    diodeValue: 290,
    voltage: 1.1,
    descriptionAr: 'ملف Buck لتغذية كارت الشاشة المعالج الرسومي (GPU)',
    connectedTo: ['comp-u300']
  },
  {
    id: 'comp-u400',
    name: 'CPU Application Processor (AP)',
    type: 'IC',
    label: 'U400',
    side: 'front',
    x: 50,
    y: 15,
    netName: 'BUCK_VDD_CPU',
    diodeValue: 280,
    voltage: 0.9,
    descriptionAr: 'المعالج الرئيسي (System on Chip - SoC)',
    connectedTo: ['comp-l301', 'comp-u500']
  },

  // BACK SIDE
  {
    id: 'comp-u500',
    name: 'UFS / eMMC Storage Chip',
    type: 'IC',
    label: 'U500',
    side: 'back',
    x: 50,
    y: 18,
    netName: 'I2C_SDA_1.8V',
    diodeValue: 615,
    voltage: 1.8,
    descriptionAr: 'ذاكرة التخزين الدائمة والنظام (UFS / eMMC)',
    connectedTo: ['comp-u400']
  },
  {
    id: 'comp-r601',
    name: 'I2C SCL Pull-Up Resistor',
    type: 'Resistor',
    label: 'R601',
    side: 'back',
    x: 25,
    y: 40,
    netName: 'I2C_SCL_1.8V',
    diodeValue: 610,
    voltage: 1.8,
    descriptionAr: 'مقاومة رفع 2.2K على مسار ساعة التخاطب I2C SCL',
    connectedTo: ['comp-r602']
  },
  {
    id: 'comp-r602',
    name: 'I2C SDA Pull-Up Resistor',
    type: 'Resistor',
    label: 'R602',
    side: 'back',
    x: 28,
    y: 42,
    netName: 'I2C_SDA_1.8V',
    diodeValue: 615,
    voltage: 1.8,
    descriptionAr: 'مقاومة رفع 2.2K على مسار بيانات التخاطب I2C SDA',
    connectedTo: ['comp-r601']
  },
  {
    id: 'comp-u700',
    name: 'Display Backlight Driver IC',
    type: 'IC',
    label: 'U700',
    side: 'back',
    x: 72,
    y: 48,
    netName: 'BOOST_LED_25V',
    diodeValue: 680,
    voltage: 24.5,
    descriptionAr: 'آيسي إضاءة الشاشة المسؤول عن دائرة الرفع (Boost Circuit)',
    connectedTo: ['comp-l701', 'comp-d701']
  },
  {
    id: 'comp-l701',
    name: 'Backlight Boost Coil',
    type: 'Inductor',
    label: 'L701',
    side: 'back',
    x: 68,
    y: 55,
    netName: 'BOOST_LED_25V',
    diodeValue: 680,
    voltage: 24.5,
    descriptionAr: 'ملف الرفع لدائرة إضاءة الشاشة (يحول 3.8V إلى 25V)',
    connectedTo: ['comp-u700', 'comp-d701']
  },
  {
    id: 'comp-d701',
    name: 'Schottky Boost Diode',
    type: 'Diode',
    label: 'D701',
    side: 'back',
    x: 76,
    y: 56,
    netName: 'BOOST_LED_25V',
    diodeValue: 680,
    voltage: 24.5,
    descriptionAr: 'دايود شوكي يمنع عودة الفولت العالي (25V) لدائرة الطاقة',
    connectedTo: ['comp-u700', 'comp-l701']
  },
  {
    id: 'comp-j800',
    name: 'Display / Touch FPC Connector',
    type: 'Connector',
    label: 'J800',
    side: 'back',
    x: 75,
    y: 75,
    netName: 'BOOST_LED_25V',
    diodeValue: 680,
    voltage: 24.5,
    descriptionAr: 'كونكتور فلاتة الشاشة واللمس (MIPI Lines + VDD + Backlight Anode)',
    connectedTo: ['comp-d701']
  },
  {
    id: 'comp-gnd1',
    name: 'Shielding Ground Pad 1',
    type: 'TestPoint',
    label: 'GND_PAD1',
    side: 'front',
    x: 15,
    y: 15,
    netName: 'GND (Ground)',
    diodeValue: 0,
    voltage: 0,
    descriptionAr: 'نقطة أرضي هيكل الصاج العازل (GND Test Point - 0.000V)',
    connectedTo: [],
    isGnd: true
  },
  {
    id: 'comp-gnd2',
    name: 'Shielding Ground Pad 2',
    type: 'TestPoint',
    label: 'GND_PAD2',
    side: 'back',
    x: 15,
    y: 85,
    netName: 'GND (Ground)',
    diodeValue: 0,
    voltage: 0,
    descriptionAr: 'نقطة أرضي الهيكل الصفيحي الخلفي (GND Test Point - 0.000V)',
    connectedTo: [],
    isGnd: true
  }
];
