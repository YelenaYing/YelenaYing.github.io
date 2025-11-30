import React from 'react';
import * as CONSTANTS from '../constants';
import NameTypewriter from './NameTypewriter';
import { MapPin, GraduationCap, Phone, Mail, Linkedin, Github } from 'lucide-react';
import { ContentData } from '../types';

// Build social links from profile content for reliability
const buildSocialLinks = (profile: ContentData['profile']) => {
  const links: { href: string; label: string; icon: React.ReactNode }[] = [];
  // Remove email and LinkedIn from bottom social icons per request
  // Optional GitHub if added to content later
  // @ts-ignore - allow github field if present in profile
  if ((profile as any).github) {
    const gh = (profile as any).github as string;
    const href = gh.startsWith('http') ? gh : `https://${gh}`;
    links.push({ href, label: 'GitHub', icon: <Github size={18} /> });
  }
  return links;
};

interface SidebarProps {
  content: ContentData['profile'];
}

const Sidebar: React.FC<SidebarProps> = ({ content }) => {
  return (
    <div className="flex flex-col items-center p-8 md:p-10 text-center h-full">
      {/* Photo with clean financial style border */}
      <div className="mb-8 relative">
        <div className="w-[167px] h-[232px] md:w-[167px] md:h-[232px] overflow-hidden rounded-xl border-4 border-white dark:border-slate-800 shadow-2xl">
          <img 
            src="/imgs/inch.jpg" 
            alt="Profile" 
            className="w-full h-full object-cover filter grayscale-[0%] hover:grayscale-0 transition-all duration-200"
          />
        </div>
        {/* Decorative circle */}
        <div className="absolute -inset-4 border border-slate-200 dark:border-slate-700 rounded-full -z-10 scale-90 animate-pulse opacity-50"></div>
      </div>

      {/* Dynamic Name */}
      <div className="mb-3 w-full">
        <NameTypewriter nameEn={content.nameEn} nameZh={content.nameZh} />
      </div>

      {/* Title */}
      <h2 className="text-gold-600 dark:text-gold-400 font-medium text-sm tracking-[0.2em] uppercase mb-8 font-sans">
        {content.title}
      </h2>

      {/* Meta Info - Vertical List */}
      <div className="space-y-4 mb-10 w-full px-7 text-left">
        <div className="flex items-center justify-start gap-3 text-slate-600 dark:text-slate-400 group w-full">
          <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full group-hover:text-navy-700 dark:group-hover:text-white transition-colors">
            <GraduationCap size={16} />
          </div>
          <span className="text-sm font-light tracking-wide text-left">{content.university}</span>
        </div>
        <div className="flex items-center justify-start gap-3 text-slate-600 dark:text-slate-400 group">
           <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full group-hover:text-navy-700 dark:group-hover:text-white transition-colors">
            <MapPin size={16} />
          </div>
          <span className="text-sm font-light tracking-wide">{content.location}</span>
        </div>
        {/* Email */}
        {content.email && (
          <div className="flex items-center justify-start gap-3 text-slate-600 dark:text-slate-400 group">
            <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full group-hover:text-navy-700 dark:group-hover:text-white transition-colors">
              <Mail size={16} />
            </div>
            <a href={`mailto:${content.email}`} className="text-sm font-light tracking-wide hover:text-navy-700 dark:hover:text-white transition-colors">
              {content.email}
            </a>
          </div>
        )}
        <div className="flex items-center justify-start gap-3 text-slate-600 dark:text-slate-400 group">
          <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full group-hover:text-navy-700 dark:group-hover:text-white transition-colors">
            <Phone size={16} />
          </div>
          <a href={`tel:${content.phone}`} className="text-sm font-light tracking-wide hover:text-navy-700 dark:hover:text-white transition-colors">
            {content.phone}
          </a>
        </div>
      </div>

      {/* Divider */}
      <div className="w-12 h-[1px] bg-slate-200 dark:bg-slate-700 mb-10"></div>

      {/* Social Icons (left-aligned) */}
      <div className="flex gap-6 mt-auto self-start px-4">
        {buildSocialLinks(content).map((link, index) => (
          <a
            key={index}
            href={link.href}
            aria-label={link.label}
            className="text-slate-400 hover:text-navy-800 dark:hover:text-white transition-all duration-300 transform hover:-translate-y-1"
          >
            {link.icon}
          </a>
        ))}
      </div>
      
      <div className="mt-8 text-[10px] text-slate-300 dark:text-slate-600 uppercase tracking-widest">
        © {new Date().getFullYear()} Yelena-Ying
      </div>
    </div>
  );
};

export default Sidebar;