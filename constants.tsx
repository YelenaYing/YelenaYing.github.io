import { Mail, Linkedin, MapPin, Phone } from 'lucide-react';
import type { ContentData } from './types';

export const CONTENT: Record<'en' | 'zh', ContentData> = {
  en: {
    nav: {
      about: "About",
      cv: "CV",
    },
    profile: {
      nameZh: "应琪",
      nameEn: "Yelena Ying",
      title: "M.S. in Finance",
      university: "Fudan International School of Finance",
      location: "Shanghai, China",
      email: "luckyinch@163.com",
      phone: "+86 1730-174-8509",
      linkedin: "linkedin.com/in/yelena-ying"
    },
    about: {
      title: "About Me",
      bio: [
        "I am a Master's student specializing in Finance at the Fudan International School of Finance (FIFS). My academic focus lies in financial engineering, stochastic calculus, and algorithmic trading strategies.",
        "Prior to this, I obtained a Bachelor's degree in Economics (Public Finance) with National Scholarship and First-Class Scholarship.",
        "I am passionate about solving complex financial problems and leveraging data-driven insights for investment decisions. Currently seeking opportunities in PE/VC."
      ]
    },
    education: {
      title: "Education",
      items: [
        {
          institution: "Fudan University",
          school: "International School of Finance",
          degree: "Master of Finance",
          programNote: "English-Taught Program",
          dates: "Sep. 2025 – Jun. 2027",
          location: "Shanghai",
          highlights: ["Recommended admission (exempt entrance exam)", "Freshmen Scholarship"]
        },
        {
          institution: "Fudan University",
          school: "School of Economics",
          degree: "Bachelor of Economics",
          major: "Public Finance",
          gpa: "GPA: 3.7/4.0",
          ranking: "Top 15%",
          dates: "Sep. 2021 – Jun. 2025",
          location: "Shanghai",
          honors: [
            "National Scholarship",
            "Shanghai Outstanding Graduate",
            "Weikebing Scholarship",
            "Outstanding Student Cadre Model (Top 10 Campus-wide)"
          ],
          courses: [
            "Investment",
            "Corporate Finance",
            "Valuation & Financial Modeling",
            "Accounting",
            "AI and Applied Economics"
          ]
        }
      ]
    },
    internship: {
      title: "Internship Experience",
      items: [
        {
          company: "BAI Capital",
          role: "Investment Intern, AI Group",
          duration: "Jul. 2025 - Oct. 2025",
          location: "Shanghai",
          details: [
            {
              text: "Market Monitoring:",
              subItems: [
                "Tracked AI and tech trends, built a database, auto-generated monthly reports, and integrated into team SOPs."
              ]
            },
            {
              text: "AI Coding Research:",
              subItems: [
                "Used TAM to estimate global market size, mapped products across development stages, found full process penetration but complex design gaps",
                "Analyzed product iteration and MAU data, and concluded that large model firms have significant cost and data advantages, leaving little room for domestic startups."
              ]
            },
            {
              text: "Stablecoin Project:",
              subItems: [
                "Analyzed historical transactions to evaluate mNAV and financing scale",
                "Conducted valuation/scenario analysis and supported strategic decisions with actionable insights."
              ]
            }
          ]
        },
        {
          company: "Fosun Capital",
          role: "Investment Intern, Advanced Manufacturing Group",
          duration: "Mar. 2025 - Jun. 2025",
          location: "Shanghai",
          details: [
            {
              text: "Project Sourcing:",
              subItems: [
                "Scanned 30+ firms, assisted in 3 investment processes (executive interviews, market sizing, industry mapping, comps valuation)",
                "Completed 10 One-Pages and 30 meeting minutes."
              ]
            },
            {
              text: "Key Projects:",
              subItems: [
                "Semiconductor Valves: Conducted research on fluid valve market, mapped the industry chain, and estimated China's market size at RMB 2B; Authored reports highlighting high market share, strong margins, and top client penetration.",
                "Robot Motors: Participated in executive interviews; Wrote the technical analysis section for investment reports, highlighting the company's competitive edge-high-margin small orders business model."
              ]
            }
          ]
        },
        {
          company: "CICC Research Department",
          role: "Equity Research Intern, Automobile Group",
          duration: "Nov. 2024 - Feb. 2025",
          location: "Shanghai",
          details: [
            {
              text: "Key Projects:",
              subItems: [
                "Xiaomi Auto: Analyzed growth and concentration across price segments, identified the YU7 EV SUV as a mid-market opportunity to capture demand while avoiding low-end price wars; Developed a price-volume model for profitability analysis",
                "Great Wall Motors: Conducted in-depth review of sub-brand/model performance, pinpointed export surge and TANK premium positioning as key profit growth factors since 2023Q3"
              ]
            },
            {
              text: "Other Projects:",
              subItems: [
                "Supported passenger vehicle market insights using compulsory insurance data, showing NEV and local brand growth",
                "Updated databases, organized meeting notes, created pitch decks."
              ]
            }
          ]
        },
        {
          company: "Huatai Securities Research Institute",
          role: "Equity Research Intern, Automobile Group",
          duration: "Jun. 2023 - Sep. 2023",
          location: "Shanghai",
          details: [
            {
              text: "Shuanghuan Transmission Coverage:",
              subItems: [
                "Company is a leading domestic precision gear manufacturer; NEV gears benefit from dual-motor penetration + hybrid volume growth with strong price-volume dynamics",
                "RV reducer market share ranks first in China (15%), breaking Japanese monopoly",
                "Identified moat in process technology accumulation, scale production, and continuous iteration capabilities"
              ]
            },
            {
              text: "Small Projects:",
              subItems: [
                "Estimated Tesla sales by state and year based on US EV registration, scrappage, and penetration rates",
                "Prepared meeting minutes and other documentation"
              ]
            }
          ]
        }
      ]
    },
    projects: {
      title: "Selected Projects",
      items: [
        {
          title: "Tibetan Perfume Public Welfare Project",
          role: "Co-Founder, Business Launch & Growth",
          duration: "Apr. 2024 - Now",
          description: [
            {
              text: "Project:",
              subItems: [
                "Team developed Tibetan medicine essential oil (multiple patents); perfume to support Qinghai poverty alleviation."
              ]
            },
            {
              text: "Role:",
              subItems: [
                "Identified China's fragrance market gap; led Sabina oil production line, secured B-clients (Lin Qingxuan, Lann)",
                "Designed 'Visualize the Plateau' olfactory story to break Tibetan medicine stereotypes",
                "Drove 1,200 C-end orders (24Q2)"
              ]
            },
            {
              text: "Awards:",
              subItems: [
                "National Innovation Competition (Shanghai Gold), Shanghai Securities Cup 1st Prize, Shanghai Public Welfare Innovation Potential Award",
                "Covered by 10+ media outlets (China Focus, China.org.cn, etc.)"
              ]
            }
          ],
          technologies: ["Python", "Office Suite"]
        },
        {
          title: "Oliver Wyman Impact Case Competition",
          role: "Champion Team, Core Analysis & Strategy",
          duration: "Apr. 2025 - May 2025",
          description: [
            {
              text: "Gree Home Appliances Strategy:",
              subItems: [
                "Identified new home decoration (incremental market) as the main driver of mid-to-low-end home appliance market",
                "Company-level revenue over-reliant on single large product - air conditioning (71%), distributors layer pricing passed to consumers, low online marketing conversion rate, leading to sales pressure",
                "Formulated three cost-effective single product strategies, estimated to increase revenue by 20%"
              ]
            }
          ],
          technologies: ["Market Analysis", "Strategic Planning"]
        },
        {
          title: "Fudan University School of Economics Student Union",
          role: "Executive Chairman, Hosted Multiple School-Level Events",
          duration: "Mar. 2024 - Mar. 2025",
          description: [
            "Led student union operations and organized major campus events"
          ],
          technologies: ["Leadership", "Event Management"]
        }
      ]
    },

    skills: {
      title: "Skills & Certifications",
      categories: [
        {
          category: "Language",
          items: ["English (CET-6 644)", "Chinese (Native; 3rd Place in Shanghai Municipal Education Commission Essay Competition)"]
        },
        {
          category: "Computer",
          items: ["Python", "Stata", "Wind/CapitalQ", "think-cell", "Office Suite"]
        },
        {
          category: "Hobbies",
          items: ["Violin", "Sketching", "Volunteer Service: 200+ hours (CIIE HKTDC short internship)"]
        }
      ]
    }
  },
  zh: {
    nav: {
      about: "关于",
      cv: "简历",
    },
    profile: {
      nameZh: "应琪",
      nameEn: "Yelena Ying",
      title: "金融硕士",
      university: "复旦国际金融学院",
      location: "中国，上海",
      email: "luckyinch@163.com",
      phone: "+86 1730-174-8509",
      linkedin: "linkedin.com/in/yelena-ying"
    },
    about: {
      title: "关于我",
      bio: [
        "我是复旦国际金融学院(FIFS)的金融硕士研究生。我的学术方向为金融工程与组合交易策略。",
        "本科为经济学（公共财政）专业，期间获得国家奖学金与一等学业奖学金。",
        "我热衷于解决复杂的金融问题，利用数据驱动的洞察支持投资决策。目前寻求PE/VC方向的机会。"
      ]
    },
    internship: {
      title: "实习经历",
      items: [
        {
          company: "BAI Capital",
          role: "投资实习生，AI组",
          duration: "2025年7月 - 2025年10月",
          location: "上海",
          details: [
            {
              text: "市场监测：",
              subItems: [
                "跟踪 AI 及科技领域的新兴趋势，独立搭建数据库生成月度监测报告，并纳入团队 SOP，节省 10 小时/周"
              ]
            },
            {
              text: "AI 编码研究：",
              subItems: [
                "通过 TAM 方法测算全球市场规模，根据应用开发环节进行市场 mapping，发现产品趋势为向开发全环节渗透，但复杂设计仍有空白",
                "结合产品迭代、用户粘性和 MAU 数据，认为大模型厂成本和数据优势明显，垄断国内初创公司机会"
              ]
            },
            {
              text: "稳定币项目：",
              subItems: [
                "map 历史可比交易的 mNAV、规模等信息，为标的交易进行估值和情境分析",
                "提供决策依据"
              ]
            }
          ]
        },
        {
          company: "复星创富 (Fosun Capital)",
          role: "投资实习生，智能制造组",
          duration: "2025年3月 - 2025年6月",
          location: "上海",
          details: [
            {
              text: "项目挖掘：",
              subItems: [
                "参与 30+个企业的访谈和扫描，协助 3 个企业的投资流程（高管访谈、市场规模测算、行业 Mapping、公司及竞对分析、Comps 估值等）",
                "完成投决报告；完成 10 篇 One Page、30 份调研纪要等工作文件"
              ]
            },
            {
              text: "精选项目经历：",
              subItems: [
                "半导体阀件项目：研究半导体管阀件市场（设备端+厂务端），梳理流体阀产业链，测算国内市场空间约 20 亿人民币；撰写公司业务分析报告，亮点是高市占率、高毛利、高溢价产品已切入头部客户，供应链国产化进一步降本增效",
                "机器人电机项目：参与高管访谈，撰写 50 页纪要；撰写投决报告的技术分析部分，论证公司竞点在于高精满足率壁垒（90%）、高端定制化能和柔性产线管理形成的\"小单高利\"模式，而非传统规模效应"
              ]
            }
          ]
        },
        {
          company: "中金公司研究部 (CICC Research)",
          role: "行业研究实习生，汽车及出行设备组",
          duration: "2024年11月 - 2025年2月",
          location: "上海",
          details: [
            {
              text: "精选研究报告：",
              subItems: [
                "小米汽车深度：分析不同车型价格带的增长和集中度，论证 YU7（20-30 万元纯电 SUV）能够抓住中端市场需求，避开低端价格战；构造量价模型（基=IoT 用户基数×触达率×转化率; 价=供应链迁移降费+规模效应放大盈利），进行盈利分析",
                "长城汽车深度：复盘公司分品牌分车型表现，从出口高增长、坦克品牌高端化两方面分析 23Q3 起的盈利增长原因"
              ]
            },
            {
              text: "课题及其他：",
              subItems: [
                "协助撰写乘用车细分市场洞察报告，负责利用交强险上牌数据论证中低端新能源车型、自主品牌车型的份额提升和增长潜力，以及合资品牌和燃油车型替代空间",
                "更新数据库、整理会议纪要、制作路演 PPT 等"
              ]
            }
          ]
        },
        {
          company: "华泰证券研究所",
          role: "行业研究实习生，汽车组",
          duration: "2023年6月 - 2023年9月",
          location: "上海",
          details: [
            {
              text: "双环传动首覆：",
              subItems: [
                "公司为国内精密齿轮龙头、新能源车齿轮受益双电机渗透率提升+混动放量而量价齐升",
                "机器人 RV 减速器份额国内第一（15%），打破日企垄断",
                "认为护城河在于工艺技术积累、规模量产及持续迭代能力"
              ]
            },
            {
              text: "小课题：",
              subItems: [
                "根据美国电车登记数、报废数及渗透率估计 Tesla 分州各年销量",
                "撰写会议纪要等"
              ]
            }
          ]
        }
      ]
    },
    projects: {
      title: "项目经历",
      items: [
        {
          title: "\"藏药生香\"香氛公益项目",
          role: "联合创始人，负责商业落地和增长",
          duration: "2024年3月 - 至今",
          description: [
            {
              text: "项目简介：",
              subItems: [
                "团队自主研发藏药精油并获得多项专利，主营天然精油和香氛流通品的生产销售，致力于青海地区扶贫助农"
              ]
            },
            {
              text: "个人贡献：",
              subItems: [
                "识别国内香精市场蓝海机会（痛点是品质差、国产化率低），带领团队开发圆柏精油产线，获林清轩、Lann 等 B 端客户",
                "流通品设计\"闭眼见高原\"的嗅觉叙事，破除对藏药的低端认知",
                "C 端 24Q2 销量 1,200 单"
              ]
            },
            {
              text: "相关成果：",
              subItems: [
                "国创赛上海金奖、上证杯创赛一等奖、上海社会组织公益创新潜力奖",
                "中国焦点网、中华网等十余主流媒体报道"
              ]
            }
          ],
          technologies: ["Python", "Office Suite"]
        },
        {
          title: "Oliver Wyman Impact 奥纬咨询案例大赛",
          role: "冠军团队，核心分析与策略制定",
          duration: "2025年4月 - 2025年5月",
          description: [
            {
              text: "格力家电战略：",
              subItems: [
                "识别新房装修（增量市场）为中低端家电市场的主要驱动力",
                "公司层面收入过度依赖空调单大品（71%），分销商层层加价传导至消费者，线上营销转化率低，导致销量承压",
                "制定三大性价比单品策略，测算提升 20%收入"
              ]
            }
          ],
          technologies: ["市场分析", "战略规划"]
        },
        {
          title: "复旦大学经济学院学生会",
          role: "执行主席，主办多场校级活动",
          duration: "2024年3月 - 2025年3月",
          description: [
            "领导学生会运营，组织多场大型校园活动"
          ],
          technologies: ["领导力", "活动管理"]
        }
      ]
    },
    education: {
      title: "学历背景",
      items: [
        {
          institution: "复旦大学",
          school: "国际金融学院",
          degree: "金融硕士",
          programNote: "全英文项目",
          dates: "2025.09 – 2027.06",
          location: "上海",
          highlights: ["推荐免试录取", "新生奖学金"]
        },
        {
          institution: "复旦大学",
          school: "经济学院",
          degree: "经济学学士",
          major: "财政学",
          gpa: "GPA: 3.7/4.0",
          ranking: "排名：前15%",
          dates: "2021.09 – 2025.06",
          location: "上海",
          honors: [
            "国家奖学金",
            "上海市优秀毕业生",
            "威克柄奖学金",
            "复旦大学优秀学生干部标兵（全校10人）"
          ],
          courses: [
            "投资学",
            "公司金融",
            "财务估值与建模",
            "会计学",
            "人工智能与应用经济学"
          ]
        }
      ]
    },
    skills: {
      title: "技能与证书",
      categories: [
        {
          category: "语言水平",
          items: ["英文（CET-6 644）", "中文（母语，上海市教委作文竞赛第三名）"]
        },
        {
          category: "计算机",
          items: ["Python", "Stata", "Wind/Capital IQ", "think-cell", "Office 套件"]
        },
        {
          category: "兴趣爱好",
          items: ["小提琴", "素描", "志愿服务：200+ 小时（进博会香港贸发局短期实习）"]
        }
      ]
    }
  }
};