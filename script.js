const translations = {
  zh: {
    brand: "王鹏飞",
    navHome: "主页",
    navResearch: "研究方向",
    navHonors: "荣誉贡献",
    navPublications: "学术论文",
    navExchange: "学术交流",
    role: "副研究员 · 硕士生导师",
    labRole: "软件安全智能并行分析湖南省重点实验室 副主任",
    nameZh: "王鹏飞",
    affiliation: "国防科技大学计算机学院",
    bio1: "王鹏飞，国防科技大学计算机学院副研究员、硕士生导师，CCF高级会员。主要研究方向为系统安全、程序分析、漏洞检测、模糊测试与人工智能安全，重点关注操作系统内核、二进制程序、IoT固件、硬件辅助安全分析及大模型安全。",
    bio2: "入选湖南省湖湘青年英才、军队青年人才和学校卓越青年人才，博士学位论文获评湖南省优秀博士学位论文。主持国家自然科学基金青年项目、面上项目及军队项目多项。",
    bio3: "在AAAI、NDSS、USENIX Security、ASE、IEEE TSE、IEEE TIFS、IEEE TCAD、ACM TOSEM等高水平会议和期刊发表论文。获国防科技大学青年创新奖、湖南省科技进步二等奖（排名1）、军事科技进步二等奖（排名7）等荣誉。",
    researchLabel: "研究方向",
    researchValue: "系统安全、程序分析、漏洞检测、模糊测试、人工智能安全",
    contactLabel: "联系方式",
    newsEyebrow: "近期动态",
    news2026a: "论文“PortRush: Detect Write Port Contention Side-Channel Vulnerabilities via Hardware Fuzzing”发表于NDSS 2026（CCF A）。",
    news2026b: "论文“Not All Paths Are Equal: Multi-path Optimization for Directed Hybrid Fuzzing”发表于ACM TOSEM（CCF A）。",
    news2026e: "论文“Will This Answer Survive More Search? Forecasting Evidence Fragility in Generative Search”被AAAI 2027录用（CCF A）。",
    news2026f: "论文“Salience Induction in Multi-Hop RAG Agents: Truth-Preserving Binding Attacks and Defense”被IEEE TIFS录用（CCF A）。",
    news2026g: "论文“BinSE: Robust Binary Code Similarity Detection for Semantic Substitutions”被IEEE TIFS录用（CCF A）。",
    news2026c: "赴开罗参加ICEENG-IICC 2026智能计算和网络空间安全创新学术会议并作论文宣讲。",
    news2026d: "作为论坛召集人承办第八届网络空间安全创新“纵横”论坛“固件仿真与安全性分析”分论坛，论文《智能体安全威胁及发展趋势分析》获论坛激励计划论文。",
    news2025a: "论文“Efficient Forward-Edge Control-Flow Integrity for COTS Binaries via Arm BTI”发表于IEEE TIFS（CCF A）。",
    news2025b: "论文“Constructing Arbitrary Write via Puppet Objects and Delivering Gadgets in Linux Kernel”发表于Computers & Security（CCF B）。",
    news2025c: "在第三届中国网络大会（ChinaNet 2025）承办“网络设备安全性分析”分论坛，并作“面向物联网设备固件的智能化定向模糊测试”报告。",
    news2024a: "“Efficiently Rebuilding Coverage in Hardware-Assisted Greybox Fuzzing”发表于RAID 2024（CCF B）。",
    news2024b: "“INSTILLER: Towards Efficient and Realistic RTL Fuzzing”发表于IEEE TCAD（CCF A）。",
    news2024c: "“HyperGo: Probability-based Directed Hybrid Fuzzing”发表于Computers & Security（CCF B）。",
    news2024d: "“ARMOR: Protecting Software Against Hardware Tracing Techniques”发表于IEEE TIFS（CCF A）。",
    news2024e: "“DeepGo: Predictive Directed Greybox Fuzzing”发表于NDSS 2024（CCF A）。",
    news2025d: "“The Progress, Challenges, and Perspectives of Directed Greybox Fuzzing”获Wiley出版社2024年度最受关注论文（Top Viewed Article）。",
    earlierNews: "2023及以前",
    newsOlder1: "“VulHawk: Cross-architecture Vulnerability Detection with Entropy-based Binary Code Search”发表于NDSS 2023（CCF A）。",
    newsOlder2: "“UltraFuzz: Towards Resource-Saving in Distributed Fuzzing”发表于IEEE TSE（CCF A）。",
    newsOlder3: "“MobFuzz: Adaptive Multi-objective Optimization in Gray-box Fuzzing”发表于NDSS 2022（CCF A）。",
    newsOlder4: "“EcoFuzz: Adaptive Energy-Saving Greybox Fuzzing as a Variant of the Adversarial Multi-Armed Bandit”发表于USENIX Security 2020（CCF A）。",
    newsOlder5: "“How Double-Fetch Situations Turn into Double-Fetch Vulnerabilities: A Study of Double Fetches in the Linux Kernel”发表于USENIX Security 2017（CCF A）。",
    tabResearch: "研究方向",
    tabHonors: "荣誉贡献",
    tabPublications: "发表论文",
    tabExchange: "学术交流",
    researchEyebrow: "研究方向",
    area1Title: "模糊测试与漏洞检测",
    area1Body: "研究定向灰盒模糊测试、混合模糊测试、分布式模糊测试和漏洞可达性分析，提升复杂程序中深层漏洞的发现效率。",
    area2Title: "程序分析与二进制安全",
    area2Body: "面向操作系统内核、闭源二进制和IoT固件，研究静态/动态程序分析、二进制代码搜索和跨架构漏洞检测。",
    area3Title: "系统防护与漏洞验证",
    area3Body: "研究控制流完整性、硬件辅助安全、内核漏洞验证与运行时防护机制。",
    area4Title: "人工智能安全",
    area4Body: "研究大模型智能体漏洞验证、安全防护、推理过程安全及人工智能系统攻击面分析。",
    projectsTitle: "主持科研项目",
    project1: "国家自然科学基金青年项目。",
    project2: "国家自然科学基金面上项目。",
    project3: "军队科研项目多项。",
    honorsEyebrow: "荣誉贡献",
    honorsTitle: "荣誉贡献",
    talentTitle: "人才与学术身份",
    talent1: "硕士生导师",
    talent2: "CCF高级会员",
    talent3: "国防科技大学卓越青年人才",
    talent4: "湖南省湖湘青年英才",
    talent5: "军队青年人才",
    talent6: "湖南省优秀博士学位论文",
    academicTitle: "学术职务",
    academic1: "CCF“网络与系统安全专委会”执行委员",
    awardTitle: "代表性奖励",
    award1: "国防科技大学青年创新奖",
    award2: "湖南省科技进步二等奖（排名1）",
    award3: "军事科技进步二等奖（排名7）",
    award4: "Wiley出版社2024年度最受关注论文（Top Viewed Article）",
    serviceTitle: "期刊审稿人",
    pubEyebrow: "发表论文",
    pubTitle: "发表论文",
    allPapers: "全部论文",
    selectedPapers: "代表性论文",
    exchangeEyebrow: "学术交流",
    exchangeTitle: "学术交流",
    legacyLink: "旧版个人主页",
    lastUpdated: "本主页最后更新时间：2026年12月29日",
    exchangeIntro: "参加和组织学术会议、学术报告及同行交流活动。下列位置已预留，可将本人会议现场照片放入assets/exchange目录后直接替换。",
    backTop: "返回顶部",
    pdf: "PDF",
    slides: "报告材料",
    pdfSearch: "PDF检索",
    papers: "篇",
    unranked: "未评级",
  },
  en: {
    brand: "Pengfei Wang",
    navHome: "Home",
    navResearch: "Research",
    navHonors: "Honors",
    navPublications: "Publications",
    navExchange: "Academic Exchange",
    role: "Associate Researcher · M.S. Advisor",
    labRole: "Deputy Director, Hunan Provincial Key Laboratory of Intelligent Parallel Analysis for Software Security",
    nameZh: "Pengfei Wang",
    affiliation: "College of Computer Science and Technology, National University of Defense Technology",
    bio1: "Pengfei Wang is an associate researcher and M.S. advisor at the College of Computer Science and Technology, National University of Defense Technology, and a CCF Senior Member. His research interests include system security, program analysis, vulnerability detection, fuzzing, and AI security, with a focus on OS kernels, binaries, IoT firmware, hardware-assisted security, and large-model security.",
    bio2: "He has been selected for the Huxiang Young Talent Program of Hunan Province, a military young talent program, and NUDT's Excellent Young Scholar Program. His doctoral dissertation was recognized as an Outstanding Doctoral Dissertation of Hunan Province. He has led NSFC Young Scientists Fund and General Program projects, as well as multiple military research projects.",
    bio3: "His work has appeared in AAAI, NDSS, USENIX Security, ASE, IEEE TSE, IEEE TIFS, IEEE TCAD, ACM TOSEM, and other leading venues. His honors include the NUDT Young Innovation Award, the Second Prize of Hunan Science and Technology Progress Award (ranked 1st), and the Second Prize of Military Science and Technology Progress Award (ranked 7th).",
    researchLabel: "Research",
    researchValue: "System security, program analysis, vulnerability detection, fuzzing, AI security",
    contactLabel: "Contact",
    newsEyebrow: "News",
    news2026a: "\"PortRush: Detect Write Port Contention Side-Channel Vulnerabilities via Hardware Fuzzing\" appeared at NDSS 2026 (CCF A).",
    news2026b: "\"Not All Paths Are Equal: Multi-path Optimization for Directed Hybrid Fuzzing\" appeared in ACM TOSEM (CCF A).",
    news2026e: "\"Will This Answer Survive More Search? Forecasting Evidence Fragility in Generative Search\" was accepted to AAAI 2027 (CCF A).",
    news2026f: "\"Salience Induction in Multi-Hop RAG Agents: Truth-Preserving Binding Attacks and Defense\" was accepted by IEEE TIFS (CCF A).",
    news2026g: "\"BinSE: Robust Binary Code Similarity Detection for Semantic Substitutions\" was accepted by IEEE TIFS (CCF A).",
    news2026c: "Attended ICEENG-IICC 2026 on intelligent computing and cyberspace security in Cairo and presented a paper.",
    news2026d: "Convened the Firmware Emulation and Security Analysis forum at the 8th Cyberspace Security Innovation Zongheng Forum; the paper \"Analysis of Security Threats and Development Trends of Agents\" received a Zongheng Forum incentive-plan paper award.",
    news2025a: "\"Efficient Forward-Edge Control-Flow Integrity for COTS Binaries via Arm BTI\" appeared in IEEE TIFS (CCF A).",
    news2025b: "\"Constructing Arbitrary Write via Puppet Objects and Delivering Gadgets in Linux Kernel\" appeared in Computers & Security (CCF B).",
    news2025c: "Organized the Network Equipment Security Analysis forum at the 3rd ChinaNet 2025 and gave a talk on intelligent directed fuzzing for IoT device firmware.",
    news2024a: "\"Efficiently Rebuilding Coverage in Hardware-Assisted Greybox Fuzzing\" appeared at RAID 2024 (CCF B).",
    news2024b: "\"INSTILLER: Towards Efficient and Realistic RTL Fuzzing\" appeared in IEEE TCAD (CCF A).",
    news2024c: "\"HyperGo: Probability-based Directed Hybrid Fuzzing\" appeared in Computers & Security (CCF B).",
    news2024d: "\"ARMOR: Protecting Software Against Hardware Tracing Techniques\" appeared in IEEE TIFS (CCF A).",
    news2024e: "\"DeepGo: Predictive Directed Greybox Fuzzing\" appeared at NDSS 2024 (CCF A).",
    news2025d: "\"The Progress, Challenges, and Perspectives of Directed Greybox Fuzzing\" was recognized as a Wiley 2024 Top Viewed Article.",
    earlierNews: "2023 and Earlier",
    newsOlder1: "\"VulHawk: Cross-architecture Vulnerability Detection with Entropy-based Binary Code Search\" appeared at NDSS 2023 (CCF A).",
    newsOlder2: "\"UltraFuzz: Towards Resource-Saving in Distributed Fuzzing\" appeared in IEEE TSE (CCF A).",
    newsOlder3: "\"MobFuzz: Adaptive Multi-objective Optimization in Gray-box Fuzzing\" appeared at NDSS 2022 (CCF A).",
    newsOlder4: "\"EcoFuzz: Adaptive Energy-Saving Greybox Fuzzing as a Variant of the Adversarial Multi-Armed Bandit\" appeared at USENIX Security 2020 (CCF A).",
    newsOlder5: "\"How Double-Fetch Situations Turn into Double-Fetch Vulnerabilities: A Study of Double Fetches in the Linux Kernel\" appeared at USENIX Security 2017 (CCF A).",
    tabResearch: "Research",
    tabHonors: "Honors & Service",
    tabPublications: "Selected Publications",
    tabExchange: "Academic Exchange",
    researchEyebrow: "Research",
    area1Title: "Fuzzing and vulnerability detection",
    area1Body: "Directed greybox, hybrid, and distributed fuzzing, together with vulnerability reachability analysis for finding deep bugs in complex programs.",
    area2Title: "Program analysis and binary security",
    area2Body: "Static and dynamic analysis, binary code search, and cross-architecture vulnerability detection for OS kernels, closed-source binaries, and IoT firmware.",
    area3Title: "System protection and vulnerability validation",
    area3Body: "Control-flow integrity, hardware-assisted security, kernel vulnerability validation, and runtime protection.",
    area4Title: "AI Security",
    area4Body: "Vulnerability validation and security defenses for LLM agents, reasoning-process security, and attack-surface analysis for AI systems.",
    projectsTitle: "Principal Investigator",
    project1: "NSFC Young Scientists Fund project.",
    project2: "NSFC General Program project.",
    project3: "Multiple military research projects.",
    honorsEyebrow: "Honors & Service",
    honorsTitle: "Talent Programs, Awards, and Academic Service",
    talentTitle: "Talent Programs and Membership",
    talent1: "M.S. Advisor",
    talent2: "CCF Senior Member",
    talent3: "NUDT Excellent Young Scholar",
    talent4: "Huxiang Young Talent of Hunan Province",
    talent5: "Military Young Talent",
    talent6: "Outstanding Doctoral Dissertation of Hunan Province",
    academicTitle: "Academic Position",
    academic1: "Executive Committee Member, CCF Technical Committee on Network and System Security",
    awardTitle: "Selected Awards",
    award1: "NUDT Young Innovation Award",
    award2: "Second Prize, Hunan Science and Technology Progress Award (ranked 1st)",
    award3: "Second Prize, Military Science and Technology Progress Award (ranked 7th)",
    award4: "Wiley 2024 Top Viewed Article",
    serviceTitle: "Journal Reviewing",
    pubEyebrow: "Publications",
    pubTitle: "Publications",
    allPapers: "All Papers",
    selectedPapers: "Selected Papers",
    exchangeEyebrow: "Academic Exchange",
    exchangeTitle: "Academic Exchange",
    legacyLink: "Previous Homepage",
    lastUpdated: "Last updated: December 29, 2026",
    exchangeIntro: "Selected conference organization, invited talks, and academic exchange activities.",
    backTop: "Back to top",
    pdf: "PDF",
    slides: "Slides",
    pdfSearch: "Find PDF",
    papers: "papers",
    unranked: "Unranked",
  },
};

