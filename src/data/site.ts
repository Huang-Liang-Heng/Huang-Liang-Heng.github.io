// 站点核心数据 —— 双语集中管理
// 改这里，中英文页面同步更新

export interface Localized {
  zh: string;
  en: string;
}

export const site = {
  name: { zh: '黄梓恒', en: 'Ziheng Huang' } as Localized,
  role: {
    zh: '研究者 · 人工智能与经济学',
    en: 'Researcher · AI & Economics',
  } as Localized,
  tagline: {
    zh: '从事人工智能、劳动经济学、组织经济学与产业经济学的研究。',
    en: 'Researching artificial intelligence, labor, organizational, and industrial economics.',
  } as Localized,
  email: 'hliang710@163.com',

  // 研究方向 —— 描述为学科概括，可按你的实际工作细化
  interests: [
    {
      name: { zh: '人工智能', en: 'Artificial Intelligence' },
      desc: {
        zh: '人工智能方法及其在经济分析与市场行为中的应用与影响。',
        en: 'AI methods and their application to, and impact on, economic analysis and market behavior.',
      },
    },
    {
      name: { zh: '劳动经济学', en: 'Labor Economics' },
      desc: {
        zh: '劳动力市场、就业、人力资本与技术变革的交互。',
        en: 'Labor markets, employment, human capital, and technological change.',
      },
    },
    {
      name: { zh: '组织经济学', en: 'Organizational Economics' },
      desc: {
        zh: '企业组织、激励机制与内部决策结构。',
        en: 'Firms, incentive mechanisms, and internal decision-making structures.',
      },
    },
    {
      name: { zh: '产业经济学', en: 'Industrial Economics' },
      desc: {
        zh: '产业结构、市场竞争与企业策略。',
        en: 'Industry structure, market competition, and firm strategy.',
      },
    },
  ] as { name: Localized; desc: Localized }[],

  // 社交/外链 —— 有了直接加进来，格式 { label, href }
  socials: [] as { label: string; href: string }[],
};

// 导航 —— key 对应页面路径段，'' 是首页
export const nav = [
  { key: '', label: { zh: '首页', en: 'Home' } },
  { key: 'research', label: { zh: '研究', en: 'Research' } },
  { key: 'projects', label: { zh: '项目', en: 'Projects' } },
  { key: 'blog', label: { zh: '随笔', en: 'Notes' } },
  { key: 'about', label: { zh: '关于', en: 'About' } },
  { key: 'contact', label: { zh: '联系', en: 'Contact' } },
] as { key: string; label: Localized }[];
