export const skills = [
  { title: 'Programming', items: ['Python', 'C · Basics', 'Java · Basics', 'JavaScript · Basics'] },
  { title: 'Frontend', items: ['HTML', 'CSS', 'React.js', 'Vite', 'Tailwind CSS'] },
  { title: 'Databases', items: ['SQL', 'MySQL', 'SQLite'] },
  { title: 'Cloud & Infrastructure', items: ['AWS · S3', 'Amazon Cognito', 'Docker', 'Linux Fundamentals', 'Zabbix'] },
  { title: 'Development Tools', items: ['GitHub', 'VS Code'] },
]

export const projects = [
  {
    number: '01', name: 'SnapCloud', category: 'CLOUD STORAGE',
    description: 'A Google Drive-inspired cloud storage application built with AWS, featuring cloud file storage through Amazon S3 and user authentication with Amazon Cognito.',
    stack: ['Amazon S3', 'Amazon Cognito', 'AWS', 'Cloud Storage'],
    visual: 'cloud', accent: 'blue'
  },
  {
    number: '02', name: 'MockMate', category: 'AI INTERVIEW PREPARATION',
    description: 'An interactive interview-preparation application built with React, Vite and Tailwind CSS, using browser-based speech features to support a mock interview experience.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Browser Speech Features'],
    visual: 'mock', accent: 'violet'
  },
  {
    number: '03', name: 'DHMS', category: 'DEVICE MONITORING',
    description: 'A device-monitoring proof of concept using Zabbix and Docker to monitor device availability and configure triggers for offline detection. Training: Efftronics.',
    stack: ['Zabbix', 'Docker', 'Monitoring', 'Linux'],
    visual: 'monitor', accent: 'mint'
  },
  {
    number: '04', name: 'Tourism Website', category: 'WEB DEVELOPMENT',
    description: 'A responsive tourism website created with HTML, CSS and JavaScript to present travel-related information through a clean web interface.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    visual: 'travel', accent: 'orange'
  },
]

export const education = [
  { year: '2024 — PRESENT', degree: 'Bachelor of Technology', field: 'Computer Science and Engineering', institution: 'Potti Sriramulu Chalavadi Mallikarjuna Rao College', result: 'CGPA · 7.34', status: 'Final Year' },
  { year: 'OCT 2021 — JUN 2024', degree: 'Diploma', field: 'Mechanical Engineering', institution: 'Potti Sriramulu Chalavadi Mallikarjuna Rao College', result: '63%', status: 'Completed' },
  { year: 'JUNE 2021', degree: 'Secondary School Certificate', field: 'SSC', institution: 'Grace English Medium High School', result: '10.0 GPA', status: 'Completed' },
]