const publications = [
  {
    year: 2026,
    month: 12,
    title: "BinSE: Robust Binary Code Similarity Detection for Semantic Substitutions",
    rank: "CCF A",
    authors: "Zhenhao Luo, Pengfei Wang, Baosheng Wang, Wei Xie, Xu Zhou, Zixuan Liang, Shuhui Chen",
    venue: "IEEE Transactions on Information Forensics and Security (TIFS)",
    pdf: "assets/papers/binse-tifs-2026.pdf",
    corresponding: true,
  },
  {
    year: 2026,
    month: 12,
    title: "Salience Induction in Multi-Hop RAG Agents: Truth-Preserving Binding Attacks and Defense",
    rank: "CCF A",
    authors: "Xingfu Zhou, Pengfei Wang, Yuan Zhou, Wei Xie, Xu Zhou",
    venue: "IEEE Transactions on Information Forensics and Security (TIFS)",
    pdf: "assets/papers/salience-induction-tifs-2026.pdf",
    corresponding: true,
  },
  {
    year: 2027,
    month: 2,
    title: "Will This Answer Survive More Search? Forecasting Evidence Fragility in Generative Search",
    rank: "CCF A",
    authors: "Xingfu Zhou, Pengfei Wang",
    venue: "AAAI Conference on Artificial Intelligence (AAAI) 2027",
    pdf: "assets/papers/will-this-answer-survive-more-search-aaai-2027.pdf",
    corresponding: true,
  },
  {
    year: 2026,
    month: 11,
    title: "Epistemic-Stance Poisoning: A Stealthy Residual Channel that Derails Multi-Hop LLM Agents",
    rank: "CCF C",
    authors: "Xingfu Zhou, Pengfei Wang",
    venue: "Pacific Rim International Conference on Artificial Intelligence (PRICAI) 2026",
    pdf: "assets/papers/epistemic-stance-poisoning-pricai-2026.pdf",
    corresponding: true,
  },
  {
    year: 2026,
    month: 11,
    title: "智能体驱动的自动化渗透测试：进展、挑战与展望",
    rank: "Unranked",
    authors: "王鹏飞, 张文华, 王恩泽, 周源, 陈安莹, 夏天, 陶仪, 解炜",
    venue: "计算机工程 (Computer Engineering)",
    pdf: "assets/papers/agent-driven-penetration-testing-survey.pdf",
    corresponding: true,
  },
  {
    year: 2026,
    month: 7,
    title: "MulDeco: A Multi-Agent Program Optimizer for File-Level Binary Decompilation",
    rank: "CCF C",
    authors: "Yifan Li, Pengfei Wang, Junyang Qiu, Wei Xie, Jianming Zheng, Shuitao Gan",
    venue: "International Conference on Knowledge Science, Engineering and Management (KSEM) 2026",
    pdf: "assets/papers/muldeco.pdf",
  },
  {
    year: 2026,
    month: 12,
    title: "Automatic Web Vulnerability Validation with Knowledge-augmented LLM Agent",
    rank: "Unranked",
    authors: "Y Zhou, P Wang, R Chen, Z Wei, L Wen, S Chen",
    venue: "ICEENG 2026",
    pdf: "assets/papers/automatic-web-vulnerability-validation.pdf",
    slides: "assets/papers/kawve-presentation.pptx",
    corresponding: true,
  },
  {
    year: 2026,
    month: 12,
    title: "DUA: Automated Jailbreak via Dual-Use Ambiguity and Semantic-Operational Disentanglement",
    rank: "Unranked",
    authors: "S Ma, W Liu, W Xie, L Wen, P Wang, R Chen, S Chen",
    venue: "ICEENG 2026",
    pdf: "https://scholar.google.com/scholar?q=%22DUA%3A+Automated+Jailbreak+via+Dual-Use+Ambiguity%22+pdf",
    search: true,
  },
  {
    year: 2026,
    month: 12,
    title: "AES-iGCM: Enabling Fine-Grained TLS Inspection via Split Encryption-Authentication Keys",
    rank: "Unranked",
    authors: "X Tang, R Chen, W Xie, S Chen, P Wang, Z Wei, L Wen",
    venue: "ICEENG 2026",
    pdf: "https://scholar.google.com/scholar?q=%22AES-iGCM%22+pdf",
    search: true,
  },
  {
    year: 2026,
    month: 1,
    title: "S2F: Principled Hybrid Testing With Fuzzing, Symbolic Execution, and Sampling",
    rank: "Unranked",
    authors: "L Wang, Y Zhang, K Li, Z Chen, X Zhou, P Wang, G Song, J Wang",
    venue: "arXiv:2601.10068",
    pdf: "https://arxiv.org/pdf/2601.10068",
  },
  {
    year: 2026,
    title: "PortRush: Detect Write Port Contention Side-Channel Vulnerabilities via Hardware Fuzzing",
    month: 2,
    rank: "CCF A",
    authors: "Peihong Lin, Pengfei Wang, Lei Zhou, Gen Zhang, Xu Zhou, Wei Xie, Zhiyuan Jiang, Kai Lu",
    venue: "NDSS 2026",
    pdf: "https://www.ndss-symposium.org/wp-content/uploads/2026-f587-paper.pdf",
  },
  {
    year: 2026,
    title: "Not All Paths Are Equal: Multi-path Optimization for Directed Hybrid Fuzzing",
    month: 1,
    rank: "CCF A",
    authors: "Peihong Lin, Pengfei Wang, Xu Zhou, Wei Xie, Gen Zhang, Kai Lu",
    venue: "ACM Transactions on Software Engineering and Methodology (TOSEM)",
    pdf: "https://dl.acm.org/doi/pdf/10.1145/3735555",
  },
  {
    year: 2025,
    month: 11,
    title: "When Control Flows Deviate: Directed Grey-box Fuzzing with Probabilistic Reachability Analysis",
    rank: "CCF A",
    authors: "Peihong Lin, Pengfei Wang, Xu Zhou, Wei Xie, Xiang Ren, Kai Lu",
    venue: "ASE 2025",
    pdf: "assets/papers/bingo-ase-2025.pdf",
    corresponding: true,
  },
  {
    year: 2025,
    month: 12,
    title: "Reasoning-Style Poisoning of LLM Agents via Stealthy Style Transfer: Process-Level Attacks and Runtime Monitoring in RSV Space",
    rank: "Unranked",
    authors: "X Zhou, P Wang",
    venue: "arXiv:2512.14448",
    pdf: "https://arxiv.org/pdf/2512.14448",
  },
  {
    year: 2025,
    month: 10,
    title: "Learning from the Packet Sequences: Diffusion Model-Based Protocol Greybox Fuzzing",
    rank: "CCF C",
    authors: "X Ren, P Wang, P Lin, X Zhou, W Xie",
    venue: "IPCCC 2025",
    pdf: "assets/papers/spirefuzz-ipccc-2025.pdf",
    corresponding: true,
  },
  {
    year: 2025,
    month: 6,
    title: "A Directed Greybox Fuzzer for Windows Applications",
    rank: "Unranked",
    authors: "X Ren, P Wang, X Zhou, K Lu",
    venue: "Scientific Reports 15, 24349",
    pdf: "assets/papers/windgf.pdf",
    corresponding: true,
  },
  {
    year: 2025,
    month: 5,
    title: "VDFUZZ: Visual Directed Fuzzer for Understanding and Intervening Fuzzing",
    rank: "Unranked",
    authors: "X Li, P Wang, B Wang",
    venue: "IEEE ISAIN 2025",
    pdf: "https://scholar.google.com/scholar?q=%22VDFUZZ%3A+Visual+Directed+Fuzzer%22+pdf",
    search: true,
  },
  {
    year: 2025,
    month: 3,
    title: "Constructing Arbitrary Write via Puppet Objects and Delivering Gadgets in Linux Kernel",
    rank: "CCF B",
    authors: "D Liu, X Meng, P Wang, X Zhou, W Xie, B Wang",
    venue: "Computers & Security 150, 104189",
    pdf: "assets/papers/pode-computers-security-2024.pdf",
  },
  {
    year: 2025,
    title: "Efficient Forward-Edge Control-Flow Integrity for COTS Binaries via Arm BTI",
    month: 1,
    rank: "CCF A",
    authors: "Tai Yue, Kai Lu, Zhenyu Ning, Pengfei Wang, Lei Zhou, Xu Zhou, Yaohua Wang, Fengwei Zhang, Gen Zhang",
    venue: "IEEE Transactions on Information Forensics and Security (TIFS)",
    pdf: "https://cse.sustech.edu.cn/faculty/~zhangfw/paper/mobius-tifs25.pdf",
  },
  {
    year: 2023,
    month: 12,
    title: "BlockMatch: A Fine-grained Binary Code Similarity Detection Approach Using Contrastive Learning for Basic Block Matching",
    rank: "Unranked",
    authors: "Z Luo, P Wang, W Xie, X Zhou, B Wang",
    venue: "Applied Sciences 13(23), 12751",
    pdf: "https://www.mdpi.com/2076-3417/13/23/12751/pdf",
  },
  {
    year: 2023,
    month: 11,
    title: "A Survey of the Security Analysis of Embedded Devices",
    rank: "Unranked",
    authors: "X Zhou, P Wang, L Zhou, P Xun, K Lu",
    venue: "Sensors 23(22), 9221",
    pdf: "https://www.mdpi.com/1424-8220/23/22/9221/pdf",
  },
  {
    year: 2023,
    month: 9,
    title: "IoTSim: Internet of Things-Oriented Binary Code Similarity Detection with Multiple Block Relations",
    rank: "Unranked",
    authors: "Z Luo, P Wang, W Xie, X Zhou, B Wang",
    venue: "Sensors 23(18), 7789",
    pdf: "https://www.mdpi.com/1424-8220/23/18/7789/pdf",
  },
  {
    year: 2023,
    month: 8,
    title: "ReForker: Patching x86_64 Binaries with the Fork Server to Improve Hardware-Assisted Fuzzing through Trampoline-Based Binary Rewriting",
    rank: "Unranked",
    authors: "T Yue, P Wang, L Zhou, X Zhou, G Zhang, K Lu, H Wu",
    venue: "ICNS 2023",
    pdf: "assets/papers/reforker-2023.pdf",
  },
  {
    year: 2023,
    month: 4,
    title: "SAViP: Semantic-aware Vulnerability Prediction for Binary Programs with Neural Networks",
    rank: "Unranked",
    authors: "X Zhou, B Duan, X Wu, P Wang",
    venue: "Applied Sciences 13(4), 2271",
    pdf: "https://www.mdpi.com/2076-3417/13/4/2271/pdf",
  },
  {
    year: 2022,
    month: 12,
    title: "ERACE: Toward Facilitating Exploit Generation for Kernel Race Vulnerabilities",
    rank: "Unranked",
    authors: "D Liu, P Wang, X Zhou, B Wang",
    venue: "Applied Sciences 12(23), 11925",
    pdf: "https://www.mdpi.com/2076-3417/12/23/11925/pdf",
  },
  {
    year: 2022,
    month: 10,
    title: "EtWExplorer: Multi-Priority Scheduling Path Exploration Technology Based on Abstract Syntax Tree Analysis",
    rank: "Unranked",
    authors: "X He, P Wang, K Lu, X Zhou",
    venue: "Applied Sciences 12(19), 10182",
    pdf: "https://www.mdpi.com/2076-3417/12/19/10182/pdf",
  },
  {
    year: 2022,
    month: 10,
    title: "Obfuzzer: Object-Oriented Hybrid Fuzzer for Binaries",
    rank: "Unranked",
    authors: "X He, P Wang, K Lu, X Zhou",
    venue: "Applied Sciences 12(19), 9782",
    pdf: "https://www.mdpi.com/2076-3417/12/19/9782/pdf",
  },
  {
    year: 2022,
    month: 4,
    title: "ovaflow: Detecting Memory Corruption Bugs with Fuzzing-based Taint Inference",
    rank: "CCF B",
    authors: "G Zhang, P Wang, T Yue, X Kong, X Zhou, K Lu",
    venue: "Journal of Computer Science and Technology 37(2), 405-422",
    pdf: "assets/papers/ovaflow-jcst-2022.pdf",
  },
  {
    year: 2021,
    month: 7,
    title: "SIoTFuzzer: Fuzzing Web Interface in IoT Firmware via Stateful Message Generation",
    rank: "Unranked",
    authors: "H Zhang, K Lu, X Zhou, Q Yin, P Wang, T Yue",
    venue: "Applied Sciences 11(7), 3120",
    pdf: "https://www.mdpi.com/2076-3417/11/7/3120/pdf",
  },
  {
    year: 2020,
    month: 8,
    title: "SHFuzz: Selective Hybrid Fuzzing with Branch Scheduling Based on Binary Instrumentation",
    rank: "Unranked",
    authors: "X Mi, B Wang, Y Tang, P Wang, B Yu",
    venue: "Applied Sciences 10(16), 5449",
    pdf: "https://www.mdpi.com/2076-3417/10/16/5449/pdf",
  },
  {
    year: 2019,
    month: 11,
    title: "Poster: Fuzzing IoT Firmware via Multi-stage Message Generation",
    rank: "Unranked",
    authors: "B Yu, P Wang, T Yue, Y Tang",
    venue: "ACM CCS 2019 Poster",
    pdf: "assets/papers/iothunter-ccs-2019.pdf",
  },
  {
    year: 2019,
    month: 7,
    title: "LearnAFL: Greybox Fuzzing with Knowledge Enhancement",
    rank: "Unranked",
    authors: "T Yue, Y Tang, B Yu, P Wang, E Wang",
    venue: "IEEE Access 7, 117029-117043",
    pdf: "https://ieeexplore.ieee.org/stamp/stamp.jsp?tp=&arnumber=8802071",
  },
  {
    year: 2024,
    month: 2,
    title: "DeepGo: Predictive Directed Greybox Fuzzing",
    rank: "CCF A",
    authors: "Peihong Lin, Pengfei Wang, Xu Zhou, Wei Xie, Gen Zhang, Kai Lu",
    venue: "NDSS 2024",
    pdf: "https://www.ndss-symposium.org/wp-content/uploads/2024-514-paper.pdf",
    slides: "https://www.ndss-symposium.org/wp-content/uploads/2024-514-slides.pdf",
  },
  {
    year: 2024,
    title: "ARMOR: Protecting Software Against Hardware Tracing Techniques",
    month: 4,
    rank: "CCF A",
    authors: "Tai Yue, Fengwei Zhang, Zhenyu Ning, Pengfei Wang, Xu Zhou, Kai Lu, Lei Zhou",
    venue: "IEEE Transactions on Information Forensics and Security (TIFS)",
    pdf: "https://wpengfei.netlify.app/publication/armor-protecting-software-against-hardware-tracing-techniques/armor.pdf",
  },
  {
    year: 2024,
    title: "INSTILLER: Towards Efficient and Realistic RTL Fuzzing",
    month: 7,
    rank: "CCF A",
    authors: "Gen Zhang, Pengfei Wang, Tai Yue, Danjun Liu, Yubei Guo, Kai Lu",
    venue: "IEEE Transactions on Computer-Aided Design of Integrated Circuits and Systems (TCAD)",
    pdf: "https://wpengfei.netlify.app/publication/instiller-towards-efficient-and-realistic-rtl-fuzzing/instiller.pdf",
  },
  {
    year: 2024,
    title: "HyperGo: Probability-based Directed Hybrid Fuzzing",
    month: 6,
    rank: "CCF B",
    authors: "Peihong Lin, Pengfei Wang, Xu Zhou, Wei Xie, Kai Lu, Gen Zhang",
    venue: "Computers & Security",
    pdf: "https://wpengfei.netlify.app/publication/hypergo-probability-based-directed-hybrid-fuzzing/hypergo.pdf",
  },
  {
    year: 2024,
    title: "Efficiently Rebuilding Coverage in Hardware-Assisted Greybox Fuzzing",
    month: 10,
    rank: "CCF B",
    authors: "Tai Yue, Yibo Jin, Fengwei Zhang, Zhenyu Ning, Pengfei Wang, Xu Zhou, Kai Lu",
    venue: "RAID 2024",
    pdf: "https://raid2024.github.io/papers/raid2024-42.pdf",
    slides: "https://ningzhenyu.github.io/files/stalker-raid24-slides.pdf",
  },
  {
    year: 2023,
    title: "VulHawk: Cross-architecture Vulnerability Detection with Entropy-based Binary Code Search",
    month: 2,
    rank: "CCF A",
    authors: "Zhenhao Luo, Pengfei Wang, Baosheng Wang, Yong Tang, Wei Xie, Xu Zhou, Danjun Liu, Kai Lu",
    venue: "NDSS 2023",
    pdf: "https://www.ndss-symposium.org/wp-content/uploads/2023/02/ndss2023_f415_paper.pdf",
  },
  {
    year: 2023,
    month: 12,
    title: "The Progress, Challenges, and Perspectives of Directed Greybox Fuzzing",
    rank: "CCF B",
    authors: "Pengfei Wang, Xu Zhou, Tai Yue, Peihong Lin, Yingying Liu, Kai Lu",
    venue: "Software Testing, Verification and Reliability (STVR)",
    pdf: "https://wpengfei.netlify.app/publication/the-progress-challenges-and-perspectives-of-directed-greybox-fuzzing/stvr.pdf",
  },
  {
    year: 2022,
    month: 11,
    title: "From Release to Rebirth: Exploiting Thanos Objects in Linux Kernel",
    rank: "CCF A",
    authors: "Danjun Liu, Pengfei Wang, Xu Zhou, Wei Xie, Gen Zhang, Zhenhao Luo, Tai Yue, Baosheng Wang",
    venue: "IEEE Transactions on Information Forensics and Security (TIFS)",
    pdf: "https://wpengfei.netlify.app/publication/from-release-to-rebirth-exploiting-thanos-objects-in-linux-kernel/2022-TIFS-TAODE.pdf",
  },
  {
    year: 2022,
    title: "UltraFuzz: Towards Resource-Saving in Distributed Fuzzing",
    month: 8,
    rank: "CCF A",
    authors: "Xu Zhou, Pengfei Wang, Chenyifan Liu, Tai Yue, Yingying Liu, Congxi Song, Kai Lu, Qidi Yin, Xu Han",
    venue: "IEEE Transactions on Software Engineering (TSE)",
    pdf: "https://wpengfei.netlify.app/publication/ultrafuzz-towards-resource-saving-in-distributed-fuzzing/IEEETrans-submit-final-UltraFuzz.pdf",
  },
  {
    year: 2022,
    title: "MobFuzz: Adaptive Multi-objective Optimization in Gray-box Fuzzing",
    month: 4,
    rank: "CCF A",
    authors: "Gen Zhang, Pengfei Wang, Tai Yue, Xiangdong Kong, Shan Huang, Xu Zhou, Kai Lu",
    venue: "NDSS 2022",
    pdf: "https://dev.ndss-symposium.org/wp-content/uploads/2022-314-paper.pdf",
    slides: "https://wpengfei.netlify.app/publication/mobfuzz-adaptive-multi-objective-optimization-in-gray-box-fuzzing/MobFuzz-NDSS2022-slides.pptx",
  },
  {
    year: 2021,
    title: "MEBS: Uncovering Memory Life-Cycle Bugs in Operating System Kernels",
    month: 11,
    rank: "CCF B",
    authors: "Gen Zhang, Pengfei Wang, Tai Yue, Xu Zhou, Kai Lu",
    venue: "Journal of Computer Science and Technology (JCST)",
    pdf: "assets/papers/mebs-jcst-2021.pdf",
  },
  {
    year: 2021,
    month: 6,
    title: "ARGUS: Assessing Unpatched Vulnerable Devices on the Internet via Efficient Firmware Recognition",
    rank: "CCF C",
    authors: "Wei Xie, Chao Zhang, Pengfei Wang, Zhenhua Wang, Qiang Yang",
    venue: "AsiaCCS 2021",
    pdf: "https://wpengfei.netlify.app/publication/argus-assessing-unpatched-vulnerable-devices-on-the-internet-via-efficient-firmware-recognition/Argus.pdf",
  },
  {
    year: 2021,
    month: 3,
    title: "HashMTI: Scalable Mutation-based Taint Inference with Hash Records",
    rank: "CCF B",
    authors: "Xiangdong Kong, Yong Tang, Pengfei Wang, Shuning Wei, Tai Yue",
    venue: "SANER 2021",
    pdf: "https://wpengfei.netlify.app/publication/hashmti-scalable-mutation-based-taint-inference-with-hash-records/HashMTI-saner2021.pdf",
  },
  {
    year: 2020,
    title: "EcoFuzz: Adaptive Energy-Saving Greybox Fuzzing as a Variant of the Adversarial Multi-Armed Bandit",
    month: 8,
    rank: "CCF A",
    authors: "Tai Yue, Pengfei Wang, Yong Tang, Enze Wang, Bo Yu, Kai Lu, Xu Zhou",
    venue: "USENIX Security 2020",
    pdf: "https://www.usenix.org/system/files/sec20-yue.pdf",
    slides: "https://www.usenix.org/system/files/sec20_slides_yue.pdf",
  },
  {
    year: 2020,
    month: 10,
    title: "Sabotaging the System Boundary: A Study of the Inter-boundary Vulnerability",
    rank: "CCF C",
    authors: "Pengfei Wang, Xu Zhou, Kai Lu",
    venue: "Journal of Information Security and Applications (JISA)",
    pdf: "https://wpengfei.netlify.app/publication/sabotaging-the-system-boundary-a-study-of-the-inter-boundary-vulnerability/JISA.pdf",
  },
  {
    year: 2019,
    month: 8,
    title: "AVPredictor: Comprehensive Prediction and Detection of Atomicity Violations",
    rank: "CCF C",
    authors: "Pengfei Wang, Jens Krinke, Xu Zhou, Kai Lu",
    venue: "Concurrency and Computation: Practice and Experience",
    pdf: "https://wpengfei.netlify.app/publication/avpredictor-comprehensive-prediction-and-detection-of-atomicity-violations/cpe19-accepted.pdf",
  },
  {
    year: 2019,
    month: 4,
    title: "DFTracker: Detecting Double-Fetch Bugs by Multi-Taints Parallel Tracking",
    rank: "CCF C",
    authors: "Pengfei Wang, Kai Lu, Gen Li, Xu Zhou",
    venue: "Frontiers of Computer Science",
    pdf: "https://wpengfei.netlify.app/publication/dftracker-detecting-double-fetch-bugs-by-multi-taints-parallel-tracking/fcs-final.pdf",
  },
  {
    year: 2018,
    month: 6,
    title: "DFTinker: Detecting and Fixing Double-fetch Bugs in an Automated Way",
    rank: "CCF C",
    authors: "Yingqi Luo, Pengfei Wang, Xu Zhou, Kai Lu",
    venue: "WASA 2018",
    pdf: "https://wpengfei.netlify.app/publication/dftinker-detecting-and-fixing-double-fetch-bugs-in-an-automated-way/Final_version.pdf",
  },
  {
    year: 2018,
    month: 3,
    title: "Untrusted Hardware Causes Double-fetch Problems in the I/O Memory",
    rank: "CCF B",
    authors: "Kai Lu, Pengfei Wang, Gen Li, Xu Zhou",
    venue: "Journal of Computer Science and Technology (JCST)",
    pdf: "https://wpengfei.netlify.app/publication/untrusted-hardware-causes-double-fetch-problems-in-the-i-o-memory/jcst-final.pdf",
  },
  {
    year: 2017,
    month: 12,
    title: "A Survey of the Double-Fetch Vulnerabilities",
    rank: "CCF C",
    authors: "Pengfei Wang, Kai Lu, Gen Li, Xu Zhou",
    venue: "Concurrency and Computation: Practice and Experience",
    pdf: "https://scholar.google.com/scholar?q=%22A+survey+of+the+double-fetch+vulnerabilities%22+pdf",
    search: true,
  },
  {
    year: 2017,
    title: "How Double-Fetch Situations Turn into Double-Fetch Vulnerabilities: A Study of Double Fetches in the Linux Kernel",
    month: 8,
    rank: "CCF A",
    authors: "Pengfei Wang, Jens Krinke, Kai Lu, Gen Li, Steve Dodier-Lazaro",
    venue: "USENIX Security 2017",
    pdf: "https://www.usenix.org/system/files/conference/usenixsecurity17/sec17-wang.pdf",
    slides: "https://www.usenix.org/sites/default/files/conference/protected-files/usenixsecurity_slides_wang_pengfei_.pdf",
  },
];

