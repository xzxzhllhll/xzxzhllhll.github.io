/* 论文原图、PDF 和原文摘要；期刊指标与核对来源。 */
(() => {
  const details = {
    atsnet: {
      image:'assets/atsnet-framework.png', pdf:'assets/atsnet.pdf', pdfLabel:'PDF', badge:'ESWA',
      articleNumber:'135681', doi:'https://doi.org/10.1016/j.eswa.2026.135681',
      imageAlt:'ATSNet 论文图 2：可靠性引导的多模态情绪识别架构',
      metrics:'IF 9.4 · JCR Q1 · 中科院计算机科学 1 区 TOP',
      abstract:`Multimodal emotion recognition from audio and video is challenging when vocal and facial expressions are ambiguous. Electroencephalography (EEG) provides complementary physiological information, but integrating these heterogeneous signals requires preserving modality-specific temporal cues and accounting for differences in modality reliability across samples. To address these challenges, the Adaptive Triadic Synergy Network (ATSNet) is introduced as a multimodal learning framework that combines local temporal modeling with reliability-guided fusion. Firstly, we introduce a Gated Local Temporal Query Encoder (GLTQE), which uses local tokens to retrieve temporal context and adaptively regulates the resulting updates through gated refinement. This design preserves local cues while selectively incorporating contextual information. Secondly, we develop a Reliability-Guided Synergy Fusion (RSF) module, which estimates modality reliability for each sample to guide partial-modality sampling during training and the aggregation of pairwise interactions. Under cross-subject evaluation on the EAV dataset, ATSNet achieves 77.64% accuracy, attaining the highest accuracy among the compared state-of-the-art (SOTA) methods. Supplementary experiments on the CREMA-D and DEAP datasets further evaluate its applicability to multimodal settings. The proposed framework can support emotion-aware human–computer interaction through more accurate recognition of users’ emotional states.`
    },
    'tag-mamba': {
      image:'assets/tag-mamba-framework.png',pdf:'assets/tag-mamba.pdf',badge:'BioCAS 2026',
      pages:'1-5', doi:'https://doi.org/10.1109/BioCAS72595.2026.11835329',
      imageAlt:'TAG-Mamba 论文图 1：拓扑感知图状态空间模型架构',
      abstract:`EEG-based emotion recognition faces challenges in modeling the complex spatial-temporal dependencies of brain signals. Existing methods based on Graph Neural Networks (GNNs) are inherently constrained by localized spatial propagation, while standard methods fail to efficiently capture long-range temporal dependencies. Conversely, although Transformers excel at global modeling, their quadratic complexity and lack of explicit topological inductive biases hinder their application to EEG networks. To address these issues, we propose Topology-Aware Graph Mamba framework (TAG-Mamba), which integrates graph serialization, state-space models (SSM), and topological prior constraints. TAG-Mamba efficiently captures long-range dependencies with linear complexity and preserves the inherent structure of EEG networks using persistent homology. The results demonstrate that the proposed method achieves state-of-the-art accuracies of 97.87% on SEED dataset, 92.27% on SEED-IV dataset, and 96.21% for Valence and 95.34% for Arousal on DEAP dataset, offering a robust and efficient solution for EEG emotion recognition compared with existing methods.`
    },
    umra: {
      image:'assets/umra-framework.png',pdf:'assets/umra.pdf',badge:'BioCAS 2026',
      pages:'1-5', doi:'https://doi.org/10.1109/BioCAS72595.2026.11835417',
      imageAlt:'UMRA 论文图 1：基于深度强化学习的不确定性感知模态路由架构',
      abstract:`Robust EEG-facial emotion recognition requires fusion models capable of adapting to sample-specific variations in modality reliability. Existing fusion strategies predominantly employ fixed or deterministic weighting schemes, which constrains their robustness to Electroencephalography (EEG) artifacts, facial occlusion, weak expressions, and modality-specific noise. To address this limitation, this study proposes the Uncertainty-Aware Modality Routing Agent (UMRA), which casts multimodal fusion as a reinforcement learning (RL)-based routing problem. UMRA jointly considers EEG and facial embeddings, modality-specific uncertainty estimates, and cross-modal agreement signals to select one of five fusion actions, ranging from single-modality inference to balanced multimodal fusion. The framework is trained through a three-stage pipeline comprising unimodal encoder pretraining, contrastive cross-modal alignment, and proximal policy optimization (PPO)-based policy learning. Experiments demonstrate that UMRA achieves strong performance in both valence and arousal recognition. Moreover, the discrete routing policy and LLM-generated explanations enhance the interpretability and traceability of modality selection. These results indicate that UMRA provides a more robust and interpretable solution for EEG-facial emotion recognition, offering a potential affective perception module for healthcare-oriented LLM systems.`
    },
    lightweight:{
      badge:'BioCAS 2026', selected:true, pdf:'assets/lightweight.pdf', image:'assets/lightweight-framework.png',
      pages:'1-5', doi:'https://doi.org/10.1109/BioCAS72595.2026.11835693',
      imageAlt:'轻量化多模态情绪识别论文图 1：特征提取、可靠性决策融合与时间窗投票架构',
      summary:'融合脑电与外周生理信号，采用简化的拓扑频率编码器和单步跨模态注意力减少模型复杂度，并结合时间窗投票与可靠性加权决策，提高情绪预测的时序一致性与融合鲁棒性。',
      abstract:`Physiological signals can objectively reflect emotional states, but existing multimodal emotion recognition models based on physiological signals often have complex structures, large parameter counts, and neglect temporal continuity and prediction reliability. To address these issues, this paper proposes a lightweight multimodal emotion recognition network integrating time-window-based voting and bio-inspired decision-making. The model simplifies the topological frequency encoder and cross-modal attention mechanism to reduce parameters, and introduces an emotion-aware temporal optimisation layer and a reliability-weighted decision optimisation layer to enhance temporal consistency and fusion robustness. On the SEED-IV and DEAP datasets, the model achieves a four-class accuracy of 74.58%, and binary classification accuracies of 77.28% (valence) and 79.54% (arousal). Experimental results validate the model’s advantages in improving accuracy and reducing parameters.`
    },
    'wireless-review':{
      selected:true,venue:'Neuroelectronics, 1(1): 0002',journal:'Neuroelectronics',volume:'1',issue:'1',articleNumber:'0002',
      image:'assets/wireless-review-framework.png',imageAlt:'Neuroelectronics 综述图 2：六类神经植入体无线体内通信方式',
      html:'https://www.elspublishing.com/doi/10.55092/neuroelectronics20240002',
      doi:'https://doi.org/10.55092/neuroelectronics20240002',
      pdf:'assets/wireless-review.pdf',
      summary:'系统梳理神经植入物采用的远场射频、近场感应耦合、超声、近红外、电容体耦合与电流体耦合六类无线通信方式，从通信需求、性能权衡、组织安全性与植入系统约束等方面进行比较，并总结设计挑战与优化方向。',
      abstract:`Neural interfaces have played an increasingly significant part in people’s lives. A mm-scale fully-implanted neural system-on-a-chip is required for long-term bio-compatible recording in applications such as fundamental neuroscience research, neural prosthesis, and neurological disease diagnosis. This paper aims to survey and discuss the current wireless intra-body communication methods used in neural implants, including far-field radio frequency, near-field inductive coupling, ultrasonic, near-infrared, capacitive body coupling, and galvanic body coupling communication. Starting with the discussion of communication requirements, the performance of each approach is evaluated in terms of mechanism, trade-offs, characteristics, and tissue safety. From the viewpoint of wireless communication, we present a detailed analysis and comparison of neural implants that employ different data telemetry technologies. After identifying the challenges of neural implants, several optimizations are summarized.`
    }
  };
  for(const p of window.PROFILE.papers) Object.assign(p,details[p.id]||{});
  window.PROFILE.metricSources=[
    {title:'2025 JIF 9.4 / JCR Q1：Comillas 大学 IIT 期刊指标表',url:'https://www.iit.comillas.edu/publicacion/info_revista/en/60/expert-systems-with-applications'},
    {title:'2025 中科院 1 区 TOP：湖北工业大学科研报道',url:'https://tsme.hbut.edu.cn/info/1037/10542.htm'},
    {title:'2026 年期刊指标交叉核对：暨南大学科研报道',url:'https://ise.jnu.edu.cn/_t2787/2026/0908/c32423a862772/page.htm'}
  ];
})();
