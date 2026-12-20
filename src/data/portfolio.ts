// Student portfolio content
export const profile = {
  name: 'Ethan Fortin',
  initials: 'EJF',
  role: 'Student',
  focus: 'Electrical Engineering',
  school: 'University of Vermont',
  location: 'Barre, VT',
  image: '1790703468530.jpg',
  resume: 'resume.pdf',
  github: 'https://github.com/efortin1',
  intro: 'I’m a first-year student at the University of Vermont studying Electrical Engineering. This is where I share the projects I’ve built, the ideas I’m studying, and what I’m learning along the way.',
  bio: [
    'I’m pursuing a B.S. in Electrical Engineering at the University of Vermont, with an expected graduation in May 2030. I previously attended Norwich University’s Early College Program.',
    'My experience includes circuit analysis, SPICE simulation, microcontroller programming, and documenting laboratory results. I’m a Patrick Family Scholar and have earned Dean’s List recognition.'
  ]
};
export type Project = {
  slug: string; title: string; summary: string; status: 'Finished' | 'In progress' | 'Past';
  category: string; year: string; color: 'coral' | 'teal' | 'violet';
  description: string; tools: string[]; repository?: string; demo?: string; image?: string;
};
export const projects: Project[] = [
  {
    slug: 'analog-calculator', title: 'Analog Calculator', status: 'Finished',
    category: 'Analog circuits', year: 'Fall 2026', color: 'coral',
    summary: 'Designed and simulated a four-function analog calculator with a Python backend and web interface.',
    description: 'For UVM’s EE 2125 course, I developed op-amp summing and differential amplifiers, a diode-based log/antilog multiplier, and a feedback-loop divider using ngspice and KiCad. A Python backend generated netlists, ran simulations, and flagged overflow and division by zero. I compared results with Python reference calculations across more than 12 test cases, plotted errors by operation, and built an HTML/JavaScript interface to display netlists and raw SPICE output.',
    tools: ['ngspice', 'KiCad', 'Python', 'HTML', 'JavaScript', 'Op-amps']
  },
  {
    slug: 'circuit-verification-lab', title: 'Circuit Analysis and Verification Laboratory', status: 'Finished',
    category: 'Laboratory', year: 'Fall 2026', color: 'teal',
    summary: 'Verified multi-loop DC circuit behavior through analysis, simulation, and physical measurements.',
    description: 'In UVM’s EE 2125 laboratory, I solved multi-loop DC circuits using KVL, KCL, and node-voltage analysis. I compared analytical results with LTspice simulations and digital multimeter measurements, then documented the findings.',
    tools: ['LTspice', 'Digital multimeter', 'KVL', 'KCL', 'Node-voltage analysis']
  },
  {
    slug: 'automated-plant-waterer', title: 'Automated Plant Waterer', status: 'In progress',
    category: 'Personal project', year: 'May 2026–present', color: 'violet',
    summary: 'Built an Arduino irrigation system that automatically runs a watering pump on a timer.',
    description: 'I assembled an irrigation system using an Arduino, a relay-driven pump, and a power supply. A C++ timing loop controls automatic watering.',
    tools: ['Arduino', 'C++', 'Relay', 'Pump']
  },
  {
    slug: 'aero-cooling-control', title: 'AERO Motor Cooling Control', status: 'In progress',
    category: 'Student organization', year: 'Sep 2026–present', color: 'teal',
    summary: 'Reviewing embedded C++ cooling-loop logic with UVM’s Alternative Energy Racing Organization.',
    description: 'Alongside a senior team member, I review ESP32 motor cooling control code for an electric racecar and analyze cooling-pump logic to develop my embedded programming and hardware-software integration skills.',
    tools: ['ESP32', 'C++', 'Embedded systems']
  }
];
// Interests inferred from the coursework, projects, and experience on the résumé.
export const interests = [
  { title: 'Analog & circuit design', description: 'Exploring op-amp circuits, DC analysis, and how simulation and measurements verify circuit behavior.' },
  { title: 'Embedded systems', description: 'Building skills in Arduino, ESP32, and C++ through automated irrigation and electric racecar cooling controls.' },
  { title: 'Circuit simulation', description: 'Using LTspice, ngspice, and KiCad to model circuits and compare simulated results with calculations.' },
  { title: 'Engineering programming', description: 'Applying Python and web interfaces to circuit simulation, test automation, and presenting results.' }
];
