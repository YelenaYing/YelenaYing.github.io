import React, { useState, useEffect } from 'react';
import { Moon, Sun, Download, Globe } from 'lucide-react';
import Background from './components/Background';
import Sidebar from './components/Sidebar';
import ContentSection from './components/ContentSection';
import { CONTENT } from './constants';
import { Language, Theme } from './types';

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>('light');
  const [lang, setLang] = useState<Language>('en');
  const [activeTab, setActiveTab] = useState<'about' | 'cv'>('about');

  const content = CONTENT[lang];

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.classList.toggle('dark');
  };

  const toggleLang = () => {
    setLang(prev => prev === 'en' ? 'zh' : 'en');
  };

  useEffect(() => {
    // Title 按语言切换
    document.title = lang === 'en'
      ? 'Yelena Ying | Personal Homepage'
      : '应琪 | 个人主页';

    // 可选：切换 favicon
    const link =
      document.querySelector<HTMLLinkElement>('link[rel="icon"]') ||
      document.createElement('link');

    link.rel = 'icon';
    link.type = 'image/svg+xml';
    link.href = lang === 'en' ? '/imgs/eagle.svg' : '/imgs/eagle.svg';
    if (!link.parentNode) {
      document.head.appendChild(link);
    }
  }, [lang]);

  return (
    <div className={`min-h-screen transition-colors duration-700 ease-out ${theme === 'light' ? 'bg-slate-50 text-slate-800' : 'bg-slate-900 text-slate-100'}`}>
      <Background theme={theme} />
      
      <main className="container mx-auto px-4 py-6 md:py-12 min-h-screen flex items-center justify-center">
        {/* Main Glass Card */}
        <div className="w-full max-w-6xl bg-white/80 dark:bg-slate-850/70 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-700/50 overflow-hidden flex flex-col md:flex-row min-h-[850px] transition-all duration-500">
          
          {/* Left Sidebar */}
          <aside className="w-full md:w-[32%] lg:w-[28%] border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-700/60 bg-slate-50/50 dark:bg-slate-900/40 relative z-10">
            <Sidebar content={content.profile} />
          </aside>

          {/* Right Content Area */}
          <div className="flex-1 flex flex-col relative h-[800px] md:h-auto">
            {/* Navbar */}
            <header className="sticky top-0 z-20 flex justify-between items-center px-8 py-6 bg-white/80 dark:bg-slate-850/90 backdrop-blur-md border-b border-slate-100 dark:border-slate-700/50">
              
              {/* Tabs */}
              <nav className="flex space-x-8">
                {['about', 'cv'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab as 'about' | 'cv')}
                    className={`text-sm tracking-widest uppercase font-serif transition-all duration-300 pb-1 border-b-[1.5px] ${
                      activeTab === tab
                        ? 'text-navy-900 dark:text-slate-100 border-gold-400 font-bold' 
                        : 'text-slate-400 dark:text-slate-500 border-transparent hover:text-slate-600 dark:hover:text-slate-300'
                    }`}
                  >
                    {content.nav[tab as 'about' | 'cv']}
                  </button>
                ))}
              </nav>

              {/* Controls */}
              <div className="flex items-center gap-3">
                 <button 
                  onClick={toggleLang}
                  className="px-3 py-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-500 dark:text-slate-400 flex items-center gap-1.5 text-xs font-semibold tracking-wide border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
                >
                  <Globe size={14} />
                  <span>{lang === 'en' ? 'EN' : 'CN'}</span>
                </button>
                <button 
                  onClick={toggleTheme}
                  className="p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-500 dark:text-slate-400 border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
                >
                  {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
                </button>
              </div>
            </header>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-8 md:p-12 scroll-smooth custom-scrollbar">
              
              {activeTab === 'about' && (
                <div className="max-w-4xl space-y-16 animate-in fade-in duration-700 slide-in-from-bottom-2">
                  
                  {/* Bio */}
                  <ContentSection title={content.about.title}>
                    <div className="prose dark:prose-invert max-w-none">
                      {content.about.bio.map((paragraph, idx) => (
                        <p key={idx} className="text-slate-600 dark:text-slate-300 leading-8 text-[1.05rem] font-light">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </ContentSection>
                  {/* Education */}
                  {content.education && (
                    <ContentSection title={content.education.title} delay={0.15}>
                      <div className="space-y-10">
                        {content.education.items.map((edu, eIdx) => (
                          <div key={eIdx} className="group">
                            {/* Header */}
                            <div className="flex flex-col md:flex-row md:justify-between md:items-baseline mb-1">
                              <h4 className="text-xl font-bold text-navy-800 dark:text-slate-100 font-serif tracking-tight">
                                {edu.school ? (
                                  <>
                                    <span>{edu.school}</span>
                                    <span className="text-navy-800 dark:text-slate-500 font-normal">, {edu.institution}</span>
                                  </>
                                ) : edu.institution}
                              </h4>
                              <span className="text-sm text-navy-800 dark:text-slate-500 font-mono mt-1 md:mt-0">
                                {edu.dates}
                              </span>
                            </div>
                            <div className="text-gold-600 dark:text-gold-400 font-medium text-sm mb-3 tracking-wide flex items-center gap-2">
                              <span>{edu.location}</span>
                            </div>
                            {/* Degree Line */}
                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-[0.95rem] mb-2">
                              <span className="font-medium">{edu.degree}</span>
                              {edu.major && <span>，{edu.major}</span>}
                              {edu.programNote && <span>（{edu.programNote}）</span>}
                              {edu.gpa && <span>; {edu.gpa}</span>}
                              {edu.ranking && <span>; {edu.ranking}</span>}
                            </p>
                            {edu.highlights && edu.highlights.length > 0 && (
                              <ul className="ml-1 mb-2 space-y-1">
                                {edu.highlights.map((h, hIdx) => (
                                  <li key={hIdx} className="flex items-start gap-2 text-slate-500 dark:text-slate-400 text-[0.9rem]">
                                    <span className="mt-1.5 w-1 h-1 bg-slate-300 rounded-full flex-shrink-0" />
                                    <span>{h}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                            {edu.honors && edu.honors.length > 0 && (
                              <div className="text-slate-600 dark:text-slate-300 text-[0.9rem] mb-2">
                                <span className="font-medium">{lang === 'en' ? 'Honors:' : '荣誉：'}</span> {edu.honors.join(', ')}
                              </div>
                            )}
                            {edu.courses && edu.courses.length > 0 && (
                              <div className="text-slate-600 dark:text-slate-300 text-[0.9rem] mb-2">
                                <span className="font-medium">{lang === 'en' ? 'Courses:' : '课程：'}</span> {edu.courses.join(', ')}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </ContentSection>
                  )}
                  {/* Internship Experience */}
                  <ContentSection title={content.internship.title} delay={0.1}>
                    <div className="space-y-10">
                      {content.internship.items.map((job, idx) => (
                        <div key={idx} className="group">
                          {/* Header Line */}
                          <div className="flex flex-col md:flex-row md:justify-between md:items-baseline mb-1">
                            <h4 className="text-xl font-bold text-navy-800 dark:text-slate-100 font-serif tracking-tight">
                              {job.company}
                            </h4>
                            <span className="text-sm text-slate-400 dark:text-slate-500 font-mono mt-1 md:mt-0">
                              {job.duration}
                            </span>
                          </div>
                          
                          {/* Sub Header */}
                          <div className="text-gold-600 dark:text-gold-400 font-medium text-sm mb-4 tracking-wide flex items-center gap-2">
                            <span>{job.role}</span>
                            <span className="text-slate-300">•</span>
                            <span>{job.location}</span>
                          </div>

                          {/* Details */}
                          <ul className="space-y-2.5">
                            {job.details.map((detail, dIdx) => {
                              const isDetailObject = typeof detail === 'object' && detail !== null && 'text' in detail;
                              const detailText = isDetailObject ? detail.text : detail;
                              const subItems = isDetailObject ? detail.subItems : undefined;
                              
                              return (
                                <li key={dIdx} className="text-slate-600 dark:text-slate-300 text-[0.95rem] leading-relaxed">
                                  <div className="flex items-start gap-3">
                                    <span className="mt-2 w-1 h-1 bg-slate-400 rounded-full flex-shrink-0" />
                                    <div className="flex-1">
                                      <span>{detailText}</span>
                                      {subItems && subItems.length > 0 && (
                                        <ul className="mt-2 ml-4 space-y-1.5">
                                          {subItems.map((subItem, sIdx) => (
                                            <li key={sIdx} className="flex items-start gap-2 text-slate-500 dark:text-slate-400 text-[0.9rem]">
                                              <span className="mt-1.5 w-1 h-1 bg-slate-300 rounded-full flex-shrink-0" />
                                              <span>{subItem}</span>
                                            </li>
                                          ))}
                                        </ul>
                                      )}
                                    </div>
                                  </div>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </ContentSection>

                  {/* Projects */}
                  <ContentSection title={content.projects.title} delay={0.2}>
                    <div className="space-y-8">
                      {content.projects.items.map((proj, idx) => (
                        <div key={idx} className="group border-l-[3px] border-slate-200 dark:border-slate-700 pl-6 hover:border-gold-400 transition-colors duration-300">
                          <h4 className="text-lg font-bold text-slate-800 dark:text-slate-100 font-serif mb-1">
                            {proj.title}
                          </h4>
                          <div className="text-xs font-bold text-gold-500 uppercase tracking-widest mb-3">
                            {proj.role}
                          </div>
                          {/* 修复这里：展开渲染 description 的数组/对象 */}
                          <div className="text-slate-600 dark:text-slate-300 text-sm mb-4 leading-relaxed space-y-2">
                            {proj.description.map((desc, dIdx) => {
                              if (typeof desc === 'string') {
                                return <p key={dIdx}>{desc}</p>;
                              }
                              return (
                                <div key={dIdx}>
                                  <span className="font-medium">{desc.text}</span>
                                  {desc.subItems && desc.subItems.length > 0 && (
                                    <ul className="mt-2 ml-4 space-y-1.5">
                                      {desc.subItems.map((sub, sIdx) => (
                                        <li key={sIdx} className="flex items-start gap-2 text-slate-500 dark:text-slate-400">
                                          <span className="mt-1.5 w-1 h-1 bg-slate-300 rounded-full flex-shrink-0" />
                                          <span>{sub}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {proj.technologies.map((tech, tIdx) => (
                              <span key={tIdx} className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800/80 rounded text-xs font-medium text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </ContentSection>

                  {/* Skills */}
                  <ContentSection title={content.skills.title} delay={0.3}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12">
                      {content.skills.categories.map((cat, idx) => (
                        <div key={idx}>
                          <h5 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-4 border-b border-slate-100 dark:border-slate-700/50 pb-2">
                            {cat.category}
                          </h5>
                          <div className="flex flex-wrap gap-2.5">
                            {cat.items.map((item, iIdx) => (
                              <span key={iIdx} className="inline-flex items-center px-3 py-1.5 rounded-sm text-sm font-medium bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600 hover:border-gold-400 dark:hover:border-gold-500 transition-colors duration-300 cursor-default">
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </ContentSection>

                </div>
              )}

              {activeTab === 'cv' && (
                <div className="max-w-3xl mx-auto flex flex-col items-center justify-center h-full text-center space-y-6 animate-in fade-in zoom-in-95 duration-500">
                  {/* Title and description moved to top */}
                  <h3 className="text-2xl font-serif font-bold text-navy-900 dark:text-white">
                    {lang === 'en' ? 'Download Curriculum Vitae' : '下载完整简历'}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 max-w-md leading-relaxed">
                    {lang === 'en' 
                      ? 'Get a printable PDF version of my resume including detailed academic history and research publications.' 
                      : '获取可打印的 PDF 版本简历，包含详细的学术经历和研究发表记录。'}
                  </p>
                  <div className="flex items-center gap-3">
                    <a
                      href="/cv/yelena-ying-cv.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-gold-600 dark:text-gold-400 hover:underline"
                    >
                      {lang === 'en' ? 'Open in new tab' : '在新标签页打开'}
                    </a>
                    <span className="text-slate-300">•</span>
                    <a
                      href="/cv/yelena-ying-cv.pdf"
                      download
                      className="text-sm text-gold-600 dark:text-gold-400 hover:underline"
                    >
                      {lang === 'en' ? 'Download PDF' : '下载 PDF'}
                    </a>
                  </div>
                  {/* PDF Preview below */}
                  <div className="w-full border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden shadow-sm">
                    <iframe
                      title={lang === 'en' ? 'Resume PDF Preview' : '简历 PDF 预览'}
                      src="/cv/yelena-ying-cv.pdf"
                      className="w-full h-[640px]"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;