const exchangeActivities = [
  {
    year: 2019,
    month: 11,
    titleZh: "赴伦敦参加ACM CCS 2019",
    titleEn: "Attending ACM CCS 2019 in London",
    bodyZh: "2019年11月11日至15日，赴英国伦敦参加ACM计算机与通信安全会议（ACM CCS 2019）。",
    bodyEn: "From November 11 to 15, 2019, attended the ACM Conference on Computer and Communications Security (ACM CCS 2019) in London, United Kingdom.",
    label: "ACM CCS 2019",
    images: ["assets/exchange/ccs-2019-01.jpg"],
  },
  {
    year: 2025,
    month: 9,
    titleZh: "承办第三届中国网络大会（ChinaNet 2025）“网络设备安全性分析”分论坛并作报告",
    titleEn: "Organizing the Network Equipment Security Analysis Forum at ChinaNet 2025",
    bodyZh: "2025年9月13日，在第三届中国网络大会（ChinaNet 2025）承办“网络设备安全性分析”分论坛，并作“面向物联网设备固件的智能化定向模糊测试”报告。",
    bodyEn: "On September 13, 2025, organized the Network Equipment Security Analysis Forum at the 3rd ChinaNet 2025 and gave a talk on intelligent directed fuzzing for IoT device firmware.",
    label: "ChinaNet 2025",
    images: [
      "assets/exchange/chinanet-2025-01.JPG",
      "assets/exchange/chinanet-2025-02.JPG",
      "assets/exchange/chinanet-2025-03.JPG",
    ],
  },
  {
    year: 2026,
    month: 9,
    titleZh: "承办第八届网络空间安全创新“纵横”论坛“固件仿真与安全性分析”分论坛",
    titleEn: "Convening the Firmware Emulation and Security Analysis Forum at the 8th Zongheng Forum",
    bodyZh: "2026年9月4日，作为论坛召集人承办第八届网络空间安全创新“纵横”论坛中的“固件仿真与安全性分析”分论坛。所著论文《智能体安全威胁及发展趋势分析》获纵横论坛激励计划论文。",
    bodyEn: "On September 4, 2026, served as forum convener for the Firmware Emulation and Security Analysis Forum at the 8th Cyberspace Security Innovation Zongheng Forum. The paper \"Analysis of Security Threats and Development Trends of Agents\" received a Zongheng Forum incentive-plan paper award.",
    label: "Zongheng Forum 2026",
    images: [
      "assets/exchange/zongheng-2026-01.jpg",
      "assets/exchange/zongheng-2026-02.jpg",
      "assets/exchange/zongheng-2026-03.jpg",
    ],
  },
  {
    year: 2026,
    month: 5,
    titleZh: "赴开罗参加2026年度智能计算和网络空间安全创新学术会议（ICEENG-IICC 2026）并作论文宣讲",
    titleEn: "Attending ICEENG-IICC 2026 in Cairo and presenting a paper",
    bodyZh: "2026年5月11日至5月14日，赴开罗参加由开罗军事技术学院承办的2026年度智能计算和网络空间安全创新学术会议（ICEENG-IICC 2026），并作论文宣讲。",
    bodyEn: "From May 11 to May 14, 2026, attended ICEENG-IICC 2026 in Cairo, hosted by the Military Technical College, and presented a paper.",
    label: "ICEENG-IICC 2026",
    images: [
      "assets/exchange/iceeng-2026-01.jpg",
      "assets/exchange/iceeng-2026-02.jpg",
      "assets/exchange/iceeng-2026-03.jpg",
    ],
  },
  {
    year: 2017,
    month: 6,
    titleZh: "参加网安国际（InForSec）学术交流活动并作报告",
    titleEn: "Presenting at the InForSec academic exchange event",
    bodyZh: "2017年6月10日，参加网安国际（InForSec）学术交流活动并作报告。",
    bodyEn: "On June 10, 2017, attended the InForSec academic exchange event and gave a research presentation.",
    label: "InForSec 2017",
    images: [
      "assets/exchange/inforsec-2017-01.jpg",
      "assets/exchange/inforsec-2017-02.jpg",
      "assets/exchange/inforsec-2017-03.jpg",
    ],
  },
  {
    year: 2017,
    month: 8,
    titleZh: "参加第26届USENIX Security Symposium并进行论文宣讲与Poster展示",
    titleEn: "Presenting a paper and poster at the 26th USENIX Security Symposium",
    bodyZh: "2017年8月16日至21日，赴加拿大温哥华参加第26届USENIX Security Symposium，进行论文大会宣讲并展示Poster。",
    bodyEn: "From August 16 to 21, 2017, attended the 26th USENIX Security Symposium in Vancouver, Canada, presented the paper in a conference session, and presented a poster.",
    label: "USENIX Security 2017",
    images: [
      "assets/exchange/usenix-security-2017-01.jpg",
      "assets/exchange/usenix-security-2017-02.jpg",
      "assets/exchange/usenix-security-2017-03.jpg",
    ],
  },
  {
    year: 2017,
    month: 8,
    titleZh: "参加第六届中国互联网学术会议（CCF ICoC 2017）并作报告",
    titleEn: "Attending and presenting at the 6th Internet Conference of China (CCF ICoC 2017)",
    bodyZh: "2017年8月29日，参加第六届中国互联网学术会议（CCF ICoC 2017）并作学术报告。",
    bodyEn: "On August 29, 2017, attended the 6th Internet Conference of China (CCF ICoC 2017) and gave a research presentation.",
    label: "CCF ICoC 2017",
    images: [
      "assets/exchange/icoc-2017-01.jpg",
      "assets/exchange/icoc-2017-02.jpg",
    ],
  },
];

