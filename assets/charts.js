(function() {
  var style = getComputedStyle(document.documentElement);
  var accent = style.getPropertyValue('--accent').trim();
  var accent2 = style.getPropertyValue('--accent2').trim();
  var accent3 = style.getPropertyValue('--accent3').trim();
  var accent4 = style.getPropertyValue('--accent4').trim();
  var ink = style.getPropertyValue('--ink').trim();
  var muted = style.getPropertyValue('--muted').trim();
  var rule = style.getPropertyValue('--rule').trim();
  var bg2 = style.getPropertyValue('--bg2').trim();

  var palette = [accent, accent2, accent4, accent3, muted, accent + '99', accent2 + '99'];

  // --- Chart 1: Company overview (bar + line combo) ---
  var chart1 = echarts.init(document.getElementById('chart-company-overview'), null, { renderer: 'canvas' });
  chart1.setOption({
    animation: false,
    tooltip: { trigger: 'axis', appendToBody: true, axisPointer: { type: 'cross' } },
    legend: { data: ['管理小区数量', '平均健康度得分'], top: 0 },
    grid: { left: 60, right: 60, top: 50, bottom: 80 },
    xAxis: {
      type: 'category',
      data: ['奉工物业', '天伦物业', '奉信物业', '聚锦未来'],
      axisLabel: { fontSize: 11, color: ink, rotate: 15 }
    },
    yAxis: [
      { type: 'value', name: '小区数量', nameTextStyle: { color: muted }, axisLabel: { color: muted } },
      { type: 'value', name: '平均得分', nameTextStyle: { color: muted }, axisLabel: { color: muted }, max: 100 }
    ],
    series: [
      {
        name: '管理小区数量',
        type: 'bar',
        data: [8, 1, 38, 1],
        itemStyle: { color: accent, borderRadius: [4, 4, 0, 0] },
        barWidth: '35%'
      },
      {
        name: '平均健康度得分',
        type: 'line',
        yAxisIndex: 1,
        data: [82.9, 77.6, 82.9, 55.2],
        itemStyle: { color: accent3 },
        lineStyle: { width: 3 },
        symbol: 'circle',
        symbolSize: 10,
        label: { show: true, position: 'top', formatter: '{c}', color: accent3, fontWeight: 'bold' }
      }
    ]
  });
  window.addEventListener('resize', function() { chart1.resize(); });

  // --- Chart 2: Rating distribution (pie) ---
  var chart2 = echarts.init(document.getElementById('chart-rating-dist'), null, { renderer: 'canvas' });
  var ratingData = [
    { value: 8, name: 'A级' },
    { value: 11, name: 'B+级' },
    { value: 11, name: 'B级' },
    { value: 3, name: 'B-级' },
    { value: 5, name: 'C+级' },
    { value: 2, name: 'C级' },
    { value: 1, name: 'C-级' },
    { value: 4, name: 'D级' }
  ];
  var ratingColors = ['#059669', '#65a30d', '#ca8a04', '#ea580c', '#dc2626', '#b91c1c', '#991b1b', '#7f1d1d'];
  chart2.setOption({
    animation: false,
    tooltip: { trigger: 'item', appendToBody: true, formatter: '{b}: {c}个 ({d}%)' },
    legend: { orient: 'vertical', right: 20, top: 'center', textStyle: { fontSize: 12, color: ink } },
    series: [{
      type: 'pie',
      radius: ['40%', '70%'],
      center: ['35%', '50%'],
      avoidLabelOverlap: true,
      itemStyle: { borderRadius: 6, borderColor: '#fff', borderWidth: 2 },
      label: { show: true, formatter: '{b}\n{c}个', fontSize: 11, color: ink },
      data: ratingData.map(function(d, i) { return Object.assign({}, d, { itemStyle: { color: ratingColors[i] } }); })
    }]
  });
  window.addEventListener('resize', function() { chart2.resize(); });

  // --- Chart 3: Fengxin all communities score ranking (horizontal bar) ---
  var chart3 = echarts.init(document.getElementById('chart-fengxin-scores'), null, { renderer: 'canvas' });
  var fengxinData = [
    ['华苑西区', 100], ['胡中小区', 100], ['胡桥小区（集资房）', 100],
    ['华苑东区', 96.8], ['堂前街小区', 96.8], ['奉发有言书轩', 96.8], ['柘林小区', 96.8],
    ['褚家华苑', 94.8], ['四团一区', 94.0], ['新寺小区', 93.6], ['胡桥东区', 93.6],
    ['金汇西街', 91.6], ['世茂海滨新城', 91.2], ['如意雅园', 90.4], ['张弄盛苑', 89.6],
    ['奉贤区贝港四区', 87.4], ['泰日北区', 87.2], ['白沙通苑', 86.2], ['褚家荣苑', 85.4],
    ['奉贤区贝港五区', 83.6], ['奉发名邸', 83.4], ['奉贤区肖塘西区', 78.8],
    ['张弄富苑', 78.0], ['解放一区', 78.0], ['百曲乐苑', 77.8], ['百曲和苑', 77.2],
    ['白沙东苑', 75.2], ['南行旺苑', 74.4], ['白沙恒苑', 73.8], ['解放二区', 72.0],
    ['白沙西苑', 71.0], ['百曲雅苑小区', 70.6], ['解放三区', 69.2],
    ['南行达苑', 65.8], ['南行贤苑', 65.6], ['南行兴苑', 64.6],
    ['如意璟园', 60.6], ['奉发左岸晶邸', 56.8]
  ];
  chart3.setOption({
    animation: false,
    tooltip: { trigger: 'axis', appendToBody: true, formatter: function(p) { return p[0].name + ': ' + p[0].value + '分'; } },
    grid: { left: 140, right: 50, top: 10, bottom: 20 },
    xAxis: { type: 'value', max: 100, axisLabel: { color: muted } },
    yAxis: {
      type: 'category',
      data: fengxinData.map(function(d) { return d[0]; }).reverse(),
      axisLabel: { fontSize: 10, color: ink }
    },
    series: [{
      type: 'bar',
      data: fengxinData.map(function(d) {
        var color = d[1] >= 90 ? accent2 : d[1] >= 75 ? accent4 : d[1] >= 60 ? accent3 : '#7f1d1d';
        return { value: d[1], itemStyle: { color: color, borderRadius: [0, 3, 3, 0] } };
      }).reverse(),
      barWidth: '60%',
      label: { show: true, position: 'right', formatter: '{c}', fontSize: 9, color: muted }
    }]
  });
  window.addEventListener('resize', function() { chart3.resize(); });

  // --- Chart 4: Dimension comparison (radar) ---
  var chart4 = echarts.init(document.getElementById('chart-dimension-compare'), null, { renderer: 'canvas' });
  chart4.setOption({
    animation: false,
    tooltip: { appendToBody: true },
    legend: { data: ['奉工物业', '天伦物业', '奉信物业', '聚锦未来'], top: 0, textStyle: { fontSize: 11 } },
    radar: {
      indicator: [
        { name: '小区安全', max: 100 },
        { name: '综合管理', max: 100 },
        { name: '业主自治', max: 100 },
        { name: '资金管理', max: 100 },
        { name: '物业服务', max: 100 }
      ],
      radius: '60%',
      axisName: { color: ink, fontSize: 12 },
      splitArea: { areaStyle: { color: ['rgba(29,78,216,0.02)', 'rgba(29,78,216,0.05)'] } }
    },
    series: [{
      type: 'radar',
      data: [
        {
          name: '奉工物业',
          value: [100, 90, 93, 97, 91],
          lineStyle: { color: accent, width: 2 },
          areaStyle: { color: accent + '33' },
          itemStyle: { color: accent }
        },
        {
          name: '天伦物业',
          value: [76, 72, 76, 100, 64],
          lineStyle: { color: accent4, width: 2 },
          areaStyle: { color: accent4 + '33' },
          itemStyle: { color: accent4 }
        },
        {
          name: '奉信物业',
          value: [100, 78, 82, 99, 68],
          lineStyle: { color: accent2, width: 2 },
          areaStyle: { color: accent2 + '33' },
          itemStyle: { color: accent2 }
        },
        {
          name: '聚锦未来',
          value: [84, 35, 34, 78, 45],
          lineStyle: { color: accent3, width: 2 },
          areaStyle: { color: accent3 + '33' },
          itemStyle: { color: accent3 }
        }
      ]
    }]
  });
  window.addEventListener('resize', function() { chart4.resize(); });

  // --- Chart 5: Deduction types (horizontal bar) ---
  var chart5 = echarts.init(document.getElementById('chart-deduction-types'), null, { renderer: 'canvas' });
  var deductionData = [
    ['物业管理类问题反映量', 42],
    ['物业服务规范（设施/保洁/秩序）', 38],
    ['综合事件未上报', 35],
    ['文明居住行为规范', 32],
    ['市民投诉密度排名', 28],
    ['业委会未组建/未按时换届', 18],
    ['群租管理', 15],
    ['消防相关诉求', 12],
    ['停车诉求', 10],
    ['维修资金管理', 8],
    ['建筑本体/附着物问题', 7]
  ];
  chart5.setOption({
    animation: false,
    tooltip: { trigger: 'axis', appendToBody: true, formatter: function(p) { return p[0].name + ': 涉及' + p[0].value + '个小区'; } },
    grid: { left: 180, right: 50, top: 10, bottom: 20 },
    xAxis: { type: 'value', axisLabel: { color: muted } },
    yAxis: {
      type: 'category',
      data: deductionData.map(function(d) { return d[0]; }).reverse(),
      axisLabel: { fontSize: 11, color: ink }
    },
    series: [{
      type: 'bar',
      data: deductionData.map(function(d) {
        return { value: d[1], itemStyle: { color: accent, borderRadius: [0, 3, 3, 0] } };
      }).reverse(),
      barWidth: '55%',
      label: { show: true, position: 'right', formatter: '{c}', fontSize: 10, color: muted }
    }]
  });
  window.addEventListener('resize', function() { chart5.resize(); });
})();
