export type Step = {
  tag: string
  lead: string
  text: string
  source: string
}

export type Example = {
  key: string
  label: string
  title: string
  question: string
  workspace: string[]
  active: number
  sources: string[]
  steps: Step[]
}

export const EXAMPLES: Example[] = [
  {
    key: 'grade',
    label: '月考阅卷',
    title: '工作台 · 月考阅卷',
    question: '高二（3）班这次月考的答题卡批完了吗？哪几题丢分最多？',
    workspace: ['阅卷任务', '班级', '成绩', '识别队列'],
    active: 0,
    sources: ['答题卡 · 高二（3）班', '试卷 · 数学月考', '评分要点'],
    steps: [
      {
        tag: '调取',
        lead: '取到 42 份答题卡。',
        text: '扫描件按页码标定框归并到人，多页答卷不会串页。',
        source: '答题卡 · 高二（3）班',
      },
      {
        tag: '识别',
        lead: '客观题在本机判分。',
        text: '涂卡与填空手写由桌面端本地识别，不消耗 AI 额度。',
        source: '识别队列',
      },
      {
        tag: '批改',
        lead: '主观题给出建议分。',
        text: 'AI 按评分要点逐题打分，教师复判确认后才计入成绩。',
        source: '试卷 · 数学月考',
      },
      {
        tag: '汇总',
        lead: '第 7、12 题失分最集中。',
        text: '生成班级成绩与逐题得分率。',
        source: '成绩单',
      },
    ],
  },
  {
    key: 'checkin',
    label: '早读签到',
    title: '工作台 · 早读签到',
    question: '今天早读，班里还有谁没签到？',
    workspace: ['课堂日常', '签到记录', '积分', '课时'],
    active: 1,
    sources: ['签到 · 早读', '班级 · 高二（3）班', '积分记录'],
    steps: [
      {
        tag: '生成',
        lead: '签到码带教室、科目与有效期。',
        text: '教师在后台生成，学生扫码或输入签到码。',
        source: '签到 · 早读',
      },
      {
        tag: '上屏',
        lead: '签到经实时通道推上班级大屏。',
        text: '谁已经签到，教室里当场可见。',
        source: '班级大屏',
      },
      {
        tag: '汇总',
        lead: '38 人已签，4 人未签。',
        text: '已签与未签名单分开列出，点名时逐个确认。',
        source: '班级 · 高二（3）班',
      },
      {
        tag: '联动',
        lead: '出勤可以联动积分。',
        text: '手工修正必须填写原因，修改留痕可回溯。',
        source: '积分记录',
      },
    ],
  },
  {
    key: 'device',
    label: '设备巡检',
    title: '工作台 · 设备巡检',
    question: '三楼教室的设备现在在线吗？屏幕上正在放什么？',
    workspace: ['设备树', '班级监视', '切片回放'],
    active: 1,
    sources: ['设备 · 三楼', '屏幕流', '摄像头流'],
    steps: [
      {
        tag: '定位',
        lead: '在设备树里找到三楼的教室。',
        text: '设备树按年级、班级与在线状态组织。',
        source: '设备 · 三楼',
      },
      {
        tag: '检查',
        lead: '3 台在线，1 台离线。',
        text: '离线设备在树里单独标出。',
        source: '设备树',
      },
      {
        tag: '查看',
        lead: '屏幕与摄像头两路画面同时可看。',
        text: '桌面端自带推流，办公室的浏览器里就能查看。',
        source: '屏幕流 · 摄像头流',
      },
      {
        tag: '回放',
        lead: '错过也能回看。',
        text: '录像 15 分钟一段，加密落远程磁盘，保留三天。',
        source: '切片回放',
      },
    ],
  },
]
