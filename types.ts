export type Language = 'en' | 'zh';
export type Theme = 'light' | 'dark';

export interface DetailItem {
  text: string;
  subItems?: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  location: string;
  details: (string | DetailItem)[];
}

export interface ProjectItem {
  title: string;
  role: string;
  duration: string;
  description: (string | DetailItem)[];
  technologies: string[];
}

export interface EducationItem {
  institution: string; // 学校名称
  school?: string; // 学院或系（可选）
  degree: string; // 学位或学历
  major?: string; // 专业（可选）
  programNote?: string; // 项目说明（全英文项目等）
  gpa?: string; // GPA（可选）
  ranking?: string; // 排名信息（可选）
  dates: string; // 时间区间
  location: string; // 地点
  highlights?: string[]; // 简要亮点（奖学金等）
  honors?: string[]; // 荣誉列表
  courses?: string[]; // 代表课程
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface ContentData {
  nav: {
    about: string;
    cv: string;
  };
  profile: {
    nameZh: string;
    nameEn: string;
    title: string;
    university: string;
    location: string;
    email: string;
    phone: string;
    linkedin: string;
  };
  about: {
    title: string;
    bio: string[];
  };
  internship: {
    title: string;
    items: ExperienceItem[];
  };
  projects: {
    title: string;
    items: ProjectItem[];
  };
  education?: {
    title: string;
    items: EducationItem[];
  };
  skills: {
    title: string;
    categories: SkillCategory[];
  };
}