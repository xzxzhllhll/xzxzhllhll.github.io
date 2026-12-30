/* 修改这里的个人资料、论文、项目和荣誉，即可更新网站内容。 */
const emotionResearchWork = [
  ["脑电拓扑建模", "在 TAG-Mamba 中学习电极间的连接权重，按节点加权度确定通道扫描顺序。利用持续同调提取电极网络的全局拓扑特征，通过并行卷积分支捕捉局部依赖。在 SEED 上逐项加入电极嵌入、拓扑先验和通道排序，验证三者对情绪识别的贡献。"],
  ["不确定性感知的模态路由", "针对脑电伪迹与面部遮挡，在 UMRA 中通过对比学习对齐脑电与面部视频表征。基于模态不确定性和跨模态一致性，用 PPO 训练路由策略，逐样本选择仅用脑电、仅用视频、脑电主导、视频主导或等权融合。在 DEAP 和 MAHNOB-HCI 上验证跨被试泛化能力。"],
  ["三模态情绪识别", "在 ATSNet 中设计门控局部时序查询编码器，以短时特征检索长程上下文，保留脑电、语音和面部视频中的局部情绪线索。提出可靠性引导的协同融合机制，结合预测熵与最高、次高类别概率之差估计模态可靠性。训练时提高低置信度模态的采样概率，融合时为更可靠的模态组合分配更高权重。通过同一被试内的上下文错配实验，发现语音分支从匹配上下文中获益最明显。在三模态数据集 EAV 及双模态数据集 CREMA-D 和 DEAP 上开展跨被试评估。"]
];
window.PROFILE = {
  name: '朱圣琦', englishName: 'Shengqi Zhu', email: 'zhushengqi2024@ia.ac.cn',
  phone: '13047219526', institution: '中国科学院自动化研究所',
  degree: '模式识别与智能系统 · 硕士研究生',
  research: ['具身智能', '多模态学习', '脑机接口'],
  cv: 'assets/Shengqi_Zhu_CV.pdf?v=cdfe5cfaa2', photo: 'assets/profile.jpg',
  skills: [
    ['Embodied AI / VLA','π0.5、Fast-RUA、OpenVLA-OFT、GR00T、LeRobot。微调动作专家，接入视觉选物工具调用，评估双视角抓放策略。在 UMRA 中使用 PPO 学习模态选择策略。'],
    ['Robotics / Simulation','MuJoCo、robosuite、LIBERO。搭建 Franka Panda 多物体抓放仿真场景，利用 RGB-D 图像定位目标，采集并回放示范轨迹。'],
    ['Inference / Deployment','Python、C 语言、MATLAB、Linux、PyTorch、OpenCV、InternViT、SigLIP 2、DINOv2、CLIP、CUDA Graphs、vLLM、FastAPI。多 GPU 调度与批量推理、STM32 轻量模型部署、FPGA 神经信号定点解码。'],
    ['英语','CET-6 449，CET-4 461。']
  ],
  education: [
    {school:'中国科学院自动化研究所',degree:'模式识别与智能系统 · 硕士',date:'2024.09 – 至今',gpa:'3.62 / 4.0',courses:'高级人工智能、深度学习方法与应用、脑机接口技术、系统与计算神经科学、医学图像分析'},
    {school:'中南大学',degree:'自动化 | 轨道交通信号与技术 | 工学学士',date:'2020.09 – 2024.06',gpa:'3.86 / 4.0',courses:'自动控制原理、信号与系统、测试信号与技术、线性代数、数字信号处理、软件工程'}
  ],
  papers: [
    {id:'atsnet',short:'ATSNet',cvNote:'提出三模态情绪识别网络 ATSNet，以门控局部时序查询捕捉情绪线索，按模态可靠性融合脑电、语音与面部视频特征。',year:'2026',venue:'Expert Systems with Applications',badge:'ESWA',status:'第一作者',type:'article',title:'ATSNet: A reliability-guided fusion network with local temporal querying for multimodal emotion recognition',authors:['Shengqi Zhu','Shuo Zhang','Jingna Mao','Zhiwei Zhang'],image:'assets/atsnet.svg',summary:'面向脑电、面部视频与语音的多模态情绪识别，实现局部时序查询与可靠性引导的融合模块。使用各模态的局部特征选取相关时序上下文，并根据三路信号的可靠程度调整两两交互的权重。',selected:true},
    {id:'tag-mamba',short:'TAG-Mamba',year:'2026',venue:'IEEE Biomedical Circuits and Systems Conference (BioCAS)',badge:'BioCAS',status:'第一作者',type:'inproceedings',title:'TAG-Mamba: A Topology-Aware Graph State Space Model for EEG-Based Emotion Recognition',authors:['Shengqi Zhu','Shuo Zhang','Zhiwei Zhang','Jingna Mao'],image:'assets/tag-mamba.svg',summary:'从脑电电极的空间关系出发，以电极节点度确定序列输入顺序，并将持续同调提取的整体拓扑加入电极特征，使状态空间模型在处理序列时利用电极图的结构信息。',selected:true},
    {id:'umra',short:'UMRA',year:'2026',venue:'IEEE Biomedical Circuits and Systems Conference (BioCAS)',badge:'BioCAS',status:'第一作者',type:'inproceedings',title:'UMRA: An Uncertainty-Aware Modality Routing Agent via Deep Reinforcement Learning for Robust EEG-Facial Emotion Recognition',authors:['Shengqi Zhu','Shuo Zhang','Zhiwei Zhang','Jingna Mao'],image:'assets/umra.svg',summary:'针对脑电与面部视频的可靠程度随样本变化的问题，以两路预测的不确定性和特征一致性为依据，通过深度强化学习为每个样本选择单路识别或双路融合。',selected:true},
    {id:'lightweight',short:'Lightweight MER',year:'2026',venue:'IEEE Biomedical Circuits and Systems Conference (BioCAS)',badge:'BioCAS',status:'第二作者',type:'inproceedings',title:'A Lightweight Multimodal Emotion Recognition Network with Time-Window-Based Voting and Bio-Inspired Decision-Making',authors:['Shuo Zhang','Shengqi Zhu','Zhiwei Zhang','Jingna Mao'],image:'assets/multimodal.svg',summary:'研究轻量化多模态情绪识别网络，结合时间窗投票与生物启发式决策机制。'},
    {id:'wireless-review',short:'Wireless Neural Implants',year:'2024',venue:'Neuroelectronics, 1(1): 0002',badge:'Review',status:'共同第一作者',type:'article',title:'A review of wireless intra-body communication for neural implants',authors:['Chuer Lin','Shengqi Zhu','Cheng Han','Shan Yu','Zhiwei Zhang','Jingna Mao'],image:'assets/neural.svg',summary:'围绕神经植入物的无线体内通信开展综述研究。',equal:true,selected:true}
  ],
  projects:[
    {id:'emotion-research',category:'研究生',title:'基于多模态生理信号的情绪识别算法研究',date:'2025.09—2026.11',role:'算法研究',visual:'脑电 · 面部视频 · 语音',icon:'network',summary:'从脑电电极的空间关系入手，研究面部视频和语音如何补充脑电提供的情绪线索，围绕拓扑建模、不确定性路由与时序融合开展工作。',cvWork:emotionResearchWork,work:emotionResearchWork.map(([,body])=>body),tags:['EEG','Mamba','多模态融合','强化学习']},
    {id:'bidirectional-bci',category:'研究生',title:'可片上信号解码的双向脑机接口系统',date:'2024.09 – 2025.09',role:'系统设计与信号解码',visual:'采集 · 解码 · 刺激',icon:'chip',summary:'基于商用 Intan 电生理芯片与微控制器设计 16 通道双向脑机接口系统，支持 8 通道信号采集与 8 通道可编程刺激。',work:['在 MCU 端部署 spike detection 与数据压缩算法，设计 MATLAB GUI 和串口配置，支持 30 kHz、16 bit 数据传输。','在 FPGA 上通过定点数表示实现 Kalman 滤波、LDA 分类器与 SVM 等算法，进行神经信号实时解码。','参与 PCB 设计，新增开关与商用无线充电模块；通过植入神经电极的大鼠验证系统功能，解码结果可无线传输至上位机。'],tags:['Intan','MCU / FPGA','MATLAB','神经信号解码']},
    {id:'smart-wearable',category:'本科',title:'“芯智疫”智能防疫病房手戴装置系统',date:'本科阶段',role:'国家级大学生创新训练项目 · 第一负责人',visual:'感知 · 识别 · 监测',icon:'pulse',summary:'以 STM32 为主控，构建人体生命体征采集、手势控制手戴设备及远程行为监测系统，实现对病人状态的非接触式监控。',work:['利用离散 Kalman 滤波融合姿态传感器数据，采集人体体征与病房温湿度，通过 UDP、ESP8266 上传至云端。','采集加速度与角速度数据，完成滤波、时间切割及 FFT、自相关、PSD 特征提取。','训练并部署 MLP 手势识别模型至嵌入式设备，准确率约 92%。'],tags:['STM32','ESP8266','Kalman','MLP']},
    {id:'rail-generator',category:'本科',title:'适用于铁路货运列车的盘式轴端发电装置',date:'本科阶段',role:'国家级大学生创新训练项目 · 第一负责人',visual:'自发电 · 储能 · 测速',icon:'circuit',summary:'项目获“华展物流杯”第十七届全国大学生交通运输科技大赛国家级一等奖。设计轴端发电、整流储能与测速定位一体化装置，利用列车车轴转动产生电能。',work:['提出盘式结构的轴端发电装置，利用磁铁与线圈相对运动产生电能。','设计 AC-DC 阶梯式整流储能系统，增设双冗余电路提高可靠性。','设计 STM32 电平转换电路和测速定位装置，实现发电及测速一体化。'],tags:['STM32','AC-DC','电路设计','嵌入式']},
    {id:'rail-laser',category:'本科',title:'基于防抖动系统的列车钢轨激光除锈装置',date:'本科阶段',role:'国家级大学生创新训练项目 · 第一负责人',visual:'压力感知 · 稳定控制',icon:'circuit',summary:'将激光除锈技术用于行进中的列车，针对路况扰动设计防抖动装置。',work:['设计以 51 单片机为主控的控制电路，将弹簧压力信号转换为数字信号。','控制电机正反转及伸缩杆上下移动，维持弹簧压力恒定，实现行进中的防抖动控制。'],tags:['51 单片机','传感器','控制系统']}
  ],
  honors:[
    ['2026.06','中国科学院大学 2025–2026 学年“优秀学生干部”'],
    ['2025.04','中国科学院大学 2024–2025 学年人工智能学院“三好学生”'],
    ['2024.04','中南大学 2023–2024 学年校级优秀团员'],
    ['2024.03','中南大学 2023–2024 学年院级“三好学生”'],
    ['2023.05','“创响中国”中南大学站暨 2022 年大学生创新创业年会 · 一等奖'],
    ['2022.09','中南大学第八届“互联网+”大学生创新创业大赛 · 校级一等奖（高教主赛道）','rail-generator-internet-plus-first'],
    ['2022.08','第五届全国大学生嵌入式芯片与系统设计竞赛（应用赛道） · 中部赛区三等奖','smart-wearable-regional-third'],
    ['2022.07','第六届（2022）全国大学生集成电路创新创业大赛 · 华中赛区三等奖','ic-design-regional-third'],
    ['2022.07','“华展物流杯”第十七届全国大学生交通运输科技大赛 · 国家级一等奖','rail-generator-national-first'],
    ['2022.02','2021 年第五届中南大学智能互联创新大赛 · 校级一等奖','smart-home-campus-first'],
    ['2022','中南大学第十五届交通运输科技大赛 · 校级二等奖','rail-generator-campus-second'],
    ['2021.03','中南大学 2020 年暑期“三下乡”社会实践活动 · 优秀个人','social-practice-outstanding'],
    ['2021','中南大学第十四届交通运输科技大赛 · 校级二等奖','rail-laser-campus-second']
  ],
  service:[
    {title:'生活委员、心理委员',date:'2024.09 – 2025.06',text:'在雁栖湖校区协助班长组织开展班级各项事务。'},
    {title:'生活委员',date:'2020.09 – 2024.06',text:'负责本科同学日常生活管理及班费收支汇总。'},
    {title:'副班导',date:'2021 年',text:'负责低年级学生日常及学习事务管理。'},
    {title:'社会实践中心部长',date:'2021 年至 2024 年 6 月',text:'组织开展学院寒暑假社会实践及返校宣讲活动。'},
    {title:'“三下乡”暑期优秀个人',date:'2021 年暑期',text:'作为团队队长组织开展暑期返乡宣讲工作。'}
  ],
  news:[
    {date:'2026.12',year:'2026',text:'完成 63 导脑电三教师检索与跨被试评测，更新 Fast-RUA 四果选物和 π0.5 抓放回放。',target:'projects~eeg-vla'},
    {date:'2026.12',year:'2026',text:'第一作者论文 ATSNet 发表于 Expert Systems with Applications（ESWA）。',target:'publications~paper-atsnet'},
    {date:'2026.10',year:'2026',text:'TAG-Mamba、UMRA 和轻量化多模态情绪识别三篇论文入选 IEEE BioCAS 2026 海报交流。',target:'publications'},
    {date:'2026.06',year:'2026',text:'获中国科学院大学 2025–2026 学年“优秀学生干部”称号。',target:'cv~honors'},
    {date:'2025.04',year:'2025',text:'获中国科学院大学人工智能学院“三好学生”称号。',target:'cv~honors'},
    {date:'2024.09',year:'2024',text:'进入中国科学院自动化研究所，攻读模式识别与智能系统专业硕士学位。',target:'cv~education'},
    {date:'2024.06',year:'2024',text:'完成中南大学自动化系本科学业。',target:'cv~education'},
    {date:'2022.07',year:'2022',text:'盘式轴端发电装置项目获第十七届全国大学生交通运输科技大赛国家级一等奖。',target:'projects~rail-generator'}
  ]
};
