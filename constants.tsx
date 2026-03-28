
import React from 'react';
import { IndianHoliday } from './types';

export const INDIAN_HOLIDAYS: IndianHoliday[] = [
  { date: '2024-01-26', name: 'Republic Day', type: 'National' },
  { date: '2024-03-25', name: 'Holi', type: 'Festival' },
  { date: '2024-04-11', name: 'Eid-ul-Fitr', type: 'Festival' },
  { date: '2024-08-15', name: 'Independence Day', type: 'National' },
  { date: '2024-08-19', name: 'Raksha Bandhan', type: 'Festival' },
  { date: '2024-10-02', name: 'Gandhi Jayanti', type: 'National' },
  { date: '2024-10-12', name: 'Dussehra', type: 'Festival' },
  { date: '2024-10-31', name: 'Diwali', type: 'Festival' },
  { date: '2025-01-26', name: 'Republic Day', type: 'National' },
  { date: '2025-03-14', name: 'Holi', type: 'Festival' },
  { date: '2025-08-15', name: 'Independence Day', type: 'National' },
  { date: '2025-10-20', name: 'Diwali', type: 'Festival' }
];

export const APP_LOGOS: Record<string, string> = {
  ZOOM: 'https://upload.wikimedia.org/wikipedia/commons/9/94/Zoom_Communications_Logo.svg',
  GOOGLE_MEET: 'https://upload.wikimedia.org/wikipedia/commons/9/9b/Google_Meet_icon_%282020%29.svg',
  TEAMS: 'https://upload.wikimedia.org/wikipedia/commons/c/c9/Microsoft_Office_Teams_%282018%E2%80%93present%29.svg',
  PHONE: 'https://upload.wikimedia.org/wikipedia/commons/0/03/White_phone_icon.svg'
};