let currentLang = localStorage.getItem("homepage-lang") || "zh";

const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const langToggle = document.querySelector("[data-lang-toggle]");
const tabButtons = [...document.querySelectorAll("[data-tab]")];
const tabPanels = [...document.querySelectorAll("[data-panel]")];
const publicationRoot = document.querySelector("[data-publications]");
const exchangeRoot = document.querySelector("[data-exchange]");
const photoLightbox = document.querySelector("[data-photo-lightbox]");
const photoLightboxImage = document.querySelector("[data-photo-lightbox-image]");
const photoClose = document.querySelector("[data-photo-close]");
const photoPrev = document.querySelector("[data-photo-prev]");
const photoNext = document.querySelector("[data-photo-next]");
const photoCounter = document.querySelector("[data-photo-counter]");
let activePhotos = [];
let publicationView = "selected";
let exchangeTimer;
let activePhotoIndex = 0;
let photoOpener = null;

document.querySelector("[data-year]").textContent = new Date().getFullYear();

function applyLanguage() {
  document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const text = translations[currentLang][node.dataset.i18n];
    if (text) node.textContent = text;
  });
  langToggle.textContent = currentLang === "zh" ? "EN" : "中文";
  const photoLabels = currentLang === "zh" ? ["上一张", "下一张", "关闭", "活动照片"] : ["Previous photo", "Next photo", "Close", "Activity photos"];
  [photoPrev, photoNext, photoClose].forEach((button, index) => {
    button.setAttribute("aria-label", photoLabels[index]);
    button.title = photoLabels[index];
  });
  photoLightbox.setAttribute("aria-label", photoLabels[3]);
  localStorage.setItem("homepage-lang", currentLang);
  renderPublications();
  renderExchange();
}

