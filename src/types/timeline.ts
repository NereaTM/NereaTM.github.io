export interface TimelineEntry {
  organization: string;
  role: string;
  start: string;
  end: string;
  description: string;
}

export interface TransferableSkill {
  title: string;
  description: string;
}

export interface Education {
  title: string;
  school: string;
  dates: string;
}
