export interface Club {
  id: string;
  name: string;
  shortName: string;
  category: string;
  lead: string;
  coLead?: string;
  description: string;
  whatsappLink: string;
  whatsappDisplayUrl: string;
  meetingSchedule: string;
  meetingFormat: string;
  tags: string[];
  logoType: 'gdg' | 'innovation' | 'indabax' | 'python' | 'wordpress';
  accentColor: string;
  memberCount: number;
  upcomingEvent: string;
  curriculumHighlights: string[];
}

export interface HeroSlide {
  id: number;
  title: string;
  highlightText: string;
  subtitle: string;
  image: string;
  badge: string;
  alt: string;
}

export type ViewStateMode = 'state1_base' | 'state2_transition' | 'state3_whatsapp' | 'live_interactive';

export type DisplayFrameMode = 'web' | 'monitor_desk';
