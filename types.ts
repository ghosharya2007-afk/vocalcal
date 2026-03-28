
export enum AppType {
  ZOOM = 'ZOOM',
  GOOGLE_MEET = 'GOOGLE_MEET',
  PHONE = 'PHONE',
  TEAMS = 'TEAMS',
  GENERAL = 'GENERAL'
}

export interface ScheduledMeeting {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  duration: number; // minutes
  summary: string;
  transcription: string;
  appType: AppType;
  audioUrl?: string;
  status: 'active' | 'canceled';
  phoneNumber?: string;
}

export interface Folder {
  id: string;
  name: string;
  meetingIds: string[];
}

export interface IndianHoliday {
  date: string;
  name: string;
  type: string;
}

export interface WeatherData {
  temp: number;
  condition: string;
  location: string;
}
