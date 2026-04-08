// Month themes with gradient + hero image configuration
export interface MonthTheme {
  accentColor: string;       // main blue-like color
  accentDark: string;        // darker shade of accent
  textOnAccent: string;
  image: string;
  mood: string;
}

export const MONTH_THEMES: MonthTheme[] = [
  {
    accentColor: '#1da8d4',
    accentDark: '#1588a8',
    textOnAccent: '#ffffff',
    image: 'https://images.unsplash.com/photo-1476820865390-c52aeebb9891?w=900&q=85',
    mood: 'Winter Solitude',
  },
  {
    accentColor: '#e85d8a',
    accentDark: '#c1406b',
    textOnAccent: '#ffffff',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=900&q=85',
    mood: 'Valentine Bloom',
  },
  {
    accentColor: '#34b87a',
    accentDark: '#21906d',
    textOnAccent: '#ffffff',
    image: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=900&q=85',
    mood: 'Spring Awakening',
  },
  {
    accentColor: '#0891b2',
    accentDark: '#0e7490',
    textOnAccent: '#ffffff',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900&q=85',
    mood: 'Spring Forest',
  },
  {
    accentColor: '#38b26a',
    accentDark: '#248952',
    textOnAccent: '#ffffff',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=900&q=85',
    mood: 'Mountain Lake',
  },
  {
    accentColor: '#f5a623',
    accentDark: '#c97f12',
    textOnAccent: '#ffffff',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&q=85',
    mood: 'Golden Summer',
  },
  {
    accentColor: '#1da8d4',
    accentDark: '#1588a8',
    textOnAccent: '#ffffff',
    image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=900&q=85',
    mood: 'Ocean Breeze',
  },
  {
    accentColor: '#7c63e8',
    accentDark: '#5d47c1',
    textOnAccent: '#ffffff',
    image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=900&q=85',
    mood: 'Twilight Dreams',
  },
  {
    accentColor: '#f07c23',
    accentDark: '#c75f10',
    textOnAccent: '#ffffff',
    image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=900&q=85',
    mood: 'Harvest Gold',
  },
  {
    accentColor: '#e05252',
    accentDark: '#b83434',
    textOnAccent: '#ffffff',
    image: 'https://images.unsplash.com/photo-1508765341673-bb3792f91e2c?w=900&q=85',
    mood: 'Autumn Fire',
  },
  {
    accentColor: '#6b9dbd',
    accentDark: '#4d7d9e',
    textOnAccent: '#ffffff',
    image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=900&q=85',
    mood: 'November Mist',
  },
  {
    accentColor: '#4a90d9',
    accentDark: '#2d6fb3',
    textOnAccent: '#ffffff',
    image: 'https://images.unsplash.com/photo-1418985991508-e47386d96a71?w=900&q=85',
    mood: 'Winter Magic',
  },
];

export interface Holiday {
  month: number;
  day: number;
  name: string;
  type: 'federal' | 'cultural' | 'observance';
}

export const HOLIDAYS: Holiday[] = [
  { month: 0, day: 1, name: "New Year's Day", type: 'federal' },
  { month: 1, day: 14, name: "Valentine's Day", type: 'cultural' },
  { month: 2, day: 17, name: "St. Patrick's Day", type: 'cultural' },
  { month: 3, day: 22, name: 'Earth Day', type: 'observance' },
  { month: 5, day: 19, name: 'Juneteenth', type: 'federal' },
  { month: 6, day: 4, name: 'Independence Day', type: 'federal' },
  { month: 9, day: 31, name: 'Halloween', type: 'cultural' },
  { month: 10, day: 11, name: 'Veterans Day', type: 'federal' },
  { month: 11, day: 25, name: 'Christmas', type: 'federal' },
  { month: 11, day: 31, name: "New Year's Eve", type: 'observance' },
];

// Week starts Monday (MON = 0 index in display)
export const DAYS_OF_WEEK = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