function renderPublications() {
  const rankOrder = { "CCF A": 0, "CCF B": 1, "CCF C": 2, Unranked: 3 };
  const eligiblePapers = publications.filter((paper) => !/arxiv/i.test(paper.venue));
  document.querySelectorAll("[data-publication-view]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.publicationView === publicationView));
  });
  if (publicationView === "selected") {
    publicationRoot.innerHTML = eligiblePapers
      .filter((paper) => paper.rank === "CCF A" || paper.rank === "CCF B")
      .sort(comparePublicationDates)
      .map(renderPaper).join("");
    return;
  }
  const sortedPapers = eligiblePapers.sort((a, b) =>
    b.year - a.year ||
    (rankOrder[a.rank] ?? 4) - (rankOrder[b.rank] ?? 4) ||
    (b.month ?? 0) - (a.month ?? 0) ||
    (b.day ?? 0) - (a.day ?? 0),
  );
  const grouped = sortedPapers.reduce((years, paper) => {
    if (!years.has(paper.year)) years.set(paper.year, []);
    years.get(paper.year).push(paper);
    return years;
  }, new Map());
  publicationRoot.innerHTML = [...grouped.entries()]
    .map(([year, papers], index) => `
      <details class="year-group" ${index === 0 ? "open" : ""}>
        <summary>
          <span>${year}</span>
          <span>${papers.length} ${translations[currentLang].papers}</span>
        </summary>
        <div class="year-papers">
          ${papers.map(renderPaper).join("")}
        </div>
      </details>
    `)
    .join("");
}

