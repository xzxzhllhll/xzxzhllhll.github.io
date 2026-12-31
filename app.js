(() => {
  'use strict';
  const P = window.PROFILE;
  const publicationSummary = '已发表论文 <strong>5 篇</strong>，其中以第一作者发表 3 篇、以共同第一作者发表 1 篇。';
  const main = document.querySelector('main');
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const icons = {
    mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
    file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',
    download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
    network:'<circle cx="12" cy="4" r="2"/><circle cx="4" cy="12" r="2"/><circle cx="20" cy="12" r="2"/><circle cx="7" cy="21" r="2"/><circle cx="17" cy="21" r="2"/><path d="m10.5 5.5-5 5m8-5 5 5M5 14l1 5m13-5-1 5M6 12h12m-7-6L8 19m5-13 3 13"/>',
    chip:'<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/>',
    pulse:'<path d="M2 12h5l3-8 4 16 3-8h5"/><path d="M4 4h16M4 22h16"/>',
    circuit:'<circle cx="5" cy="5" r="2"/><circle cx="19" cy="19" r="2"/><path d="M5 7v12h12M7 5h12v12M10 5v7h4v7"/>',
    moon:'<path d="M20.5 14A8.8 8.8 0 0 1 10 3.5 8.8 8.8 0 1 0 20.5 14Z"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>'
  };
  const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[name] || icons.file}</svg>`;
  const heading = (title,subtitle) => `<h1>${title}</h1><p class="page-intro">${subtitle}</p>`;
  const download = () => `<a class="download-button" href="${P.cv}" download="朱圣琦-简历.pdf">${icon('download')}下载 PDF 简历</a>`;
  const authorName = (p,n) => (n===P.englishName?`<span class="self-author">${esc(n)}</span>`:esc(n))+(p.equal&&[P.englishName,'Chuer Lin'].includes(n)?'*':'');
  const authors = (p,expanded=false) => {
    const shown=expanded?p.authors:p.authors.slice(0,3);
    return shown.map(n=>authorName(p,n)).join(', ')+(!expanded&&p.authors.length>3?`, and <button class="authors-more" data-authors="${p.id}" aria-label="展开全部作者">${p.authors.length-3} more author${p.authors.length-3>1?'s':''}</button>`:'');
  };
  const bibtex = p => {
    const key = `zhu${p.year}${p.id.replaceAll('-','')}`;
    const venue = p.type === 'inproceedings' ? 'booktitle' : 'journal';
    const fields = [
      ['title',p.title],
      ['author',p.authors.map(a=>a.split(' ').slice(-1)+', '+a.split(' ').slice(0,-1).join(' ')).join(' and ')],
      [venue,p.journal||p.venue],['year',p.year],['volume',p.volume],['number',p.issue],
      ['pages',p.pages],['eid',p.articleNumber],['doi',p.doi?.replace('https://doi.org/','')],['note',p.note]
    ];
    return `@${p.type}{${key},\n${fields.filter(([,value])=>value).map(([k,v])=>`  ${k} = {${v}}`).join(',\n')}\n}`;
  };
  const paperCard = p => `<li class="paper" id="paper-${p.id}">
    <div class="paper-thumb"><span class="venue-badge">${esc(p.badge)}</span><a href="${p.image}" target="_blank" rel="noopener" aria-label="查看 ${esc(p.short)} 配图"><img src="${p.image}" alt="${esc(p.imageAlt||`${p.short} 研究主题示意`)}" loading="lazy"></a></div>
    <div class="paper-body"><h3 class="paper-title">${esc(p.title)}</h3><p class="paper-authors">${authors(p)}</p><p class="paper-venue"><em>${esc(p.venue)}</em>. ${p.metrics?`<span class="paper-metrics">${esc(p.metrics)}.</span> `:''}${esc(p.status)}${p.manuscript?` · Manuscript ${esc(p.manuscript)}`:''}. ${['lightweight','wireless-review'].includes(p.id)?'':`Framework: <strong>${esc(p.short)}</strong>, `}${p.year}.${p.equal?'<br><span class="muted">* 共同第一作者</span>':''}</p>
    <div class="paper-buttons"><button class="small-button" data-panel="summary-${p.id}" aria-controls="summary-${p.id}" aria-expanded="false">${p.abstract?'Abs':'简介'}</button>${p.doi?`<a class="small-button" href="${p.doi}" target="_blank" rel="noopener" title="${esc(p.doi.replace('https://doi.org/',''))}">DOI</a>`:''}<button class="small-button" data-panel="bib-${p.id}" aria-controls="bib-${p.id}" aria-expanded="false">Bib</button>${p.html?`<a class="small-button" href="${p.html}" target="_blank" rel="noopener">HTML</a>`:''}${p.pdf?`<a class="small-button" href="${p.pdf}" target="_blank" rel="noopener">${esc(p.pdfLabel||'PDF')}</a>`:''}</div></div>
    <div class="paper-panel" id="summary-${p.id}" hidden>${p.abstract?`<p class="abstract-text" lang="en">${esc(p.abstract)}</p><p class="abstract-zh">${esc(p.summary)}</p>`:`<p>${esc(p.summary)}</p>`}</div>
    <div class="paper-panel" id="bib-${p.id}" hidden><pre>${esc(bibtex(p))}</pre><button class="small-button" data-copy="${p.id}">复制 BibTeX</button><span class="copy-status" aria-live="polite"></span></div>
  </li>`;
  const newsList = items => `<div class="news-list">${items.map(n=>`<div class="news-entry"><time>${esc(n.date)}</time><p><a href="#${esc(n.target)}">${esc(n.text)}</a></p></div>`).join('')}</div>`;
  const about = () => `
    <h1>朱圣琦</h1><p class="subtitle">${esc(P.institution)} · ${P.research.map(esc).join(' / ')}</p>
    <div class="bio"><aside class="profile"><img src="${P.photo}" alt="朱圣琦的个人照片" width="221" height="310"><div class="profile-caption"><p>${esc(P.name)}</p><p>模式识别与智能系统<span class="profile-divider"> · </span>硕士在读</p><p>${esc(P.institution)}</p></div></aside>
    <p>我是<strong>中国科学院自动化研究所模式识别与智能系统专业</strong>的硕士研究生，本科毕业于<strong>中南大学自动化系</strong>。研究方向为<strong>具身智能、多模态学习与脑机接口</strong>。我研究如何根据人看到物体时产生的脑电信号，让机械臂从杂乱的桌面上选出这个物体。</p>
    <p>在<a href="#projects~eeg-vla"><strong>面向具身操作的脑电视觉语义解码与机械臂抓放系统</strong></a>项目中，我将 63 导脑电与三种视觉基础模型的表征对齐，通过留一被试测试（LOSO）研究模型对新用户的泛化。我用 <strong>Fast-RUA-4B</strong> 选择目标并调用抓放工具，微调 <strong>π0.5</strong> 动作专家完成水平搬运，再用 MuJoCo 多视角仿真区分遮挡、误选与放置失败。<a href="#projects~eeg-vla">查看实验与回放</a></p>
    <p>我也研究多模态情绪识别，结合脑电、面部视频、语音和外周生理信号，分析不同模态的可靠性与时序信息。</p>
    <p>作为<strong>学生作者</strong>参与多篇情感计算与神经接口相关研究，${publicationSummary}代表性工作如下（完整列表见<a href="#publications">论文页面</a>）：</p>
    <ul class="bio-list">
      <li><a href="#publications~paper-tag-mamba"><strong>TAG-Mamba</strong></a> · <em>IEEE BioCAS 2026</em>（第一作者）：提出<strong>拓扑感知图状态空间模型</strong>，以电极节点度驱动图序列化，将持续同调提取的整体拓扑作为结构先验注入特征学习，结合线性复杂度状态空间建模与并行补偿路径，捕获脑电网络的长程依赖并保留结构信息。</li>
      <li><a href="#publications~paper-umra"><strong>UMRA</strong></a> · <em>IEEE BioCAS 2026</em>（第一作者）：将脑电与面部视频融合建模为<strong>不确定性感知的模态路由问题</strong>。结合模态特征、预测不确定性与跨模态一致性，通过 PPO 在五种离散动作中选择单模态推理或不同权重的双模态融合，并采用“单模态预训练—跨模态对齐—策略学习”的三阶段训练流程。</li>
      <li><a href="#publications~paper-atsnet"><strong>ATSNet</strong></a> · <em>Expert Systems with Applications</em>（<a href="#publications~metrics">IF 9.4 · JCR Q1 · 中科院计算机科学 1 区 TOP</a>；第一作者）：面向脑电、语音与面部视频的<strong>三模态情绪识别</strong>，提出自适应三模态协同网络。<strong>门控局部时序查询编码器（GLTQE）</strong>保留短时情绪线索，按需引入长程上下文。<strong>可靠性引导协同融合模块（RSF）</strong>估计每个样本中各模态的可靠性，据此调整训练时的模态采样和融合时的特征交互。</li>
    </ul>
    <p id="patents">此外，已申请<strong>发明专利 2 项</strong>，分别为“基于多模态生理信号的情绪识别方法及装置”（公开号：CN122796675A）和“基于拓扑感知图状态空间模型的脑电情绪识别方法及系统”（公开号：CN122478549A）。</p>
    <p>在脑机接口系统方面，我参与<a href="#projects~bidirectional-bci"><strong>可片上信号解码的双向脑机接口系统</strong></a>研发。系统采用 Intan 电生理芯片，支持<strong>8 通道采集与 8 通道可编程刺激</strong>。我在 MCU 端部署神经脉冲检测与数据压缩，在 FPGA 上实现定点 Kalman 滤波、LDA 与 SVM 等解码算法，并参与 PCB、无线充电模块与上位机设计，实现解码结果的无线回传与显示。</p>
    <p>本科期间，作为<strong>第一负责人</strong>完成三项国家级大学生创新训练项目，涉及<a href="#projects~smart-wearable">智能防疫手戴设备</a>、<a href="#projects~rail-generator">货运列车轴端发电与测速装置</a>及<a href="#projects~rail-laser">钢轨激光除锈防抖动系统</a>，其中<strong>轴端发电与测速装置项目获全国大学生交通运输科技大赛国家级一等奖</strong>。通过这些项目，我积累了从传感器数据采集、信号处理和嵌入式算法部署到电路与控制系统设计的实践经验。详见<a href="#projects">项目页面</a>。</p>
    <p>我关注如何打通感知、语言与行动的闭环——构建能够“看见、理解并在物理世界中行动”的机器人与神经接口。</p>
    <p>我<strong>正在积极寻找 2027 年秋季入学的博士机会</strong>，可在此下载我的<a href="${P.cv}" target="_blank" rel="noopener">简历（PDF）</a>。</p>
    <div class="contact-line"><a href="mailto:${P.email}">${icon('mail')}Email</a><a href="${P.cv}" target="_blank" rel="noopener">${icon('file')}Curriculum Vitae</a></div></div>
    <section class="section" aria-labelledby="about-news"><div class="section-heading"><h2 id="about-news"><a href="#news">news</a></h2><a href="#news">全部动态</a></div>${newsList(P.news.slice(0,4))}</section>
    <section class="section" aria-labelledby="selected-papers"><div class="section-heading"><h2 id="selected-papers"><a href="#publications">selected publications</a></h2><a href="#publications">全部论文</a></div><ul class="paper-list">${P.papers.filter(p=>p.selected).map(p=>paperCard({...p,abstract:null,summary:p.cvNote||p.summary})).join('')}</ul></section>
  `;
  const metricNotes=()=>`<details class="metric-notes" id="metrics"><summary>期刊指标与来源（核对于 2026.12.03）</summary><p>ESWA 的 JIF 与 JCR 使用 2025 年度指标；中科院分区使用 2025 年分区表。BioCAS 为国际会议，JCR 影响因子、中科院期刊分区和期刊 TOP 标识不适用。</p><ul>${(P.metricSources||[]).map(s=>`<li><a href="${s.url}" target="_blank" rel="noopener">${s.title}</a></li>`).join('')}</ul></details>`;
  const publications = () => heading('论文','Publications · 多模态情绪识别与神经接口研究')+`<p>${publicationSummary}以下按年份列出论文与研究简介。</p>`+['2026','2024'].map(year=>`<h2 class="year-heading">${year}</h2><ul class="paper-list">${P.papers.filter(p=>p.year===year).map(paperCard).join('')}</ul>`).join('')+metricNotes();
  const awardGallery = awards => `<h4>项目获奖证书</h4><div class="project-gallery award-gallery">${awards.map(a=>`<figure><a href="${a.certificate}" target="_blank" rel="noopener" aria-label="查看${esc(a.title)}${esc(a.level)}证书"><img src="${a.certificate}" alt="${esc(a.title)}${esc(a.level)}获奖证书" loading="lazy"></a><figcaption><strong>${esc(a.level)}</strong><br>${esc(a.title)}<br><span>${esc(a.date)} · ${esc(a.issuer)}</span></figcaption></figure>`).join('')}</div>`;
  const honorEntry = ([date,title,awardId]) => {
    const award = (P.awards||[]).find(a=>a.id===awardId);
    return `<li class="honor-entry"><time>${esc(date)}</time><div><span>${esc(title)}</span>${award?`<div class="honor-evidence">${award.projectTitle?`<span>${esc(award.projectTitle)}</span>`:''}<a href="${award.certificate}" target="_blank" rel="noopener">查看奖状</a>${award.projectId?`<a href="#projects~${award.projectId}">对应项目</a>`:''}</div>`:''}</div></li>`;
  };
  const resultsTable = ({title,columns,rows,highlight=[]}) => `
    <table aria-label="${esc(title)}">
      <thead><tr>${columns.map(label=>`<th scope="col">${esc(label)}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(([name,...values],i)=>`<tr${highlight.includes(i)?' class="result-focus"':''}><th scope="row">${esc(name)}</th>${values.map(v=>`<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody>
    </table>`;
  const evaluation = data => `<section class="paired-eval">
    <h4>${esc(data.title)}</h4><p>${esc(data.protocol)}</p>
    ${data.intro?`<p>${esc(data.intro)}</p>`:''}
    ${resultsTable(data)}
    ${data.notes.map(t=>`<p>${esc(t)}</p>`).join('')}
    ${data.comparisons?`<p class="eval-caption">Fast-RUA 稳定放置率的增量（百分点，方括号为布局配对 95% 区间）</p>
      ${resultsTable({title:'稳定放置率增量',columns:['提示','相对 Geom','相对 π0.5 混合'],rows:data.comparisons})}`:''}
    ${data.figures?data.figures.map(([src,title,caption])=>`<figure class="eval-replay">
      <a href="${esc(src)}" target="_blank" rel="noopener"><img width="1430" height="746" loading="lazy" src="${esc(src)}" alt="${esc(caption)}"></a>
      <figcaption><strong>${esc(title)}</strong>　${esc(caption)} <a href="${esc(src)}" target="_blank" rel="noopener">查看原图</a></figcaption>
    </figure>`).join(''):''}
  </section>`;
  const projectEntry = p => `<article class="project-entry" id="${p.id}" data-category="${p.category}">
    <div class="project-visual${p.image?' has-image':''}">${p.image?`<a href="${p.image}" target="_blank" rel="noopener"><img src="${p.image}" alt="${esc(p.imageCaption)}" loading="lazy"></a><span>${esc(p.imageCaption)}</span>`:`${icon(p.icon)}<span>${p.visual}</span>`}</div>
    <div><h3>${p.title}</h3><div class="entry-meta">${[p.date,p.role].filter(Boolean).map(esc).join(' · ')}</div><p>${esc(p.summary)}</p>
    ${p.awards?`<div class="project-awards-summary"><strong>项目获奖</strong>${p.awards.map(a=>`<a href="${a.certificate}" target="_blank" rel="noopener">${esc(a.shortLabel)}</a>`).join('')}</div>`:''}
    ${p.documents?`<div class="project-documents">${p.documents.map(d=>`<a class="small-button" href="${d.href}" target="_blank" rel="noopener"${d.href.endsWith('.pptx')?' download':''}>${esc(d.label)}</a>`).join('')}</div>`:''}
    <details><summary>${p.detailsLabel||(p.awards?'项目方案、工作与获奖证书':p.overview?'项目方案、承担工作与验证':'研究与承担工作')}</summary>
    ${p.video?`<figure class="project-video">
      <video controls playsinline preload="none" width="1920" height="1080" poster="${esc(p.video.poster)}" aria-label="${esc(p.video.label)}" aria-describedby="${p.id}-caption">
        <source src="${esc(p.video.src)}" type="video/mp4">
      </video>
      <figcaption id="${p.id}-caption">${esc(p.video.caption)} <a href="${esc(p.video.src)}" target="_blank" rel="noopener">打开原视频</a></figcaption>
    </figure>`:''}
    ${p.overview?`<h4>项目方案</h4><p>${esc(p.overview)}</p><h4>${esc(p.workHeading||'本人承担工作')}</h4>`:''}
    <ul>${p.work.map(w=>`<li>${esc(w)}</li>`).join('')}</ul>
    ${p.outcomes?`<h4>${esc(p.outcomesLabel||'原型与验证')}</h4><ul>${p.outcomes.map(o=>`<li>${esc(o)}</li>`).join('')}</ul>`:''}
    ${(p.evaluations||[]).map(evaluation).join('')}
    ${p.awards?awardGallery(p.awards):''}
    ${p.nextSteps?`<h4>后续拓展</h4><ul>${p.nextSteps.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>`:''}
    ${p.gallery?`<h4>项目图示与结果</h4><div class="project-gallery">${p.gallery.map(i=>`<figure><a href="${i.src}" target="_blank" rel="noopener" aria-label="查看${esc(i.caption)}原图"><img src="${i.src}" alt="${esc(i.caption)}" loading="lazy"></a><figcaption>${esc(i.caption)}</figcaption></figure>`).join('')}</div>`:''}
    </details><div class="tags">${p.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div></div>
  </article>`;
  const projects = () => heading('项目','Projects · 从生理信号感知到多模态智能')+`<div class="filter-list" aria-label="按类型筛选项目"><button class="filter-button" data-filter="全部" aria-pressed="true">全部</button><button class="filter-button" data-filter="研究生" aria-pressed="false">研究生项目</button><button class="filter-button" data-filter="本科" aria-pressed="false">本科项目</button></div><div id="project-list">${P.projects.map(projectEntry).join('')}</div>`;
  const researchEntry = p => `<div class="cv-entry" id="${p.id}">
    <div class="cv-entry-head">
      <h3><a href="#projects~${p.id}">${esc(p.title)}</a>${p.video?` <a class="cv-demo" href="#projects~${p.id}">${p.id==='eeg-vla'?'项目页':'仿真视频'}</a>`:''}</h3>
      ${p.date?`<time>${esc(p.date)}</time>`:''}
    </div>
    <p>${esc(p.cvSummary||p.summary)}</p>
    <ul>${p.cvWork?p.cvWork.map(([label,body])=>`<li><strong>${esc(label)}</strong>　${esc(body)}</li>`).join(''):p.work.map(w=>`<li>${esc(w)}</li>`).join('')}</ul>
  </div>`;
  const cv = () => `<div class="cv-top"><div><h1>简历</h1><p class="page-intro">Curriculum Vitae · Shengqi Zhu</p></div>${download()}</div>
    <section class="cv-block" id="contact"><h2>基本信息</h2><div><div class="cv-entry"><h3>朱圣琦 · Shengqi Zhu</h3><p>${P.institution} · ${P.degree}</p><p>邮箱：<a href="mailto:${P.email}">${P.email}</a><br>电话：<a href="tel:${P.phone}">${P.phone}</a></p><p class="muted">研究方向：${P.research.join('、')}</p></div></div></section>
    <section class="cv-block" id="education"><h2>教育背景</h2><div>${P.education.map(e=>`<div class="cv-entry"><div class="cv-entry-head"><h3>${e.school}</h3><time>${e.date}</time></div><p>${e.degree} · GPA ${e.gpa}</p><p class="muted">主修课程：${e.courses}</p></div>`).join('')}</div></section>
    <section class="cv-block" id="research"><h2>科研经历</h2><div>${P.projects.filter(p=>p.category==='研究生').map(researchEntry).join('')}</div></section>
    <section class="cv-block"><h2>论文成果</h2><div>${P.papers.map(p=>`<div class="cv-entry"><h3><a href="#publications~paper-${p.id}">${esc(p.title)}</a></h3><p>${esc(p.venue)} · ${p.year}</p><p class="muted">${p.status}</p>${p.cvNote?`<p>${esc(p.cvNote)}</p>`:""}</div>`).join('')}</div></section>
    <section class="cv-block"><h2>本科项目</h2><div>${P.projects.filter(p=>p.category==='本科').map(p=>`<div class="cv-entry"><h3><a href="#projects~${p.id}">${p.title}</a></h3><p class="muted">${p.role}</p><p>${esc(p.cvSummary||p.summary)}</p></div>`).join('')}</div></section>
    <section class="cv-block" id="honors"><h2>荣誉与奖励</h2><div>${P.awardsPdf?`<p class="honor-download"><a class="small-button" href="${P.awardsPdf}" target="_blank" rel="noopener">本科获奖证明 PDF</a></p>`:''}<ul class="simple-list">${P.honors.map(honorEntry).join('')}</ul></div></section>
    <section class="cv-block" id="skills"><h2>技术能力</h2><div class="cv-entry"><ul>${P.skills.map(([label,description])=>`<li><strong>${esc(label)}</strong>　${esc(description)}</li>`).join('')}</ul></div></section>
    <section class="cv-block" id="service"><h2>学生工作</h2><div>${P.service.map(s=>`<div class="cv-entry"><div class="cv-entry-head"><h3>${s.title}</h3>${s.date?`<time>${esc(s.date)}</time>`:""}</div><p>${s.text}</p></div>`).join('')}</div></section>`;
  const news = () => heading('动态','News · 研究、学习与成长记录')+['2026','2025','2024','2022'].map(year=>`<h2 class="timeline-year">${year}</h2>${newsList(P.news.filter(n=>n.year===year))}`).join('');
  const pages = {about,publications,projects,cv,news};
  const labels = {about:'关于',publications:'论文',projects:'项目',cv:'简历',news:'动态'};
  let currentPage = '';
  function typesetModelName(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const matches = [];
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.data.includes('π0.5') && !node.parentElement.closest('code,pre,textarea')) matches.push(node);
    }
    for (const node of matches) {
      const parts = node.data.split('π0.5');
      const fragment = document.createDocumentFragment();
      fragment.append(parts.shift());
      for (const part of parts) {
        const model = document.createElement('span');
        model.className = 'pi-model';
        const version = document.createElement('sub');
        version.textContent = '0.5';
        model.append('π', version);
        fragment.append(model, part);
      }
      node.replaceWith(fragment);
    }
  }
  function applyProjectFilter(category) {
    main.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===category)));
    main.querySelectorAll('[data-category]').forEach(el=>{
      el.hidden=category!=='全部' && el.dataset.category!==category;
      if(el.hidden) el.querySelector('video')?.pause();
    });
  }
  function renderPage(initial=false) {
    const raw = decodeURIComponent(location.hash.slice(1));
    if(raw==='main') {main.focus();return;}
    let [page,target] = (raw||'about').split('~');
    if(!pages[page]) page='about';
    if(page!==currentPage) {main.innerHTML=pages[page]();typesetModelName(main);currentPage=page;}
    document.querySelectorAll('nav [data-page]').forEach(a=>{if(a.dataset.page===page) a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
    document.title=`${labels[page]} | 朱圣琦 · Shengqi Zhu`;
    document.querySelector('nav').classList.remove('is-open');
    document.querySelector('.menu-toggle').setAttribute('aria-expanded','false');
    if(target) {
      const item=document.getElementById(target);
      if(page==='projects' && item?.matches('[data-category][hidden]')) applyProjectFilter('全部');
      if(item) {item.hidden=false;const details=item.querySelector('details');if(details) details.open=true;requestAnimationFrame(()=>{item.scrollIntoView({block:'start'});item.classList.remove('highlight-target');void item.offsetWidth;item.classList.add('highlight-target');});}
    } else {window.scrollTo({top:0,behavior:'instant'});}
    if(!initial) main.focus({preventScroll:true});
  }
  window.addEventListener('hashchange',()=>renderPage());
  main.addEventListener('toggle',e=>{
    if(e.target.matches('details:not([open])')) e.target.querySelector('video')?.pause();
  },true);
  document.querySelector('.menu-toggle').addEventListener('click',e=>{const open=document.querySelector('nav').classList.toggle('is-open');e.currentTarget.setAttribute('aria-expanded',String(open));e.currentTarget.setAttribute('aria-label',open?'关闭导航':'打开导航');});
  const themeButton=document.querySelector('.theme-toggle');
  function setTheme(theme) {document.documentElement.dataset.theme=theme;themeButton.innerHTML=icon(theme==='dark'?'sun':'moon');themeButton.setAttribute('aria-label',theme==='dark'?'切换为浅色模式':'切换为深色模式');try{localStorage.setItem('shengqi-theme',theme);}catch{}}
  let savedTheme='light';try{savedTheme=localStorage.getItem('shengqi-theme')||'light';}catch{}
  setTheme(savedTheme);
  themeButton.addEventListener('click',()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
  main.addEventListener('click',async e=>{
    const authorButton=e.target.closest('[data-authors]');
    if(authorButton){const p=P.papers.find(p=>p.id===authorButton.dataset.authors);authorButton.closest('.paper-authors').innerHTML=authors(p,true);return;}
    const panelButton=e.target.closest('[data-panel]');
    if(panelButton) {const panel=document.getElementById(panelButton.dataset.panel);panel.hidden=!panel.hidden;panelButton.setAttribute('aria-expanded',String(!panel.hidden));return;}
    const copyButton=e.target.closest('[data-copy]');
    if(copyButton) {const text=bibtex(P.papers.find(p=>p.id===copyButton.dataset.copy));const status=copyButton.nextElementSibling;try{await navigator.clipboard.writeText(text);status.textContent='已复制';}catch{const range=document.createRange();range.selectNodeContents(copyButton.parentElement.querySelector('pre'));const selection=getSelection();selection.removeAllRanges();selection.addRange(range);status.textContent='请按 Ctrl+C 复制所选内容';}return;}
    const filter=e.target.closest('[data-filter]');
    if(filter) applyProjectFilter(filter.dataset.filter);
  });
  const topButton=document.querySelector('.back-top');
  window.addEventListener('scroll',()=>{topButton.hidden=window.scrollY<450;},{passive:true});
  topButton.addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
  const dialog=document.getElementById('search-dialog');
  const searchInput=document.getElementById('search-input');
  const searchResults=document.getElementById('search-results');
  const searchIndex=[
    {type:'专利',title:'发明专利',text:'多模态生理信号 情绪识别 拓扑感知图状态空间模型 脑电 CN122796675A CN122478549A',meta:'2 项申请',href:'about~patents'},
    ...P.papers.map(p=>({type:'论文',title:p.title,text:`${p.short} ${p.summary} ${p.venue}`,meta:`${p.year} · ${p.status}`,href:`publications~paper-${p.id}`})),
    ...P.projects.map(p=>({type:'项目',title:p.title,text:[p.summary,p.overview,...p.work,...(p.cvWork||[]).flat(),...(p.outcomes||[]),...(p.evaluations||[]).flatMap(e=>[e.title,e.protocol,e.intro,...e.notes,...e.rows.flat()]),...p.tags].filter(Boolean).join(' '),meta:p.role,href:`projects~${p.id}`})),
    ...P.skills.map(([title,text])=>({type:'技术能力',title,text,meta:'简历',href:'cv~skills'})),
    ...P.education.map(e=>({type:'教育背景',title:e.school,text:e.degree+' '+e.courses,meta:e.date,href:'cv~education'})),
    ...P.honors.map(([date,title])=>({type:'荣誉',title,text:title,meta:date,href:'cv~honors'}))
  ];
  const searchText = value => value.normalize('NFKC').toLowerCase().replace(/(?:π|pi)\s*0\.5/g,'pi0.5');
  function updateSearch() {
    const query=searchText(searchInput.value.trim());
    const results=query?searchIndex.filter(r=>searchText([r.type,r.title,r.text,r.meta].join(' ')).includes(query)):searchIndex.filter(r=>r.type==='论文').slice(0,5);
    searchResults.innerHTML=results.length?results.map(r=>`<a class="search-result" href="#${r.href}"><span>${r.type}</span>${esc(r.title)}<small>${esc(r.meta)}</small></a>`).join(''):`<p class="empty-search">没有找到相关内容，试试“脑电”“Mamba”或“中南大学”。</p>`;
    typesetModelName(searchResults);
  }
  function openSearch(){if(!dialog.open) dialog.showModal();searchInput.value='';updateSearch();searchInput.focus();}
  document.querySelector('.search-toggle').addEventListener('click',openSearch);
  document.querySelector('.close-search').addEventListener('click',()=>dialog.close());
  searchInput.addEventListener('input',updateSearch);
  searchResults.addEventListener('click',e=>{const a=e.target.closest('a');
    if(!a) return;
    dialog.close();
    if(a.hash===location.hash) {e.preventDefault();renderPage();}});
  dialog.addEventListener('click',e=>{const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();});
  document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch();}});
  renderPage(true);
})();
