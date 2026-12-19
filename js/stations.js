/* 24 Artistic Style Stations for《孔雀穿画》 */
window.STATIONS = [
  {
    id: 0, num: '01', key: 'sahara',
    name: '撒哈拉岩画', en: 'Sahara Rock Art', era: '约公元前 6000 年',
    tag: '原始洞穴艺术', desc: '赭石岩壁、粗犷刻线、史前动物剪影与骨笛鼓点',
    audio: 'tribal', frame: 'stone',
    bg: '#8f4726', bg2: '#5f2b16', ground: '#4a2111', accent: '#f0b878', ink: '#2c1309',
    paper: 'stone', mode: 'major', tempoFeel: 'earthy'
  },
  {
    id: 1, num: '02', key: 'egypt',
    name: '古埃及壁画', en: 'Egyptian Fresco', era: '约公元前 1500 年',
    tag: '尼罗河文明', desc: '正面律造型、莎草纸底纹、圣书体与荷鲁斯之眼',
    audio: 'harp', frame: 'egypt',
    bg: '#e5c994', bg2: '#c9a15c', ground: '#b68a44', accent: '#1e6e7a', ink: '#2e1d0f',
    paper: 'papyrus', mode: 'major', tempoFeel: 'processional'
  },
  {
    id: 2, num: '03', key: 'greek',
    name: '希腊黑绘陶瓶', en: 'Black-Figure Vase', era: '约公元前 530 年',
    tag: '古典地中海', desc: '赤陶橙底、黑色剪影与刻线、回纹与陶瓶曲边',
    audio: 'lyre', frame: 'greek',
    bg: '#cb6336', bg2: '#9f4320', ground: '#1a110e', accent: '#f3be7a', ink: '#17100c',
    paper: 'terracotta', mode: 'major', tempoFeel: 'dancing'
  },
  {
    id: 3, num: '04', key: 'han',
    name: '汉画像石', en: 'Han Stone Relief', era: '公元前 202–220 年',
    tag: '两汉石刻拓片', desc: '深灰石刻拓片、阳刻/阴刻白线、车马与流云纹',
    audio: 'chime', frame: 'han',
    bg: '#343638', bg2: '#232527', ground: '#1b1d1f', accent: '#e7e2d5', ink: '#d9d4c7',
    paper: 'rubbing', mode: 'pentatonic', tempoFeel: 'steady'
  },
  {
    id: 4, num: '05', key: 'dunhuang',
    name: '敦煌壁画', en: 'Dunhuang Murals', era: '约公元 400–1000 年',
    tag: '丝路矿物彩绘', desc: '朱砂石青矿物色、藻井莲花纹、飞天飘带与金环',
    audio: 'dunhuang', frame: 'dunhuang',
    bg: '#b95335', bg2: '#7a2f22', ground: '#2a5a59', accent: '#e8c469', ink: '#2c1710',
    paper: 'plaster', mode: 'pentatonic', tempoFeel: 'soaring'
  },
  {
    id: 5, num: '06', key: 'song',
    name: '宋代山水', en: 'Song Ink Landscape', era: '公元 960–1279 年',
    tag: '水墨写意', desc: '宣纸留白、水墨皴法远山、尾羽化作灵动飞白',
    audio: 'guqin', frame: 'scroll',
    bg: '#ebe4d2', bg2: '#d5cbb1', ground: '#bdb296', accent: '#9c2d23', ink: '#1d1f1e',
    paper: 'xuan', mode: 'pentatonic', tempoFeel: 'flowing'
  },
  {
    id: 6, num: '07', key: 'illuminated',
    name: '泥金手抄本', en: 'Illuminated Manuscript', era: '约公元 1300 年',
    tag: '中世纪抄经', desc: '羊皮纸底、哥特花体卷草边框、闪耀金箔点缀',
    audio: 'lute', frame: 'gothic',
    bg: '#e9d8b4', bg2: '#d2b783', ground: '#7c2b27', accent: '#e6b83f', ink: '#2b1b11',
    paper: 'parchment', mode: 'major', tempoFeel: 'merry'
  },
  {
    id: 7, num: '08', key: 'persian',
    name: '波斯细密画', en: 'Persian Miniature', era: '约公元 1500 年',
    tag: '伊斯兰细密艺', desc: '宝石青金石色、繁复花园拱门、金线对称纹饰',
    audio: 'oud', frame: 'persian',
    bg: '#1c4f8a', bg2: '#133560', ground: '#2a6f4e', accent: '#f1c24f', ink: '#1b1624',
    paper: 'parchment', mode: 'major', tempoFeel: 'ornate'
  },
  {
    id: 8, num: '09', key: 'renaissance',
    name: '文艺复兴手稿', en: 'Da Vinci Codex', era: '约公元 1505 年',
    tag: '科学与艺术手稿', desc: '羊皮纸透视网格、棕褐素描线、齿轮与镜像笔记',
    audio: 'harpsichord', frame: 'wood',
    bg: '#e2d0ab', bg2: '#ccb483', ground: '#b69969', accent: '#8e4526', ink: '#4d321c',
    paper: 'parchment', mode: 'major', tempoFeel: 'inventive'
  },
  {
    id: 9, num: '10', key: 'bluewhite',
    name: '青花瓷', en: 'Blue & White Porcelain', era: '明永乐 / 宣德',
    tag: '景德镇釉下彩', desc: '洁白瓷釉高光、钴蓝缠枝莲纹、冰裂开片肌理',
    audio: 'porcelain', frame: 'porcelain',
    bg: '#f2f5f7', bg2: '#dde5ea', ground: '#1a498f', accent: '#2560b4', ink: '#143b78',
    paper: 'porcelain', mode: 'pentatonic', tempoFeel: 'crisp'
  },
  {
    id: 10, num: '11', key: 'shadow',
    name: '皮影戏', en: 'Shadow Puppetry', era: '中国非遗传统',
    tag: '光影镂空戏剧', desc: '暖黄幕布背光、皮影关节连杆、镂空戏曲云纹',
    audio: 'shadow', frame: 'theater',
    bg: '#f7d586', bg2: '#d58c34', ground: '#321409', accent: '#b7281e', ink: '#1f0d06',
    paper: 'screen', mode: 'pentatonic', tempoFeel: 'theatrical'
  },
  {
    id: 11, num: '12', key: 'ukiyoe',
    name: '浮世绘', en: 'Ukiyo-e Woodblock', era: '江户后期',
    tag: '木版套印版画', desc: '北斋巨浪波纹、平涂渐变天空、墨色粗轮廓线',
    audio: 'shamisen', frame: 'ukiyoe',
    bg: '#f0dfbe', bg2: '#89a7b8', ground: '#1d456b', accent: '#d8553b', ink: '#1a2026',
    paper: 'washi', mode: 'pentatonic', tempoFeel: 'lively'
  },
  {
    id: 12, num: '13', key: 'papercut',
    name: '民间剪纸', en: 'Chinese Paper-Cut', era: '民俗非遗艺术',
    tag: '大红宣纸窗花', desc: '高饱和中国红、锯齿毛边、对称镂空花眼尾羽',
    audio: 'folk', frame: 'papercut',
    bg: '#fff8ee', bg2: '#fae7d4', ground: '#c81d25', accent: '#f7c948', ink: '#b9161e',
    paper: 'paper', mode: 'pentatonic', tempoFeel: 'festive'
  },
  {
    id: 13, num: '14', key: 'pointillism',
    name: '点彩', en: 'Pointillism', era: '1886 新印象派',
    tag: '光学并置混色', desc: '修拉式纯色圆点矩阵、蓝紫黄绿光斑并置闪烁',
    audio: 'pizzicato', frame: 'gilt',
    bg: '#cfe2f3', bg2: '#a8d08d', ground: '#5c9142', accent: '#ffcb2f', ink: '#25437c',
    paper: 'canvas', mode: 'major', tempoFeel: 'sparkling'
  },
  {
    id: 14, num: '15', key: 'starry',
    name: '旋涡星夜', en: 'Starry Swirl', era: '1889 后印象派',
    tag: '厚涂旋转笔触', desc: '梵高式短笔触旋涡、金黄新月星云、流动夜空',
    audio: 'piano', frame: 'gilt_thick',
    bg: '#152954', bg2: '#234a87', ground: '#0f1c32', accent: '#f5d049', ink: '#f8e69a',
    paper: 'impasto', mode: 'major', tempoFeel: 'sweeping'
  },
  {
    id: 15, num: '16', key: 'scream',
    name: '扭曲的天空', en: 'Expressionist Wave', era: '1893 表现主义',
    tag: '情绪波浪色彩', desc: '蒙克式血橙紫波浪流云、斜桥栏杆、强烈张力',
    audio: 'expressionist', frame: 'darkwood',
    bg: '#e85b2c', bg2: '#9a2736', ground: '#2a1f36', accent: '#ffcb47', ink: '#1e1022',
    paper: 'canvas', mode: 'minor', tempoFeel: 'intense'
  },
  {
    id: 16, num: '17', key: 'constructivist',
    name: '构成主义海报', en: 'Constructivism', era: '1920s 先锋设计',
    tag: '俄国先锋派', desc: '红黑米白硬朗几何块、倾斜透视射线、工业机械感',
    audio: 'march', frame: 'steel_red',
    bg: '#ede5d2', bg2: '#d9ceb5', ground: '#151515', accent: '#d62828', ink: '#121212',
    paper: 'poster', mode: 'major', tempoFeel: 'punchy'
  },
  {
    id: 17, num: '18', key: 'blueprint',
    name: '工程蓝图', en: 'Engineering Blueprint', era: '工业制图美学',
    tag: '普鲁士蓝制图', desc: '精密网格、白色尺寸标注线、箭头弧线与公差符号',
    audio: 'blueprint', frame: 'draft',
    bg: '#0c3a75', bg2: '#082752', ground: '#0f4c96', accent: '#9fe2ff', ink: '#eef7ff',
    paper: 'blueprint', mode: 'major', tempoFeel: 'precise'
  },
  {
    id: 18, num: '19', key: 'oscilloscope',
    name: '示波器', en: 'CRT Oscilloscope', era: '1960s 电子仪器',
    tag: '荧光正弦光束', desc: '深黑荧光屏、拖着余辉的绿色波形与李萨如尾羽',
    audio: 'osc', frame: 'crt',
    bg: '#040d07', bg2: '#071c0e', ground: '#0d3119', accent: '#3cff7e', ink: '#6eff9e',
    paper: 'crt', mode: 'major', tempoFeel: 'electric'
  },
  {
    id: 19, num: '20', key: 'ascii',
    name: 'ASCII 终端', en: 'ASCII Terminal', era: '1970s 命令行',
    tag: '字符矩阵实时渲染', desc: '等宽字符点阵、磷绿/琥珀字符流、扫描线与提示符',
    audio: 'terminal', frame: 'terminal',
    bg: '#070a08', bg2: '#0d140f', ground: '#0b190f', accent: '#ffb443', ink: '#39f076',
    paper: 'crt', mode: 'major', tempoFeel: 'typed'
  },
  {
    id: 20, num: '21', key: 'eightbit',
    name: '8-bit 游戏', en: '8-bit Pixel Game', era: '1985 像素黄金时代',
    tag: '复古街机/红白机', desc: '像素块世界、有限调色盘、金币砖块、血条与得分 UI',
    audio: 'chiptune', frame: 'pixel',
    bg: '#5c94fc', bg2: '#467de0', ground: '#b65b23', accent: '#f8d840', ink: '#141226',
    paper: 'none', mode: 'major', tempoFeel: 'bouncy'
  },
  {
    id: 21, num: '22', key: 'vaporwave',
    name: '蒸汽波', en: 'Vaporwave', era: '1990s/2010s 美学',
    tag: '复古未来日落', desc: '条纹落日、3D 透视洋红青网格、罗马柱与棕榈剪影',
    audio: 'vaporwave', frame: 'neon',
    bg: '#241046', bg2: '#ff4fa3', ground: '#14082b', accent: '#39f7ff', ink: '#ff7be5',
    paper: 'vhs', mode: 'major', tempoFeel: 'dreamy'
  },
  {
    id: 22, num: '23', key: 'lowpoly',
    name: '低多边形线框', en: 'Low-Poly Wireframe', era: '3D 实时几何',
    tag: '三维投影三角面片', desc: '旋转三角网格地形、发光顶点连线、透视地平线',
    audio: 'fmglass', frame: 'wire',
    bg: '#0c1026', bg2: '#1a2048', ground: '#141b3d', accent: '#62f5d8', ink: '#9f87ff',
    paper: 'none', mode: 'major', tempoFeel: 'crystalline'
  },
  {
    id: 23, num: '24', key: 'ide',
    name: '代码编辑器', en: 'Code Editor IDE', era: '当代 · 此时此刻',
    tag: '现代编程工作区', desc: '暗色 IDE 界面、语法高亮代码行、行号与光标闪烁',
    audio: 'modern', frame: 'ide',
    bg: '#1b1e28', bg2: '#232836', ground: '#2a3040', accent: '#7dcfff', ink: '#c0caf5',
    paper: 'none', mode: 'major', tempoFeel: 'uplifting'
  }
];