function comparePublicationDates(a, b) {
  return b.year - a.year || (b.month ?? 0) - (a.month ?? 0) || (b.day ?? 0) - (a.day ?? 0);
}

function renderPaper(paper) {
  return `
            <article class="publication">
              <p class="publication-date">${formatPublicationDate(paper)}</p>
              <h3>${paper.title}${paper.rank !== "Unranked" ? ` <span class="rank">(${paper.rank})</span>` : ""}</h3>
              <p class="authors">${formatAuthors(paper)}</p>
              <p class="venue">${formatVenue(paper.venue)}</p>
              ${paper.pdf && !paper.search || paper.slides ? `
                <div class="paper-links">
                  ${paper.pdf && !paper.search ? `<a href="${paper.pdf}" target="_blank" rel="noreferrer">${translations[currentLang].pdf}</a>` : ""}
                  ${paper.slides ? `<a href="${paper.slides}" target="_blank" rel="noreferrer">${translations[currentLang].slides}</a>` : ""}
                </div>
              ` : ""}
            </article>
          `;
}

function formatPublicationDate(paper) {
  if (!paper.month) return currentLang === "zh" ? `${paper.year}年（月份待确认）` : `${paper.year} (month pending)`;
  return currentLang === "zh" ? `${paper.year}年${String(paper.month).padStart(2, "0")}月` : `${paper.year}-${String(paper.month).padStart(2, "0")}`;
}

