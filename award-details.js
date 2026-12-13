/* 奖项名称、等级和项目对应关系依据本人提供的本科获奖证书核对。 */
(() => {
  const certificate = name => `assets/awards/${name}.jpg`;
  const awards = [
    {id:'rail-generator-national-first',projectId:'rail-generator',date:'2022.07',title:'“华展物流杯”第十七届全国大学生交通运输科技大赛',level:'国家级一等奖',shortLabel:'交通运输科技大赛 · 国赛一等奖',projectTitle:'一种适用于铁路货运列车的盘式轴端发电装置',issuer:'中国交通教育研究会'},
    {id:'ic-design-regional-third',date:'2022.07',title:'第六届（2022）全国大学生集成电路创新创业大赛',level:'华中赛区三等奖',projectTitle:'芯原杯—芯片应用与产业链创新成果',issuer:'工业和信息化部人才交流中心'},
    {id:'smart-wearable-regional-third',projectId:'smart-wearable',date:'2022.08',title:'2022 第五届全国大学生嵌入式芯片与系统设计竞赛—应用赛道',level:'中部赛区三等奖',shortLabel:'嵌入式芯片与系统设计竞赛 · 中部赛区三等奖',projectTitle:'“芯治疫”智能防疫病房系统',issuer:'全国大学生嵌入式芯片与系统设计竞赛组委会'},
    {id:'rail-generator-internet-plus-first',projectId:'rail-generator',date:'2022.09',title:'中南大学第八届“互联网+”大学生创新创业大赛',level:'校级一等奖（高教主赛道）',shortLabel:'“互联网+”创新创业大赛 · 校赛一等奖',projectTitle:'适用于铁路货运列车的盘式轴端发电装置',issuer:'中南大学创新与创业教育办公室'},
    {id:'rail-generator-campus-second',projectId:'rail-generator',date:'2022',title:'中南大学第十五届交通运输科技大赛',level:'校级二等奖',shortLabel:'交通运输科技大赛 · 校赛二等奖',projectTitle:'一种适用于轨道货运列车的盘式轴端发电装置',issuer:'中南大学创新与创业教育办公室'},
    {id:'rail-laser-campus-second',projectId:'rail-laser',date:'2021',title:'中南大学第十四届交通运输科技大赛',level:'校级二等奖',shortLabel:'交通运输科技大赛 · 校赛二等奖',projectTitle:'基于防抖动系统的列车轨道激光除锈装置',issuer:'中南大学创新与创业教育办公室'},
    {id:'smart-home-campus-first',date:'2022.02',title:'2021 年第五届中南大学智能互联创新大赛',level:'校级一等奖',projectTitle:'智能家居控制系统',issuer:'中南大学创新与创业教育办公室'},
    {id:'social-practice-outstanding',date:'2021.03',title:'中南大学 2020 年大学生志愿者暑期“三下乡”社会实践活动',level:'优秀个人',issuer:'共青团中南大学委员会'}
  ].map(a => ({...a,certificate:certificate(a.id)}));
  window.PROFILE.awards = awards;
  window.PROFILE.awardsPdf = 'assets/awards/undergraduate-awards.pdf';
  for (const project of window.PROFILE.projects) {
    const matched = awards.filter(a => a.projectId === project.id);
    if (matched.length) project.awards = matched;
  }
})();
