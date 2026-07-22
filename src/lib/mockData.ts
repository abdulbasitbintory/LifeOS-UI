// mock data generators 
export const generateEnergyData = () => {
  const hours = [];
  for (let i = 0; i < 24; i++) {
    // realistic pattern: low at night, peak morning & afternoon
    const base = Math.sin(((i - 6) / 24) * Math.PI * 2) * 30 + 50;
    const afternoonDip = i >= 13 && i <= 15 ? -15 : 0;
    const energy = Math.max(5, Math.min(100, base + afternoonDip + (Math.random() * 10 - 5)));
    hours.push({
      hour: `${i.toString().padStart(2, '0')}:00`,
      energy: Math.round(energy),
      complexity: i >= 9 && i <= 11 ? 'deep' : i >= 14 && i <= 16 ? 'deep' : 'shallow',
    });
  }
  return hours;
};

export const generateContextSwitchData = () => [
  { time: '09:00', project: 'Life Analytics', friction: 'low' },
  { time: '09:45', project: 'Email', friction: 'medium' },
  { time: '10:00', project: 'Life Analytics', friction: 'low' },
  { time: '11:30', project: 'Meeting', friction: 'high' },
  { time: '12:00', project: 'Life Analytics', friction: 'medium' },
  { time: '13:30', project: 'Code Review', friction: 'low' },
  { time: '14:15', project: 'Life Analytics', friction: 'low' },
  { time: '15:00', project: 'Slack', friction: 'high' },
  { time: '15:15', project: 'Life Analytics', friction: 'medium' },
];

export const generateLifeBalanceData = () => ({
  mental: { score: 72, hours: 6.5, trend: [65, 68, 70, 72, 69, 74, 72] },
  physical: { score: 58, hours: 1.5, trend: [50, 55, 52, 58, 60, 55, 58] },
  spiritual: { score: 45, hours: 0.5, trend: [40, 42, 38, 45, 48, 44, 45] },
});

export const generateWeeklyLocationData = () => [
  { day: 'Mon', work: 8, home: 10, gym: 1, social: 2, spiritual: 0.5 },
  { day: 'Tue', work: 9, home: 9, gym: 1.5, social: 1, spiritual: 0 },
  { day: 'Wed', work: 7, home: 11, gym: 0, social: 3, spiritual: 1 },
  { day: 'Thu', work: 8.5, home: 9.5, gym: 1, social: 1.5, spiritual: 0.5 },
  { day: 'Fri', work: 6, home: 10, gym: 1, social: 4, spiritual: 1 },
  { day: 'Sat', work: 0, home: 12, gym: 2, social: 6, spiritual: 2 },
  { day: 'Sun', work: 0, home: 14, gym: 1, social: 3, spiritual: 4 },
];

export const locationColors: Record<string, string> = {
  work: 'hsl(190, 95%, 55%)',
  home: 'hsl(270, 76%, 60%)',
  gym: 'hsl(38, 92%, 55%)',
  social: 'hsl(150, 60%, 50%)',
  spiritual: 'hsl(320, 70%, 60%)',
};

export const locationIcons: Record<string, string> = {
  work: '1.',
  home: '2.',
  gym: '3.',
  social: '4.',
  spiritual: '5.',
};