function formatAuthors(paper) {
  return paper.authors.replace(/\bPengfei Wang\b|\bPF Wang\b|\bP Wang\b|王鹏飞/g, (name) => {
    const star = paper.corresponding ? "<sup>*</sup>" : "";
    return `<strong>${name === "王鹏飞" ? name : "Pengfei Wang"}${star}</strong>`;
  });
}

function formatVenue(venue) {
  const venueMap = [
    [/^NDSS( \d{4})?$/, "Network and Distributed System Security Symposium (NDSS)$1"],
    [/^USENIX Security( \d{4})?$/, "USENIX Security Symposium (USENIX Security)$1"],
    [/^ASE 2025$/, "IEEE/ACM International Conference on Automated Software Engineering (ASE) 2025"],
    [/^IPCCC 2025$/, "IEEE International Performance, Computing, and Communications Conference (IPCCC) 2025"],
    [/^SANER 2021$/, "IEEE International Conference on Software Analysis, Evolution and Reengineering (SANER) 2021"],
    [/^ICEENG 2026$/, "International Conference for Innovations in Intelligent Engineering (ICEENG) 2026"],
    [/^RAID 2024$/, "International Symposium on Research in Attacks, Intrusions and Defenses (RAID) 2024"],
    [/^IEEE ISAIN 2025$/, "IEEE International Seminar on Artificial Intelligence, Networking and Communications (ISAIN) 2025"],
    [/^ACM CCS 2019 Poster$/, "ACM Conference on Computer and Communications Security (CCS) 2019 Poster"],
    [/^AsiaCCS 2021$/, "ACM Asia Conference on Computer and Communications Security (AsiaCCS) 2021"],
    [/^ICNS 2023$/, "International Conference on Network Security (ICNS) 2023"],
    [/^WASA 2018$/, "International Conference on Wireless Algorithms, Systems, and Applications (WASA) 2018"],
    [/^Computers & Security$/, "Computers & Security (C&S)"],
    [/^Scientific Reports/, "Scientific Reports (Sci. Rep.)"],
    [/^Applied Sciences/, "Applied Sciences (Appl. Sci.)"],
    [/^Sensors/, "Sensors (Sensors)"],
    [/^IEEE Access/, "IEEE Access (IEEE Access)"],
    [/^Frontiers of Computer Science$/, "Frontiers of Computer Science (FCS)"],
    [/^Concurrency and Computation: Practice and Experience$/, "Concurrency and Computation: Practice and Experience (CCPE)"],
    [/^Journal of Information Security and Applications/, "Journal of Information Security and Applications (JISA)"],
    [/^Journal of Computer Science and Technology/, "Journal of Computer Science and Technology (JCST)"],
  ];
  for (const [pattern, replacement] of venueMap) {
    if (pattern.test(venue)) return venue.replace(pattern, replacement);
  }
  return venue;
}

function renderExchange() {
  if (!exchangeRoot) return;
  clearInterval(exchangeTimer);
  exchangeRoot.innerHTML = [...exchangeActivities]
    .sort((a, b) => b.year - a.year || b.month - a.month)
    .map((activity) => `
      <article class="exchange-activity">
        <div>
          <p class="exchange-date">${activity.year}.${String(activity.month).padStart(2, "0")}</p>
          <h3>${currentLang === "zh" ? activity.titleZh : activity.titleEn}</h3>
          <p>${currentLang === "zh" ? activity.bodyZh : activity.bodyEn}</p>
        </div>
        <div class="exchange-slideshow">
          <button class="exchange-photo-grid" type="button" aria-label="${currentLang === 'zh' ? '放大照片：' : 'Enlarge photo: '}${activity.label}" data-slide-index="0">${activity.images.map((image, index) => `<img src="${image}" alt="${activity.label}" loading="lazy" class="${index === 0 ? 'is-active' : ''}">`).join("")}</button>
        </div>
      </article>
    `)
    .join("");
  exchangeTimer = setInterval(() => {
    if (document.hidden || !photoLightbox.hidden || !exchangeRoot.closest(".tab-panel").classList.contains("is-active")) return;
    exchangeRoot.querySelectorAll(".exchange-photo-grid").forEach((gallery) => {
      const images = [...gallery.querySelectorAll("img")];
      if (images.length < 2) return;
      const current = Number(gallery.dataset.slideIndex);
      const next = (current + 1) % images.length;
      images[current].classList.remove("is-active");
      images[current].classList.add("is-exiting");
      images[next].classList.add("is-active");
      setTimeout(() => images[current].classList.remove("is-exiting"), 650);
      gallery.dataset.slideIndex = String(next);
    });
  }, 5000);
}

function showPhoto(index) {
  if (!activePhotos.length) return;
  activePhotoIndex = (index + activePhotos.length) % activePhotos.length;
  const image = activePhotos[activePhotoIndex];
  photoLightboxImage.src = image.src;
  photoLightboxImage.alt = image.alt;
  photoPrev.hidden = photoNext.hidden = activePhotos.length < 2;
  photoCounter.textContent = `${activePhotoIndex + 1} / ${activePhotos.length}`;
}

function closePhotoLightbox() {
  photoLightbox.hidden = true;
  photoLightboxImage.removeAttribute("src");
  document.body.style.overflow = previousBodyOverflow;
  photoOpener?.focus();
  activePhotos = [];
}

let previousBodyOverflow = "";
photoPrev.addEventListener("click", () => showPhoto(activePhotoIndex - 1));
photoNext.addEventListener("click", () => showPhoto(activePhotoIndex + 1));

document.addEventListener("click", (event) => {
  const gallery = event.target.closest(".exchange-photo-grid");
  const image = gallery?.querySelector("img.is-active");
  if (image) {
    activePhotos = [...gallery.querySelectorAll("img")];
    photoOpener = gallery;
    showPhoto(activePhotos.indexOf(image));
    photoLightbox.hidden = false;
    previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    photoClose.focus();
  }
  if (event.target === photoLightbox || event.target === photoClose) closePhotoLightbox();
});

document.addEventListener("keydown", (event) => {
  if (photoLightbox.hidden) return;
  if (event.key === "Escape") closePhotoLightbox();
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    showPhoto(activePhotoIndex + (event.key === "ArrowLeft" ? -1 : 1));
  }
  if (event.key === "Tab") {
    const buttons = [photoClose, photoPrev, photoNext].filter((button) => !button.hidden);
    const index = buttons.indexOf(document.activeElement);
    event.preventDefault();
    buttons[(index + (event.shiftKey ? -1 : 1) + buttons.length) % buttons.length].focus();
  }
});

function openTab(name) {
  tabButtons.forEach((button) => button.classList.toggle("is-active", button.dataset.tab === name));
  tabPanels.forEach((panel) => panel.classList.toggle("is-active", panel.dataset.panel === name));
}

navToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(open));
});

nav.addEventListener("click", () => {
  nav.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
});

document.querySelectorAll("[data-open-tab]").forEach((link) => {
  link.addEventListener("click", () => openTab(link.dataset.openTab));
});

tabButtons.forEach((button) => {
  button.addEventListener("click", () => openTab(button.dataset.tab));
});

langToggle.addEventListener("click", () => {
  currentLang = currentLang === "zh" ? "en" : "zh";
  applyLanguage();
});

document.querySelectorAll("[data-publication-view]").forEach((button) => {
  button.addEventListener("click", () => {
    publicationView = button.dataset.publicationView;
    renderPublications();
  });
});

applyLanguage();
