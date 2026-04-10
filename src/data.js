// =============================================================
// 题目库（45 题）
// 每题 4 个选项；一次答完，输出 3 个结果池的匹配结论。
// 维度键见 ori.md 第二节。
// =============================================================

const QUESTIONS_BASE = [
  { id: 'Q01', text: '夜深了，你躺在床上最可能在做什么？', options: [
    { text: '列明天的待办清单', dims: [['systematic', 3], ['strategic', 2]] },
    { text: '反刍今天说错的一句话', dims: [['melancholic', 3], ['empathic', 1]] },
    { text: '随手刷点东西，等困意自己来', dims: [['avoidant', 2], ['creative', 2]] }
  ]},
  { id: 'Q02', text: '朋友给你发了条长语音：', options: [
    { text: '直接拖到进度条末尾听结尾', dims: [['pragmatic', 3], ['strategic', 1]] },
    { text: '老老实实从头听到尾', dims: [['empathic', 3], ['systematic', 1]] },
    { text: '先回一句「晚点听」，给自己留缓冲', dims: [['avoidant', 2], ['observer', 2]] }
  ]},
  { id: 'Q03', text: '超市里见到一个没吃过的新口味：', options: [
    { text: '直接拿，试了再说', dims: [['impulsive', 3], ['creative', 2]] },
    { text: '先看评价/成分再决定', dims: [['observer', 3], ['systematic', 1]] },
    { text: '先放进购物车，逛一圈回来再定', dims: [['strategic', 2], ['pragmatic', 2]] }
  ]},
  { id: 'Q04', text: '截止日期前一天，任务还没开始：', options: [
    { text: '肾上腺素飙升，今晚一气呵成', dims: [['impulsive', 3], ['creative', 2]] },
    { text: '先列计划把剩下的时间切片', dims: [['systematic', 3], ['strategic', 2]] },
    { text: '先做最关键的 20%，剩下的尽量补', dims: [['pragmatic', 3], ['observer', 1]] }
  ]},
  { id: 'Q05', text: '有人在群里提出跟你不同的方案：', options: [
    { text: '立刻打字指出漏洞', dims: [['expressive', 3], ['stubborn', 2]] },
    { text: '先听完，然后按自己的打', dims: [['observer', 2], ['stubborn', 3]] },
    { text: '试着折中一下，看看能不能拼成一个新方案', dims: [['empathic', 2], ['creative', 2]] }
  ]},
  { id: 'Q06', text: '久未联系的人突然来访，你会：', options: [
    { text: '先回一个字，看对方下一句', dims: [['observer', 3], ['strategic', 2]] },
    { text: '关灯不动，假装没在家', dims: [['avoidant', 3], ['melancholic', 1]] },
    { text: '直接问「怎么了」，先确认来意', dims: [['pragmatic', 3], ['expressive', 1]] }
  ]},
  { id: 'Q07', text: '整理房间时你是：', options: [
    { text: '每件东西有固定位置，不到位就焦虑', dims: [['systematic', 3], ['stubborn', 2]] },
    { text: '堆着没事，需要时再翻', dims: [['pragmatic', 2], ['avoidant', 2]] },
    { text: '先粗分区，至少看起来别太乱', dims: [['pragmatic', 2], ['systematic', 2]] }
  ]},
  { id: 'Q08', text: '你对「规则」的基本态度：', options: [
    { text: '规则是保证大家都过得去的底线', dims: [['systematic', 3], ['empathic', 2]] },
    { text: '聪明人是可以绕开规则的', dims: [['creative', 2], ['ambitious', 3]] },
    { text: '先看这条规则到底值不值得遵守', dims: [['observer', 2], ['pragmatic', 2]] }
  ]},
  { id: 'Q09', text: '感到焦虑时你最可能：', options: [
    { text: '立刻找人倾诉', dims: [['expressive', 3], ['empathic', 2]] },
    { text: '独自消化，等它自己过去', dims: [['melancholic', 3], ['avoidant', 2]] },
    { text: '找点具体的小事做，让脑子先停下来', dims: [['pragmatic', 3], ['systematic', 1]] }
  ]},
  { id: 'Q10', text: '你对「成功」的定义更接近：', options: [
    { text: '有足够的自由，不被任何人管', dims: [['stubborn', 3], ['ambitious', 2]] },
    { text: '身边的人都过得不错', dims: [['empathic', 3], ['systematic', 1]] },
    { text: '做成一件自己认可、别人也服气的事', dims: [['ambitious', 2], ['pragmatic', 2]] }
  ]},
  { id: 'Q11', text: '遇到一个 1v3 的场面，你通常：', options: [
    { text: '退！活着就是赢', dims: [['pragmatic', 3], ['observer', 2]] },
    { text: '反正都来了，冲！', dims: [['impulsive', 3], ['expressive', 2]] },
    { text: '先拉扯一下，看能不能骗出技能再说', dims: [['strategic', 3], ['observer', 1]] }
  ]},
  { id: 'Q12', text: '你夸一个人的时候：', options: [
    { text: '会顺手记下「这人以后可能有用」', dims: [['strategic', 3], ['ambitious', 3]] },
    { text: '纯粹觉得好才夸', dims: [['empathic', 3], ['expressive', 1]] },
    { text: '夸得很具体，让对方知道你真看到了', dims: [['observer', 2], ['empathic', 2]] }
  ]},
  { id: 'Q13', text: '计划被打乱的那一刻，你：', options: [
    { text: '切到备案 B，再不行还有 C', dims: [['strategic', 3], ['systematic', 2]] },
    { text: '「算了，本来计划也只是参考」', dims: [['avoidant', 2], ['pragmatic', 2]] },
    { text: '先烦几分钟，再临场重组', dims: [['melancholic', 2], ['creative', 2]] }
  ]},
  { id: 'Q14', text: '新爱好 get 的第一时间你会：', options: [
    { text: '立刻告诉所有人', dims: [['expressive', 3], ['impulsive', 2]] },
    { text: '先自己玩一阵，玩明白再说', dims: [['observer', 3], ['melancholic', 1]] },
    { text: '先搜攻略和装备清单，把坑都避掉', dims: [['systematic', 2], ['strategic', 2]] }
  ]},
  { id: 'Q15', text: '被夸的时候你的第一反应是：', options: [
    { text: '「他是不是在讽刺我」', dims: [['observer', 2], ['melancholic', 3]] },
    { text: '「我知道」', dims: [['stubborn', 3], ['ambitious', 2]] },
    { text: '嘴上谦虚一下，心里默默记一整天', dims: [['expressive', 1], ['melancholic', 2], ['empathic', 1]] }
  ]},
  { id: 'Q16', text: '闹钟响了：', options: [
    { text: '立刻起来，没有第二次机会', dims: [['impulsive', 2], ['pragmatic', 3]] },
    { text: '按掉再定五分钟', dims: [['avoidant', 3]] },
    { text: '先看今天安排值不值得起，再决定', dims: [['observer', 2], ['strategic', 2]] }
  ]},
  { id: 'Q17', text: '电梯门快关了，另一个人在赶：', options: [
    { text: '按开门键等他', dims: [['empathic', 4]] },
    { text: '假装没看见，门关了就关了', dims: [['avoidant', 2], ['pragmatic', 1]] },
    { text: '先看自己赶不赶时间，再决定要不要等', dims: [['pragmatic', 2], ['observer', 2]] }
  ]},
  { id: 'Q18', text: '冰箱里最后一盒牛奶：', options: [
    { text: '立刻喝掉，先下手为强', dims: [['impulsive', 3], ['pragmatic', 1]] },
    { text: '留着，可能有人更需要', dims: [['empathic', 3]] },
    { text: '先在群里问一句，没人回再喝', dims: [['systematic', 2], ['empathic', 2]] }
  ]},
  { id: 'Q19', text: '买薯片你会：', options: [
    { text: '永远买原味', dims: [['stubborn', 3], ['pragmatic', 2]] },
    { text: '每次换一种口味', dims: [['creative', 3], ['impulsive', 1]] },
    { text: '熟悉和新鲜各拿一包，给自己兜底', dims: [['strategic', 2], ['creative', 1], ['pragmatic', 1]] }
  ]},
  { id: 'Q20', text: '独处的下午你通常：', options: [
    { text: '开了 N 个标签页一个没看完', dims: [['creative', 3], ['melancholic', 1]] },
    { text: '制定宏大计划，然后睡一觉', dims: [['ambitious', 1], ['avoidant', 3]] },
    { text: '把一直拖着的小事处理掉两三件', dims: [['pragmatic', 3], ['systematic', 1]] }
  ]},
  { id: 'Q21', text: '外卖迟到很久终于送到：', options: [
    { text: '已经提前写好差评', dims: [['impulsive', 3], ['expressive', 2]] },
    { text: '算了，人家也不容易', dims: [['empathic', 3], ['avoidant', 1]] },
    { text: '先收下吃饭，再看要不要投诉补偿', dims: [['pragmatic', 3], ['strategic', 1]] }
  ]},
  { id: 'Q22', text: '有人当面插队你会：', options: [
    { text: '直接说「你插队了」', dims: [['expressive', 3], ['stubborn', 2]] },
    { text: '算了，今天不是骂人的心情', dims: [['avoidant', 2], ['empathic', 1]] },
    { text: '先盯着他看两秒，确认对方是不是装傻', dims: [['observer', 3], ['pragmatic', 1]] }
  ]},
  { id: 'Q23', text: '购物车里收藏了几百件：', options: [
    { text: '只收藏，从不回看', dims: [['avoidant', 2], ['creative', 1]] },
    { text: '会定期清理取舍', dims: [['systematic', 3]] },
    { text: '等大促时统一比较，像在打仗', dims: [['strategic', 3], ['pragmatic', 1]] }
  ]},
  { id: 'Q24', text: '感兴趣的课程你：', options: [
    { text: '立刻报名，开始学', dims: [['impulsive', 2], ['ambitious', 2]] },
    { text: '先收藏，「等有空再看」', dims: [['avoidant', 3], ['melancholic', 1]] },
    { text: '先翻大纲和评价，确认值得再下手', dims: [['observer', 2], ['systematic', 2]] }
  ]},
  { id: 'Q25', text: '做了一个艰难的决定后你会：', options: [
    { text: '立刻往下走，不回头', dims: [['strategic', 3], ['stubborn', 2]] },
    { text: '反复回想「有没有更好的选法」', dims: [['melancholic', 3]] },
    { text: '找个信得过的人复盘一遍，确认自己没偏', dims: [['empathic', 2], ['observer', 2]] }
  ]},
  { id: 'Q26', text: '创意通常是怎么来的？', options: [
    { text: '随机降临，我也不知道', dims: [['creative', 3], ['impulsive', 1]] },
    { text: '看别人的，然后想「我能做得更好」', dims: [['ambitious', 3], ['strategic', 2]] },
    { text: '先积累一堆素材，某天突然连起来', dims: [['observer', 2], ['creative', 2]] }
  ]},
  { id: 'Q27', text: '无聊会议上你最可能：', options: [
    { text: '突然说一句让自己看起来在认真听', dims: [['observer', 3], ['strategic', 2]] },
    { text: '在本子上画画 / 划水', dims: [['creative', 3], ['avoidant', 2]] },
    { text: '顺手把待办排一下，至少别白坐', dims: [['systematic', 2], ['pragmatic', 2]] }
  ]},
  { id: 'Q28', text: '三件事同时来：', options: [
    { text: '列清单按优先级做', dims: [['systematic', 3], ['strategic', 1]] },
    { text: '先做最容易的一件积累成就感', dims: [['pragmatic', 3]] },
    { text: '先看哪件最可能炸，再优先灭火', dims: [['observer', 2], ['strategic', 2]] }
  ]},
  { id: 'Q29', text: '在不感兴趣的聚会上，你：', options: [
    { text: '找个角落刷手机假装很忙', dims: [['avoidant', 3], ['melancholic', 2]] },
    { text: '主动制造话题让大家好过', dims: [['empathic', 3], ['expressive', 2]] },
    { text: '先观察气氛，找到一个还能聊的人挂着', dims: [['observer', 3], ['pragmatic', 1]] }
  ]},
  { id: 'Q30', text: '手机最后 5% 的电量你会：', options: [
    { text: '用来发一条朋友圈', dims: [['expressive', 3], ['impulsive', 2]] },
    { text: '留着备用，关上屏幕', dims: [['pragmatic', 3], ['systematic', 1]] },
    { text: '赶紧找充电口，同时继续低电量苟着用', dims: [['strategic', 2], ['avoidant', 1], ['pragmatic', 1]] }
  ]},
  { id: 'Q31', text: '你面对大目标的方式是：', options: [
    { text: '先说出去，利用外部压力逼自己', dims: [['ambitious', 3], ['expressive', 2]] },
    { text: '闷头做，做到了再说', dims: [['melancholic', 2], ['stubborn', 3]] },
    { text: '先拆成阶段目标，边做边校准', dims: [['systematic', 2], ['strategic', 2]] }
  ]},
  { id: 'Q32', text: '在陌生城市迷路了：', options: [
    { text: '随便走走，也许有惊喜', dims: [['creative', 3], ['impulsive', 2]] },
    { text: '立刻打开地图规划最优路线', dims: [['systematic', 3], ['strategic', 2]] },
    { text: '先问本地人，顺便蹭点真实经验', dims: [['expressive', 2], ['empathic', 1], ['pragmatic', 1]] }
  ]},
  { id: 'Q33', text: '被分配到不擅长的任务：', options: [
    { text: '接下来，偷偷学', dims: [['pragmatic', 2], ['empathic', 2]] },
    { text: '立刻说「这不是我的强项」', dims: [['expressive', 3], ['stubborn', 2]] },
    { text: '先问清标准和边界，再决定接多深', dims: [['observer', 2], ['strategic', 2]] }
  ]},
  { id: 'Q34', text: '你更相信：', options: [
    { text: '数据和流程', dims: [['systematic', 3], ['strategic', 1]] },
    { text: '直觉和经验', dims: [['creative', 2], ['observer', 2]] },
    { text: '先看数据，再用经验修正', dims: [['systematic', 2], ['observer', 2]] }
  ]},
  { id: 'Q35', text: '一件事做砸了，你会：', options: [
    { text: '归因于运气，下次再战', dims: [['avoidant', 2], ['impulsive', 1]] },
    { text: '记录数据，下次改进', dims: [['systematic', 3], ['melancholic', 1]] },
    { text: '先缓一会儿，等情绪下去再复盘', dims: [['melancholic', 2], ['pragmatic', 1], ['avoidant', 1]] }
  ]},
  { id: 'Q36', text: '你的手机通知设置：', options: [
    { text: '全关，我需要所有安静', dims: [['melancholic', 2], ['avoidant', 2]] },
    { text: '全开，错过一条都会焦虑', dims: [['expressive', 2], ['empathic', 2]] },
    { text: '分人分 app 精准控制，只留重要的', dims: [['systematic', 3], ['strategic', 1]] }
  ]},
  { id: 'Q37', text: '面对一个「拖久了的事」，你：', options: [
    { text: '最后一刻冲刺完成', dims: [['impulsive', 3], ['creative', 1]] },
    { text: '干脆放弃，下次再说', dims: [['avoidant', 3]] },
    { text: '拆成一个今天也能做完的小步骤', dims: [['systematic', 2], ['pragmatic', 2]] }
  ]},
  { id: 'Q38', text: '独处超过一整天后，你：', options: [
    { text: '被充满了电，感觉超好', dims: [['melancholic', 3], ['observer', 1]] },
    { text: '开始坐立不安，想找人说话', dims: [['expressive', 3], ['empathic', 2]] },
    { text: '还行，但最好和熟人浅聊一下续命', dims: [['pragmatic', 1], ['empathic', 2], ['avoidant', 1]] }
  ]},
  { id: 'Q39', text: '有个人反复请求你的帮助：', options: [
    { text: '尽量帮到底，不计成本', dims: [['empathic', 4]] },
    { text: '有边界的，超过就拒绝', dims: [['pragmatic', 3], ['systematic', 1]] },
    { text: '先帮一次，再看对方是不是把你当默认方案', dims: [['observer', 2], ['strategic', 2]] }
  ]},
  { id: 'Q40', text: '你对「被看见」的感受：', options: [
    { text: '喜欢，能量来源', dims: [['expressive', 3], ['ambitious', 2]] },
    { text: '不必，做事不是给别人看的', dims: [['melancholic', 2], ['stubborn', 2]] },
    { text: '看场合，作品被看见比我本人被看见更重要', dims: [['creative', 1], ['pragmatic', 2], ['observer', 1]] }
  ]},
  { id: 'Q41', text: '跟你完全不合拍的人合作：', options: [
    { text: '先观察他怎么动再调整', dims: [['observer', 3], ['strategic', 2]] },
    { text: '直接说出差异，摊开来谈', dims: [['expressive', 3], ['pragmatic', 1]] },
    { text: '先把职责切开，少互相影响最省事', dims: [['systematic', 2], ['avoidant', 1], ['pragmatic', 1]] }
  ]},
  { id: 'Q42', text: '看到一件显然会失败的事：', options: [
    { text: '忍不住提醒一下', dims: [['empathic', 2], ['expressive', 2]] },
    { text: '不关我事，让它去', dims: [['pragmatic', 2], ['observer', 2]] },
    { text: '先看自己有没有资格和筹码去提醒', dims: [['strategic', 2], ['observer', 2]] }
  ]},
  { id: 'Q43', text: '收到一份「不太喜欢」的礼物：', options: [
    { text: '真情表演感谢', dims: [['empathic', 3], ['pragmatic', 1]] },
    { text: '礼貌收下但表情会漏', dims: [['stubborn', 2], ['expressive', 2]] },
    { text: '谢谢收下，再默默研究怎么把它用出价值', dims: [['creative', 2], ['pragmatic', 2]] }
  ]},
  { id: 'Q44', text: '一个远大的梦想浮现时，你：', options: [
    { text: '立刻写下来，开始规划', dims: [['ambitious', 3], ['systematic', 2]] },
    { text: '偷偷放心里，怕说出来被笑', dims: [['melancholic', 3], ['avoidant', 1]] },
    { text: '先试做一点，确认它不是一时上头', dims: [['pragmatic', 2], ['observer', 2]] }
  ]},
  { id: 'Q45', text: '「成功」这个词对你来说：', options: [
    { text: '在某个领域被记住', dims: [['ambitious', 3], ['strategic', 1]] },
    { text: '做自己热爱的事，刚好能养活自己', dims: [['melancholic', 2], ['creative', 2]] },
    { text: '把日子过顺，把想做的事长期做下去', dims: [['pragmatic', 3], ['stubborn', 1]] }
  ]}
]

const FOURTH_OPTIONS = [
  { text: '什么都不想，困了就直接睡', dims: [['pragmatic', 3], ['stubborn', 1]] },
  { text: '先转文字总结一下重点，再决定要不要细听', dims: [['systematic', 2], ['pragmatic', 2]] },
  { text: '问身边的人一句「你吃过吗」', dims: [['expressive', 2], ['observer', 2]] },
  { text: '先把最麻烦的那段开个头，逼自己进入状态', dims: [['stubborn', 2], ['pragmatic', 2]] },
  { text: '先不说话，把聊天记录翻回去确认上下文', dims: [['observer', 3], ['systematic', 1]] },
  { text: '约个具体时间再聊，不想临时被打断节奏', dims: [['systematic', 2], ['avoidant', 1], ['pragmatic', 1]] },
  { text: '一边收一边丢，快准狠地清场', dims: [['impulsive', 2], ['pragmatic', 2]] },
  { text: '表面遵守，私下给自己留弹性空间', dims: [['strategic', 2], ['avoidant', 1], ['creative', 1]] },
  { text: '把情绪写下来，等脑子清楚一点再处理', dims: [['melancholic', 3], ['systematic', 1]] },
  { text: '能持续做想做的事，同时不欠谁的人情', dims: [['pragmatic', 2], ['stubborn', 2]] },
  { text: '先喊队友，看有没有机会把局面反打成团战', dims: [['expressive', 2], ['strategic', 2]] },
  { text: '嘴上轻轻带过，回头再默默对这个人加分', dims: [['observer', 2], ['strategic', 2]] },
  { text: '先确认损失边界，再决定补救到哪一步', dims: [['pragmatic', 2], ['systematic', 2]] },
  { text: '看看这个爱好能不能顺手认识新朋友', dims: [['expressive', 2], ['empathic', 2]] },
  { text: '认真接住这份夸奖，并顺手把功劳分一点出去', dims: [['empathic', 2], ['expressive', 2]] },
  { text: '先摸手机看消息，再判断要不要马上起', dims: [['avoidant', 2], ['observer', 2]] },
  { text: '嘴上说着「快快快」，手还是帮对方挡一下', dims: [['expressive', 2], ['empathic', 2]] },
  { text: '拍照发群里问一句「谁要喝」', dims: [['expressive', 2], ['empathic', 1], ['systematic', 1]] },
  { text: '先看看今天心情决定，完全随机', dims: [['creative', 2], ['avoidant', 1], ['impulsive', 1]] },
  { text: '沉进一个兴趣点里，时间直接失踪', dims: [['observer', 2], ['creative', 2]] },
  { text: '先冷静签收，之后用规则把该争取的补回来', dims: [['systematic', 2], ['strategic', 2]] },
  { text: '笑一下记住这人，下次别再让他插到你前面', dims: [['strategic', 2], ['stubborn', 1], ['avoidant', 1]] },
  { text: '打开一遍又关掉，享受一种「我拥有选择」的感觉', dims: [['melancholic', 2], ['creative', 2]] },
  { text: '先问自己学它是为了热爱、效率还是面子', dims: [['observer', 2], ['ambitious', 1], ['pragmatic', 1]] },
  { text: '给自己设一个回看期限，过了就不再纠结', dims: [['systematic', 2], ['stubborn', 1], ['strategic', 1]] },
  { text: '聊天时被一句话点燃，灵感当场拐出来', dims: [['expressive', 2], ['creative', 2]] },
  { text: '一边神游一边精准记住跟自己有关的那句', dims: [['observer', 3], ['avoidant', 1]] },
  { text: '先把手头都过一遍，靠直觉决定先砍哪一件', dims: [['creative', 2], ['impulsive', 2]] },
  { text: '把自己伪装成一个很好聊的人，尽快体面收场', dims: [['expressive', 2], ['strategic', 2]] },
  { text: '用它给重要的人留一句话，剩下的随缘', dims: [['empathic', 2], ['pragmatic', 2]] },
  { text: '先给自己留后路，别把身份绑死在一个目标上', dims: [['observer', 2], ['avoidant', 1], ['strategic', 1]] },
  { text: '看心情选一条路，只要别让我觉得被困住', dims: [['stubborn', 2], ['creative', 2]] },
  { text: '先估一下投入产出，再决定要不要练这项新能力', dims: [['pragmatic', 3], ['strategic', 1]] },
  { text: '能说服我的事实，通常是数据和直觉同时点头', dims: [['systematic', 1], ['observer', 1], ['creative', 1], ['strategic', 1]] },
  { text: '先把面子捡回来，再慢慢承认哪些地方没做好', dims: [['stubborn', 2], ['expressive', 1], ['melancholic', 1]] },
  { text: '重要的人全开，其余都静音，我不想被全部世界叫醒', dims: [['empathic', 1], ['systematic', 2], ['avoidant', 1]] },
  { text: '约一个外部节点逼自己交差，不给继续拖的借口', dims: [['ambitious', 2], ['systematic', 1], ['expressive', 1]] },
  { text: '会开始想约谁出门，但不一定真的发出去', dims: [['melancholic', 2], ['expressive', 1], ['avoidant', 1]] },
  { text: '帮，但会顺手教方法，希望以后别总来找我', dims: [['empathic', 2], ['systematic', 2]] },
  { text: '被看见可以，但我希望别人看到的是完成度', dims: [['systematic', 2], ['ambitious', 1], ['creative', 1]] },
  { text: '先把共同目标讲清楚，不然合作只会越做越歪', dims: [['expressive', 2], ['systematic', 2]] },
  { text: '先记下来，等它真要砸时再用一句话点醒', dims: [['observer', 2], ['strategic', 2]] },
  { text: '当场笑着接住，之后默默转手成更适合自己的样子', dims: [['avoidant', 1], ['creative', 2], ['pragmatic', 1]] },
  { text: '先拿它做一次小实验，证明确实值得我投入', dims: [['observer', 2], ['ambitious', 1], ['pragmatic', 1]] },
  { text: '能把自己的生活、关系和野心都安排明白', dims: [['systematic', 2], ['pragmatic', 1], ['ambitious', 1]] }
]

export const QUESTIONS = QUESTIONS_BASE.map((question, index) => ({
  ...question,
  options: [...question.options, FOURTH_OPTIONS[index]]
}))

const DIMENSION_LABELS = {
  strategic: '布局感',
  impulsive: '爆发力',
  systematic: '秩序感',
  avoidant: '回旋空间',
  expressive: '存在感',
  observer: '判断力',
  empathic: '共情力',
  ambitious: '企图心',
  creative: '灵感值',
  stubborn: '定力',
  pragmatic: '落地感',
  melancholic: '反刍度'
}

const DIMENSION_INSIGHTS = {
  strategic: '你做决定前会先摆好棋盘，不太爱裸冲。',
  impulsive: '你身上有很强的起手感，很多事情靠先动赢半步。',
  systematic: '你天然会把混乱事物收束成可执行的秩序。',
  avoidant: '你知道什么时候该绕开硬碰硬，把损耗压低。',
  expressive: '你不太像背景板，情绪和观点都会留下痕迹。',
  observer: '你常常先看局势，再决定自己站哪一边。',
  empathic: '你会本能地把别人感受算进自己的判断里。',
  ambitious: '你对结果和位置有感觉，不会只满足于参与。',
  creative: '你容易从杂乱信息里拐出新思路，反应很有个人味。',
  stubborn: '你一旦认准某个方向，很难被轻易带偏。',
  pragmatic: '你更在乎事情有没有落地，而不是姿态是否漂亮。',
  melancholic: '你会反复咀嚼细节，所以很多判断带着后劲。'
}

const DIMENSION_SHADOWS = {
  strategic: '有时你太会算后手，反而容易把出手点拖晚。',
  impulsive: '你最怕的是上头时把局势一起点燃。',
  systematic: '一旦规则失灵，你会比别人更容易烦躁。',
  avoidant: '你给别人留空间时，也可能顺手把机会一起放走。',
  expressive: '你强输出的时候，别人未必跟得上你的节奏。',
  observer: '你看得太清楚时，会短暂卡在「先别动」里。',
  empathic: '你照顾全场的时候，偶尔会忘了自己也有边界。',
  ambitious: '你一旦认真起来，会对自己和别人都变得更苛。',
  creative: '灵感很多时，你也容易被自己的分支带跑。',
  stubborn: '你最稳定的地方，也常常是最难转弯的地方。',
  pragmatic: '你重视结果时，偶尔会嫌弃那些慢热但重要的过程。',
  melancholic: '你想得很深时，也容易在夜里把一件事想太久。'
}

function topDimensions(dimensions, count = 3) {
  return Object.entries(dimensions)
    .sort((a, b) => b[1] - a[1])
    .slice(0, count)
    .map(([key]) => key)
}

function buildFigure({ id, name, emoji, pool, franchise, role, punch, dimensions, note, dossier }) {
  const tops = topDimensions(dimensions, 3)
  const like = dossier
    ? [note, dossier.abstract, ...dossier.observations]
    : note
    ? [note, ...tops.slice(0, 2).map(key => DIMENSION_INSIGHTS[key]), `你的核心关键词偏向${tops.map(key => DIMENSION_LABELS[key]).join(' / ')}。`]
    : [...tops.map(key => DIMENSION_INSIGHTS[key]), `你的核心关键词偏向${tops.map(key => DIMENSION_LABELS[key]).join(' / ')}。`]

  const unlike = dossier
    ? [dossier.systemRemark, ...dossier.notes]
    : [
      DIMENSION_SHADOWS[tops[0]],
      DIMENSION_SHADOWS[tops[1] || tops[0]],
      '这不是命中注定的人设，更像是你当前最常用的一套处事算法。'
    ]

  return {
    id,
    name,
    emoji,
    pool,
    source: pool,
    franchise,
    role,
    punch,
    dossierTitle: dossier?.title,
    dimensions,
    like,
    unlike
  }
}

const positiveProfiles = {
  strategist: { strategic: 5, systematic: 4, observer: 4, pragmatic: 3, ambitious: 2, stubborn: 1 },
  reformer: { systematic: 5, ambitious: 4, strategic: 3, stubborn: 3, pragmatic: 2, expressive: 1 },
  guardian: { empathic: 5, pragmatic: 4, systematic: 3, stubborn: 3, observer: 2, strategic: 1 },
  scholar: { melancholic: 4, observer: 4, systematic: 3, creative: 3, stubborn: 2, pragmatic: 1 },
  explorer: { creative: 4, observer: 4, pragmatic: 3, impulsive: 2, strategic: 2, melancholic: 1 },
  commander: { pragmatic: 4, strategic: 4, stubborn: 3, expressive: 2, ambitious: 2, observer: 1 },
  diplomat: { empathic: 4, observer: 4, strategic: 3, expressive: 2, systematic: 2, pragmatic: 1 },
  healer: { empathic: 5, systematic: 3, observer: 3, melancholic: 2, pragmatic: 2, stubborn: 1 },
  pioneer: { ambitious: 4, creative: 4, pragmatic: 3, systematic: 2, impulsive: 2, observer: 1 },
  backbone: { stubborn: 4, pragmatic: 4, strategic: 2, empathic: 2, melancholic: 2, systematic: 1 }
}

const curiousProfiles = {
  powerbroker: { ambitious: 5, strategic: 4, observer: 3, stubborn: 2, expressive: 2, pragmatic: 2 },
  chaosmaker: { impulsive: 5, expressive: 4, stubborn: 3, ambitious: 2, creative: 2, pragmatic: 1 },
  trickster: { creative: 4, observer: 4, expressive: 3, strategic: 3, avoidant: 1, pragmatic: 1 },
  survivor: { strategic: 4, observer: 4, avoidant: 3, pragmatic: 3, stubborn: 2, melancholic: 1 },
  decadent: { expressive: 4, creative: 3, impulsive: 3, avoidant: 2, ambitious: 2, melancholic: 1 },
  obsessive: { stubborn: 4, melancholic: 4, strategic: 3, systematic: 2, ambitious: 2, observer: 1 },
  eccentric: { creative: 5, melancholic: 3, observer: 3, expressive: 2, stubborn: 2, avoidant: 1 },
  romantic: { empathic: 4, expressive: 3, melancholic: 3, creative: 3, stubborn: 1, observer: 1 },
  showman: { expressive: 5, ambitious: 3, creative: 3, impulsive: 2, observer: 1, pragmatic: 1 },
  wildcard: { impulsive: 4, creative: 4, observer: 2, stubborn: 2, expressive: 2, avoidant: 1 }
}

const gameProfiles = {
  shotcaller: { strategic: 5, observer: 4, systematic: 3, pragmatic: 3, expressive: 2, ambitious: 2 },
  assassin: { impulsive: 4, observer: 4, strategic: 3, creative: 3, stubborn: 2, pragmatic: 1 },
  controller: { systematic: 4, strategic: 4, observer: 3, pragmatic: 2, stubborn: 2, melancholic: 1 },
  playmaker: { expressive: 4, creative: 4, impulsive: 3, observer: 2, empathic: 2, ambitious: 1 },
  support: { empathic: 5, systematic: 3, observer: 3, pragmatic: 2, expressive: 2, avoidant: 1 },
  initiator: { impulsive: 4, pragmatic: 4, stubborn: 3, expressive: 2, strategic: 2, observer: 1 },
  allrounder: { pragmatic: 4, systematic: 3, observer: 3, stubborn: 2, empathic: 2, strategic: 1 },
  roamer: { observer: 4, strategic: 4, creative: 3, pragmatic: 2, avoidant: 1, expressive: 1 },
  latecarry: { ambitious: 4, stubborn: 3, observer: 3, strategic: 3, melancholic: 2, pragmatic: 1 },
  trickster: { creative: 5, expressive: 3, strategic: 3, observer: 2, impulsive: 2, avoidant: 1 }
}

const GAME_ARCHETYPES = {
  '高地保安': {
    title: '《高地生态与排位生物观察》安全区样本',
    abstract: '该类样本对防御塔、兵线与安全感之间存在高度情感绑定，只要还没到绝境，就会本能地选择更有后路的站位。',
    observations: [
      '常见于“我能打，但你们先上”这一战略姿态。',
      '离开舒适输出区后，战斗欲望与人生观会同时开始波动。',
      '只要还能守塔，就默认这局理论上还没结束。'
    ],
    systemRemark: '系统备注：你不是怂，你只是觉得活着才有后续。',
    notes: [
      '偶尔也可以往前多走两步，世界不会立刻塌。',
      '你的谨慎很实用，但有时也会让机会从你面前自己走过去。'
    ]
  },
  '野区失踪人口': {
    title: '《平行服玩家废话研究》失联样本',
    abstract: '该类样本长期处于“理论上在附近”和“实际上不知道在哪”之间，其战术精髓在于让别人始终无法完全确认你的坐标。',
    observations: [
      '平时存在感偏低，关键节点常突然像索命一样出现。',
      '对“我马上来”这句话拥有近乎哲学级别的依赖。',
      '最擅长在别人松劲的瞬间重新建立存在感。'
    ],
    systemRemark: '系统备注：你不是不参团，你只是和正面战场常年保持微妙距离。',
    notes: [
      '如果能把到场时间再提前半拍，你的说服力会陡增。',
      '神出鬼没是优点，但队友有时真的会以为你在别的地图。'
    ]
  },
  '操作表演艺术家': {
    title: '《峡谷与刀塔抽象行为图鉴》高操作浓度条目',
    abstract: '该类样本对“过程够不够帅”抱有高度敏感，常常愿意为了个人表达效果，接受一定程度的结果波动。',
    observations: [
      '看起来永远很忙，但忙碌和收益之间不一定严格成正比。',
      '即使局面不顺，也希望自己至少输得像亲自设计过。',
      '对“刚刚那波你看见没”有天然表达欲。'
    ],
    systemRemark: '系统备注：别人打游戏求赢，你打游戏求“我刚那波像不像回事”。',
    notes: [
      '你的上限很高，但有时会被自己额外加上的动作戏拖慢节奏。',
      '过程很精彩是优点，问题是队友偶尔更想要结果。'
    ]
  },
  '开局上头王': {
    title: '《非理性对局启动学》前期过热样本',
    abstract: '该类样本在开局阶段拥有异常充沛的行动热情，习惯先把气势拉满，再思考后续是否能接住这一切。',
    observations: [
      '对“再等等”这三个字天然缺少亲近感。',
      '开局三分钟内就有概率把自己活成主角或者事故。',
      '高光来得很早，阵亡也可能来得很早。'
    ],
    systemRemark: '系统备注：你最大的优点是不怕开，最大的缺点是有时候太敢开。',
    notes: [
      '你的冲劲很有感染力，但不是每一波都值得用人生去试错。',
      '如果能把前期的手感留一点到中后段，你会更完整。'
    ]
  },
  '人类售后': {
    title: '《队友情绪修复学》售后保障样本',
    abstract: '该类样本经常在队友快炸、局势快塌、节奏快乱时，自动进入兜底模式。其个人高光不一定最亮，但很多局能续命全靠这类人。',
    observations: [
      '面对混乱局势，第一反应通常不是逃，而是修。',
      '你的人生里经常出现“算了我来补”这类剧情。',
      '队友未必总会感谢你，但通常离不开你。'
    ],
    systemRemark: '系统备注：你在游戏里不像主角，更像主角团的售后保障中心。',
    notes: [
      '你太会兜底时，也容易把别人的问题一起打包背走。',
      '偶尔别急着补全部漏洞，让队友自己承担一点后果也未尝不可。'
    ]
  },
  '摆烂哲学家': {
    title: '《低功耗生存方式导论》摆烂样本',
    abstract: '该类样本并非完全拒绝胜负，而是更倾向于以最低情绪损耗完成整局对抗，并把“算了”活出一种有主见的哲学质地。',
    observations: [
      '可以打，但不想被催着打。',
      '顺风不会太飘，逆风也不会太急。',
      '很擅长把“随便吧”说出一种看透世事的味道。'
    ],
    systemRemark: '系统备注：你不是躺平，你只是比别人更早接受了世界不会永远按计划运行。',
    notes: [
      '你的松弛感很珍贵，但偶尔也会让人分不清你到底有没有认真。',
      '再多一点主动性，你会从“看得开”进化成“真的稳”。'
    ]
  },
  '顺风发言人': {
    title: '《优势局人格膨胀观察》发言样本',
    abstract: '该类样本在顺风局中会同步解锁表达欲、存在感和人格浓度。局势越站在自己这边，越容易产生“我有必要说两句”的冲动。',
    observations: [
      '只要打舒服了，语气和存在感都会一起抬升。',
      '优势局里很难继续低调，容易进入个人风格外放状态。',
      '一旦形成手感，系统会自动默认自己是本局中心。'
    ],
    systemRemark: '系统备注：你不是爱说话，你只是优势一来就觉得自己有义务发表意见。',
    notes: [
      '你的情绪感染力很强，但领先时太飘也容易把节奏带散。',
      '要是能把顺风的自信留一点到逆风，你会更完整。'
    ]
  },
  '赶路者': {
    title: '《团战到场率与路径依赖研究》转场样本',
    abstract: '该类样本长期处于“正在靠近战场”的动态状态，对局内时机并非完全没有判断，只是常与真正的出手点隔着一段漫长转场。',
    observations: [
      '经常在团战结束后补上一句“我到了”。',
      '对角度和时机有执念，因此启动动作通常偏长。',
      '整个人生像一场持续中的赶路和转场。'
    ],
    systemRemark: '系统备注：你不是没参与，你只是一直在参与的路上。',
    notes: [
      '你的蓄力感很强，问题是现实有时不给你那么长的助跑距离。',
      '如果能把启动时间再缩短一点，你会比现在更吓人。'
    ]
  }
}

function materializePool(seeds, profiles) {
  return seeds.map(seed => buildFigure({
    ...seed,
    dimensions: profiles[seed.profile],
    dossier: seed.pool === 'game' ? GAME_ARCHETYPES[seed.role] : undefined
  }))
}

const positiveSeeds = [
  { id: 'HP01', name: '管仲', emoji: '🧭', role: '经世型', punch: '先把盘子做大，再谈谁坐哪里。', profile: 'strategist', pool: 'positiveHistory', franchise: '中国历史', note: '你很像那种先搭系统、再谈执行的人。' },
  { id: 'HP02', name: '晏婴', emoji: '🪶', role: '斡旋型', punch: '说话不一定大声，但总能说到点上。', profile: 'diplomat', pool: 'positiveHistory', franchise: '中国历史', note: '你擅长把锋芒藏进分寸感里。' },
  { id: 'HP03', name: '商鞅', emoji: '📏', role: '变法型', punch: '不怕得罪人，只怕规则不落地。', profile: 'reformer', pool: 'positiveHistory', franchise: '中国历史', note: '你面对混乱时，会本能地想重写规则。' },
  { id: 'HP04', name: '张良', emoji: '♟️', role: '谋局型', punch: '关键不是快，而是看清谁会是最后一步。', profile: 'strategist', pool: 'positiveHistory', franchise: '中国历史', note: '你适合待在决定方向的位置。' },
  { id: 'HP05', name: '萧何', emoji: '📦', role: '托底型', punch: '别人负责高光，你负责全局不断粮。', profile: 'guardian', pool: 'positiveHistory', franchise: '中国历史', note: '你对秩序和兜底有天然责任感。' },
  { id: 'HP06', name: '韩信', emoji: '🏹', role: '将才型', punch: '一旦给足空间，就会打出很高上限。', profile: 'commander', pool: 'positiveHistory', franchise: '中国历史', note: '你适合把复杂局势硬生生打出路。' },
  { id: 'HP07', name: '卫青', emoji: '🛡️', role: '稳阵型', punch: '不喧哗，但真正上场时很少失手。', profile: 'commander', pool: 'positiveHistory', franchise: '中国历史', note: '你偏稳健，不太靠情绪打仗。' },
  { id: 'HP08', name: '霍去病', emoji: '⚡', role: '突击型', punch: '看准了就猛推，不拖泥带水。', profile: 'pioneer', pool: 'positiveHistory', franchise: '中国历史', note: '你有那种年轻、锐利、直接打穿的劲。' },
  { id: 'HP09', name: '班超', emoji: '🌍', role: '远行型', punch: '越是陌生局，越容易激发你的判断力。', profile: 'explorer', pool: 'positiveHistory', franchise: '中国历史', note: '你对未知环境的适应速度通常不慢。' },
  { id: 'HP10', name: '诸葛亮', emoji: '🪭', role: '统筹型', punch: '你脑内永远有第二方案和第三方案。', profile: 'strategist', pool: 'positiveHistory', franchise: '中国历史', note: '你很容易进入「先算一遍」模式。' },
  { id: 'HP11', name: '王猛', emoji: '🗺️', role: '重建型', punch: '乱局不是问题，没框架才是问题。', profile: 'reformer', pool: 'positiveHistory', franchise: '中国历史', note: '你面对烂摊子时反而会更清醒。' },
  { id: 'HP12', name: '谢安', emoji: '🍵', role: '定盘型', punch: '场面再大，你也先稳住呼吸。', profile: 'diplomat', pool: 'positiveHistory', franchise: '中国历史', note: '你擅长在高压环境下保持体面和稳定。' },
  { id: 'HP13', name: '狄仁杰', emoji: '🔎', role: '识局型', punch: '你先看清真相，再决定动多大。', profile: 'guardian', pool: 'positiveHistory', franchise: '中国历史', note: '你有一种不会轻易被表象带走的判断力。' },
  { id: 'HP14', name: '魏征', emoji: '🪨', role: '直谏型', punch: '不好听的话，也要有人负责说。', profile: 'backbone', pool: 'positiveHistory', franchise: '中国历史', note: '你有不太会拐弯的正直。' },
  { id: 'HP15', name: '房玄龄', emoji: '📚', role: '筹划型', punch: '大事靠系统，小事靠节奏。', profile: 'strategist', pool: 'positiveHistory', franchise: '中国历史', note: '你对长线推进比短期兴奋更敏感。' },
  { id: 'HP16', name: '杜如晦', emoji: '⏱️', role: '决断型', punch: '平时低调，临门一脚反而清楚。', profile: 'strategist', pool: 'positiveHistory', franchise: '中国历史', note: '你通常不是最吵的那个人，但关键时刻会给方向。' },
  { id: 'HP17', name: '郭子仪', emoji: '🏇', role: '镇场型', punch: '你适合在混战里把人心重新摆回桌上。', profile: 'guardian', pool: 'positiveHistory', franchise: '中国历史', note: '你既有稳定性，也有让人愿意跟你的气场。' },
  { id: 'HP18', name: '范仲淹', emoji: '🌾', role: '公心型', punch: '先天下之忧而忧，这句话你真能活出一点。', profile: 'healer', pool: 'positiveHistory', franchise: '中国历史', note: '你会把别人是否过得去也算进自己的判断里。' },
  { id: 'HP19', name: '包拯', emoji: '⚖️', role: '守正型', punch: '你最稳定的地方，是标准感。', profile: 'guardian', pool: 'positiveHistory', franchise: '中国历史', note: '你不太容易在原则问题上打折。' },
  { id: 'HP20', name: '王安石', emoji: '🧱', role: '重构型', punch: '你最不怕的事，就是把旧流程拆掉重来。', profile: 'reformer', pool: 'positiveHistory', franchise: '中国历史', note: '你会为了长期效率接受短期阻力。' },
  { id: 'HP21', name: '司马光', emoji: '🕰️', role: '考据型', punch: '资料、脉络、证据，你都想核过一遍。', profile: 'scholar', pool: 'positiveHistory', franchise: '中国历史', note: '你对「先搞清楚」这件事有执念。' },
  { id: 'HP22', name: '文天祥', emoji: '🔥', role: '气节型', punch: '你有一种不愿意把自己活散掉的硬气。', profile: 'backbone', pool: 'positiveHistory', franchise: '中国历史', note: '你内里的坚持感很强。' },
  { id: 'HP23', name: '戚继光', emoji: '⚔️', role: '练兵型', punch: '你会反复磨细节，直到它真正能打。', profile: 'commander', pool: 'positiveHistory', franchise: '中国历史', note: '你对实战结果比空话更敏感。' },
  { id: 'HP24', name: '于谦', emoji: '🏯', role: '扛事型', punch: '事情真落下来时，你反而最像主心骨。', profile: 'backbone', pool: 'positiveHistory', franchise: '中国历史', note: '你遇到硬仗时容易激发出韧性。' },
  { id: 'HP25', name: '张居正', emoji: '📐', role: '整顿型', punch: '你一旦进入状态，会想把整个系统拧紧。', profile: 'reformer', pool: 'positiveHistory', franchise: '中国历史', note: '你对效率低下和流程混乱的忍耐度不高。' },
  { id: 'HP26', name: '左宗棠', emoji: '🐎', role: '推进型', punch: '认准目标后，你不太怕路远。', profile: 'commander', pool: 'positiveHistory', franchise: '中国历史', note: '你有一种越难越往前推的执行力。' },
  { id: 'HP27', name: '曾国藩', emoji: '📘', role: '自修型', punch: '你会逼自己一点点变稳，而不是赌一次顿悟。', profile: 'backbone', pool: 'positiveHistory', franchise: '中国历史', note: '你的厉害常常来自长期自我打磨。' },
  { id: 'HP28', name: '林则徐', emoji: '🚫', role: '止损型', punch: '该刹车的时候，你不会装作没看见。', profile: 'backbone', pool: 'positiveHistory', franchise: '中国历史', note: '你身上有明显的边界意识。' },
  { id: 'HP29', name: '詹天佑', emoji: '🚆', role: '工程型', punch: '你不爱空谈，更想把线路真正修出来。', profile: 'reformer', pool: 'positiveHistory', franchise: '中国历史', note: '你对把事做成的快感非常具体。' },
  { id: 'HP30', name: '蔡锷', emoji: '🗡️', role: '破局型', punch: '关键时刻你会突然变得非常果断。', profile: 'pioneer', pool: 'positiveHistory', franchise: '中国历史', note: '你不是时时刻刻都冲，但真该冲时不会缩。' },
  { id: 'HP31', name: '鲁迅', emoji: '🖋️', role: '洞察型', punch: '你看人看事，常常会直接看到骨头。', profile: 'scholar', pool: 'positiveHistory', franchise: '中国历史', note: '你不太容易被表面叙事糊弄过去。' },
  { id: 'HP32', name: '钱学森', emoji: '🚀', role: '远景型', punch: '你擅长把很远的目标拆成今天能做的步骤。', profile: 'pioneer', pool: 'positiveHistory', franchise: '中国历史', note: '你既有野心，也能把野心变成工程。' },
  { id: 'HP33', name: '邓稼先', emoji: '🧪', role: '静燃型', punch: '你最强的时候，往往没有太多声音。', profile: 'pioneer', pool: 'positiveHistory', franchise: '中国历史', note: '你更像默默把难事做完的人。' },
  { id: 'HP34', name: '袁隆平', emoji: '🌱', role: '丰收型', punch: '你心里总有一个更大范围的「要让大家都过得去」。', profile: 'healer', pool: 'positiveHistory', franchise: '中国历史', note: '你很容易把价值感放在长期惠及别人上。' },
  { id: 'HP35', name: '屠呦呦', emoji: '🌿', role: '实验型', punch: '你愿意在看不见回报时继续做正确的事。', profile: 'healer', pool: 'positiveHistory', franchise: '中国历史', note: '你不是追热闹的人，更像追证据的人。' },
  { id: 'HP36', name: '钟南山', emoji: '🩺', role: '定心型', punch: '别人慌的时候，你会优先把事实摆出来。', profile: 'guardian', pool: 'positiveHistory', franchise: '中国历史', note: '你在群体焦虑里反而容易显得可靠。' },
  { id: 'HP37', name: '南仁东', emoji: '📡', role: '望远型', punch: '很多人只看到现在，你会盯着十年后的天空。', profile: 'scholar', pool: 'positiveHistory', franchise: '中国历史', note: '你对长期工程的耐心很珍贵。' },
  { id: 'HP38', name: '黄旭华', emoji: '🌊', role: '潜行型', punch: '你做成事不一定非要被所有人当场看见。', profile: 'backbone', pool: 'positiveHistory', franchise: '中国历史', note: '你对「默默扛住」这件事很有适配度。' },
  { id: 'HP39', name: '苏轼', emoji: '🌙', role: '通透型', punch: '你有把苦日子活出弹性的能力。', profile: 'scholar', pool: 'positiveHistory', franchise: '中国历史', note: '你会在反刍之后长出自己的幽默感。' },
  { id: 'HP40', name: '李时珍', emoji: '📗', role: '求证型', punch: '你很少只凭道听途说下结论。', profile: 'healer', pool: 'positiveHistory', franchise: '中国历史', note: '你天然偏向细查、比对、验证。' },
  { id: 'HP41', name: '徐霞客', emoji: '🥾', role: '踏查型', punch: '你对亲自走过一遍这件事有执念。', profile: 'explorer', pool: 'positiveHistory', franchise: '中国历史', note: '你习惯靠亲身体验建立判断。' },
  { id: 'HP42', name: '郑和', emoji: '⛵', role: '远航型', punch: '你对大规模协同这件事并不发怵。', profile: 'explorer', pool: 'positiveHistory', franchise: '中国历史', note: '你对跨场景协同的适应力不错。' },
  { id: 'HP43', name: '王阳明', emoji: '🪷', role: '知行型', punch: '想明白不算完，你还想把它真正活出来。', profile: 'scholar', pool: 'positiveHistory', franchise: '中国历史', note: '你对内在一致性的要求很高。' },
  { id: 'HP44', name: '孙思邈', emoji: '🍵', role: '仁术型', punch: '你的善意不是口号，更像一种持久手艺。', profile: 'healer', pool: 'positiveHistory', franchise: '中国历史', note: '你会把照顾别人当作认真事。' },
  { id: 'HP45', name: '玄奘', emoji: '📿', role: '求索型', punch: '为了搞清楚真相，你愿意走很远。', profile: 'explorer', pool: 'positiveHistory', franchise: '中国历史', note: '你有长期奔赴一个答案的耐性。' },
  { id: 'HP46', name: '岳飞', emoji: '🏹', role: '坚守型', punch: '你认定的事，很少轻易后退。', profile: 'commander', pool: 'positiveHistory', franchise: '中国历史', note: '你身上有很强的硬骨头气质。' },
  { id: 'HP47', name: '陶渊明', emoji: '🍶', role: '自守型', punch: '你知道什么值得争，也知道什么可以不争。', profile: 'scholar', pool: 'positiveHistory', franchise: '中国历史', note: '你不是没有野心，而是有自己的取舍标准。' },
  { id: 'HP48', name: '张骞', emoji: '🧳', role: '开路型', punch: '别人觉得太远时，你会先想路怎么走通。', profile: 'explorer', pool: 'positiveHistory', franchise: '中国历史', note: '你对打开新路径这件事有天分。' },
  { id: 'HP49', name: '沈括', emoji: '🔭', role: '博物型', punch: '你容易对世界保持持续、细密的好奇。', profile: 'scholar', pool: 'positiveHistory', franchise: '中国历史', note: '你会把灵感和证据一起留下。' },
  { id: 'HP50', name: '毕昇', emoji: '🧩', role: '发明型', punch: '你对把方法迭代得更高效很有兴趣。', profile: 'reformer', pool: 'positiveHistory', franchise: '中国历史', note: '你很像那种总想再优化一步的人。' }
]

const curiousSeeds = [
  { id: 'HC01', name: '嫪毐', emoji: '🦂', role: '野路子型', punch: '他的人生像一次荒腔走板但居然打进内场的副本。', profile: 'wildcard', pool: 'curiousHistory', franchise: '历史趣闻', note: '你身上有一点「局外人突然闯进主桌」的戏剧感。' },
  { id: 'HC02', name: '和珅', emoji: '💰', role: '资源流型', punch: '最会看风向，也最会把风向变成人情。', profile: 'powerbroker', pool: 'curiousHistory', franchise: '历史趣闻', note: '你对资源和关系的流动很敏感。' },
  { id: 'HC03', name: '魏忠贤', emoji: '🕸️', role: '织网型', punch: '他不是站在台前的人，却能把线牵得到处都是。', profile: 'powerbroker', pool: 'curiousHistory', franchise: '历史趣闻', note: '你看起来未必高调，但很会抓实际影响力。' },
  { id: 'HC04', name: '赵高', emoji: '🗝️', role: '借位型', punch: '比起正面赢，他更擅长把位置卡住。', profile: 'powerbroker', pool: 'curiousHistory', franchise: '历史趣闻', note: '你在复杂关系里往往先看权力结构。' },
  { id: 'HC05', name: '董卓', emoji: '🔥', role: '强压型', punch: '先用体量压住场面，再看剩下的人怎么表态。', profile: 'chaosmaker', pool: 'curiousHistory', franchise: '历史趣闻', note: '你在极端状态下会带出很强的压迫感。' },
  { id: 'HC06', name: '吕不韦', emoji: '📦', role: '投资型', punch: '看似下注，实际在做长期配置。', profile: 'powerbroker', pool: 'curiousHistory', franchise: '历史趣闻', note: '你对什么值得下注有很强嗅觉。' },
  { id: 'HC07', name: '吕布', emoji: '🐉', role: '高波动型', punch: '上限极高，下限也高得吓人。', profile: 'wildcard', pool: 'curiousHistory', franchise: '历史趣闻', note: '你不是没实力，只是稳定性常常拖后腿。' },
  { id: 'HC08', name: '安禄山', emoji: '🥁', role: '闹场型', punch: '前期像吉祥物，后期像灾难包。', profile: 'chaosmaker', pool: 'curiousHistory', franchise: '历史趣闻', note: '你在舒服环境里容易膨胀出意外后果。' },
  { id: 'HC09', name: '杨国忠', emoji: '🎭', role: '排面型', punch: '他永远在场，而且希望你知道他在场。', profile: 'showman', pool: 'curiousHistory', franchise: '历史趣闻', note: '你对存在感和体面有天然需求。' },
  { id: 'HC10', name: '鳌拜', emoji: '🦬', role: '硬顶型', punch: '先把人镇住，再谈是否服气。', profile: 'powerbroker', pool: 'curiousHistory', franchise: '历史趣闻', note: '你最强的不是柔软，是硬度。' },
  { id: 'HC11', name: '年羹尧', emoji: '🦅', role: '锋芒型', punch: '太会赢的人，常常也太容易忘记收。', profile: 'showman', pool: 'curiousHistory', franchise: '历史趣闻', note: '你很容易在得势时把气场开太满。' },
  { id: 'HC12', name: '刘瑾', emoji: '🧷', role: '贴身型', punch: '离核心最近的人，往往最知道怎么拧开阀门。', profile: 'powerbroker', pool: 'curiousHistory', franchise: '历史趣闻', note: '你会优先观察谁握着真正的开关。' },
  { id: 'HC13', name: '严嵩', emoji: '🪵', role: '续命型', punch: '他最强的能力不是冲锋，而是活得比所有人都久。', profile: 'survivor', pool: 'curiousHistory', franchise: '历史趣闻', note: '你很懂什么时候该硬顶，什么时候该缓一手。' },
  { id: 'HC14', name: '贾似道', emoji: '🫥', role: '拖字诀型', punch: '很多事不是不会做，而是总想再往后挪一点。', profile: 'survivor', pool: 'curiousHistory', franchise: '历史趣闻', note: '你对正面冲突有本能回避。' },
  { id: 'HC15', name: '徐福', emoji: '⛵', role: '画饼型', punch: '只要故事够大，航线也能变成答案。', profile: 'eccentric', pool: 'curiousHistory', franchise: '历史趣闻', note: '你有把想象力包装成行动力的本事。' },
  { id: 'HC16', name: '东方朔', emoji: '🃏', role: '机锋型', punch: '像在开玩笑，但很多刀口都藏在笑里。', profile: 'trickster', pool: 'curiousHistory', franchise: '历史趣闻', note: '你很会用幽默完成真正的表达。' },
  { id: 'HC17', name: '嵇康', emoji: '🎻', role: '孤高型', punch: '我可以输给世界，但不能输给自己。', profile: 'eccentric', pool: 'curiousHistory', franchise: '历史趣闻', note: '你对自我风格的坚持有点绝。' },
  { id: 'HC18', name: '刘伶', emoji: '🍺', role: '放浪型', punch: '他把逃离规范活成了一门公开艺术。', profile: 'eccentric', pool: 'curiousHistory', franchise: '历史趣闻', note: '你讨厌被规训时，会用自己的方式拆场。' },
  { id: 'HC19', name: '李白', emoji: '🌌', role: '天纵型', punch: '灵感一来，规矩都得往边上站。', profile: 'romantic', pool: 'curiousHistory', franchise: '历史趣闻', note: '你有明显的高光时刻人格。' },
  { id: 'HC20', name: '唐伯虎', emoji: '🖌️', role: '风流型', punch: '表面轻松，实则很会把锋芒做成风雅。', profile: 'romantic', pool: 'curiousHistory', franchise: '历史趣闻', note: '你会把才华和姿态一起经营。' },
  { id: 'HC21', name: '徐渭', emoji: '🫧', role: '疯才型', punch: '灵感和痛感同时在线，作品就特别带电。', profile: 'eccentric', pool: 'curiousHistory', franchise: '历史趣闻', note: '你的创造力常常和情绪浓度绑在一起。' },
  { id: 'HC22', name: '纪晓岚', emoji: '🪞', role: '周旋型', punch: '嘴上圆，心里门清。', profile: 'trickster', pool: 'curiousHistory', franchise: '历史趣闻', note: '你不一定正面硬刚，但会把话说得很有方向。' },
  { id: 'HC23', name: '张宗昌', emoji: '💥', role: '离谱型', punch: '离谱到一定程度，反而成了独家风格。', profile: 'chaosmaker', pool: 'curiousHistory', franchise: '历史趣闻', note: '你极端的时候很容易把整个场子带偏。' },
  { id: 'HC24', name: '王莽', emoji: '🧪', role: '实验型', punch: '理想很新，现实很硬，最后常常两边都炸。', profile: 'obsessive', pool: 'curiousHistory', franchise: '历史趣闻', note: '你有时会把「应该如此」推得过头。' },
  { id: 'HC25', name: '武则天', emoji: '👑', role: '控盘型', punch: '她不是借势的人，她是势本身。', profile: 'powerbroker', pool: 'curiousHistory', franchise: '历史趣闻', note: '你在强竞争场景里往往会更兴奋。' },
  { id: 'HC26', name: '赵飞燕', emoji: '🪭', role: '轻盈型', punch: '看着轻，其实很会借势借风。', profile: 'showman', pool: 'curiousHistory', franchise: '历史趣闻', note: '你知道风格本身就是一种武器。' },
  { id: 'HC27', name: '杨玉环', emoji: '🌸', role: '共振型', punch: '她不是单纯被看见，而是会带动整个场域的情绪。', profile: 'romantic', pool: 'curiousHistory', franchise: '历史趣闻', note: '你对氛围和情绪很有影响力。' },
  { id: 'HC28', name: '褒姒', emoji: '🕯️', role: '冷感型', punch: '别人越想逗你笑，你越像一团解不开的雾。', profile: 'decadent', pool: 'curiousHistory', franchise: '历史趣闻', note: '你有一种拒绝随大流表态的冷感。' },
  { id: 'HC29', name: '妲己', emoji: '🦊', role: '魅惑型', punch: '你知道自己会让人分心，也不一定会阻止这件事。', profile: 'decadent', pool: 'curiousHistory', franchise: '历史趣闻', note: '你的影响力有时走的是情绪路线。' },
  { id: 'HC30', name: '西施', emoji: '💧', role: '柔刃型', punch: '最柔软的东西，也能成为最有效的杠杆。', profile: 'romantic', pool: 'curiousHistory', franchise: '历史趣闻', note: '你不一定靠硬碰硬赢。' },
  { id: 'HC31', name: '李师师', emoji: '🎶', role: '氛围型', punch: '她靠的是分寸和风味，不只是表面热闹。', profile: 'showman', pool: 'curiousHistory', franchise: '历史趣闻', note: '你很懂场面的温度该怎么调。' },
  { id: 'HC32', name: '陈圆圆', emoji: '🌹', role: '引爆型', punch: '很多故事不是她写的，却总会绕到她身上。', profile: 'romantic', pool: 'curiousHistory', franchise: '历史趣闻', note: '你有那种会引发连锁反应的存在感。' },
  { id: 'HC33', name: '慈禧', emoji: '🧿', role: '执柄型', punch: '掌控感一旦上手，就很难再放下。', profile: 'powerbroker', pool: 'curiousHistory', franchise: '历史趣闻', note: '你对权力边界非常敏锐。' },
  { id: 'HC34', name: '李莲英', emoji: '🪢', role: '内场型', punch: '真正厉害的从来不是站得高，而是站得够近。', profile: 'survivor', pool: 'curiousHistory', franchise: '历史趣闻', note: '你很懂如何在复杂结构里保全自己。' },
  { id: 'HC35', name: '济公', emoji: '🍶', role: '破戒型', punch: '看着不靠谱，实际有自己的善恶算法。', profile: 'trickster', pool: 'curiousHistory', franchise: '历史趣闻', note: '你对「规矩」的理解经常比表面更灵活。' },
  { id: 'HC36', name: '袁天罡', emoji: '🔮', role: '观势型', punch: '别人看现在，你总想看之后会怎么演。', profile: 'eccentric', pool: 'curiousHistory', franchise: '历史趣闻', note: '你很容易进入趋势判断模式。' },
  { id: 'HC37', name: '李淳风', emoji: '🌠', role: '推演型', punch: '推演到深处，世界像一套待解的结构。', profile: 'eccentric', pool: 'curiousHistory', franchise: '历史趣闻', note: '你会把抽象模型当真事来想。' },
  { id: 'HC38', name: '左慈', emoji: '🌀', role: '脱身型', punch: '真正高明的招数，是让别人抓不住你。', profile: 'trickster', pool: 'curiousHistory', franchise: '历史趣闻', note: '你对保留余地这件事有天赋。' },
  { id: 'HC39', name: '张角', emoji: '⚡', role: '煽动型', punch: '一旦情绪和叙事对上，你能把很多人同时点燃。', profile: 'chaosmaker', pool: 'curiousHistory', franchise: '历史趣闻', note: '你有把集体情绪迅速推高的潜质。' },
  { id: 'HC40', name: '黄巢', emoji: '🗡️', role: '失控型', punch: '一开始是破局，后来常常变成更大的浪。', profile: 'chaosmaker', pool: 'curiousHistory', franchise: '历史趣闻', note: '你上头时很难只改一点点。' },
  { id: 'HC41', name: '石敬瑭', emoji: '🫥', role: '借势型', punch: '先活下来，剩下的以后再说。', profile: 'survivor', pool: 'curiousHistory', franchise: '历史趣闻', note: '你在压力面前会优先考虑保命路线。' },
  { id: 'HC42', name: '多尔衮', emoji: '🗡', role: '权衡型', punch: '他不是最显眼的那个，但常常是最有实际决定权的那个。', profile: 'powerbroker', pool: 'curiousHistory', franchise: '历史趣闻', note: '你对位置和时机的判断很现实。' },
  { id: 'HC43', name: '高俅', emoji: '🏑', role: '上位型', punch: '会玩、会看、会借势，未必会做事。', profile: 'trickster', pool: 'curiousHistory', franchise: '历史趣闻', note: '你在社交场里很知道怎么打配合。' },
  { id: 'HC44', name: '韩熙载', emoji: '🎼', role: '夜宴型', punch: '热闹不是表层，而是一种带着疲倦的自我保护。', profile: 'decadent', pool: 'curiousHistory', franchise: '历史趣闻', note: '你有时会用氛围掩住真实耗损。' },
  { id: 'HC45', name: '张易之', emoji: '🪞', role: '宠势型', punch: '知道自己被看见，也知道如何延长被看见。', profile: 'showman', pool: 'curiousHistory', franchise: '历史趣闻', note: '你很懂曝光本身也是一种资源。' },
  { id: 'HC46', name: '来俊臣', emoji: '🧨', role: '偏执型', punch: '一旦把逻辑用歪，效率会变得非常可怕。', profile: 'obsessive', pool: 'curiousHistory', franchise: '历史趣闻', note: '你极端时会把控制欲拉很满。' },
  { id: 'HC47', name: '冯小怜', emoji: '🌺', role: '名场面型', punch: '很多人记住的不是全貌，而是那一眼。', profile: 'showman', pool: 'curiousHistory', franchise: '历史趣闻', note: '你有制造记忆点的能力。' },
  { id: 'HC48', name: '侯景', emoji: '🪓', role: '反噬型', punch: '早期借势很顺，后期常常变成吞噬一切的黑洞。', profile: 'chaosmaker', pool: 'curiousHistory', franchise: '历史趣闻', note: '你一旦失控，后果通常不会小。' },
  { id: 'HC49', name: '寇白门', emoji: '🎴', role: '风骨型', punch: '表面是风月，骨子里却未必愿意随便低头。', profile: 'romantic', pool: 'curiousHistory', franchise: '历史趣闻', note: '你有温柔外表下的硬边。' },
  { id: 'HC50', name: '胡惟庸', emoji: '📎', role: '盘算型', punch: '很多盘算都不是临时起意，而是日积月累。', profile: 'obsessive', pool: 'curiousHistory', franchise: '历史趣闻', note: '你对位置和控制感很难完全无感。' }
]

const gameSeeds = [
  { id: 'GM01', name: '鲁班七号', emoji: '🤖', role: '高地保安', punch: '不是不想输出，是觉得塔下比较有未来。', profile: 'latecarry', pool: 'game', franchise: '王者荣耀', note: '你在游戏宇宙里最大的安全感，通常是防御塔给的。' },
  { id: 'GM02', name: '嫦娥', emoji: '🌕', role: '高地保安', punch: '能在安全距离解决的问题，就没必要拿命试。', profile: 'latecarry', pool: 'game', franchise: '王者荣耀', note: '你习惯先保住自己的节奏，再决定要不要往前走。' },
  { id: 'GM03', name: '兰陵王', emoji: '🎭', role: '野区失踪人口', punch: '平时像掉线，出现时像来催债。', profile: 'roamer', pool: 'game', franchise: '王者荣耀', note: '你和正面战场常年保持一种若即若离的关系。' },
  { id: 'GM04', name: '司马懿', emoji: '🔮', role: '野区失踪人口', punch: '不是不参团，只是习惯在别人松劲时突然到场。', profile: 'roamer', pool: 'game', franchise: '王者荣耀', note: '你很会把“消失”这件事变成自己的战术语言。' },
  { id: 'GM05', name: '元歌', emoji: '🤡', role: '操作表演艺术家', punch: '忙是真的忙，至于在忙什么，连你自己都未必清楚。', profile: 'trickster', pool: 'game', franchise: '王者荣耀', note: '你打游戏时经常像在完成一场个人行为艺术。' },
  { id: 'GM06', name: '韩信', emoji: '⚡', role: '操作表演艺术家', punch: '看起来永远在做大事，实际可能只是在位移。', profile: 'assassin', pool: 'game', franchise: '王者荣耀', note: '你对“过程够不够帅”这件事有过高重视。' },
  { id: 'GM07', name: '李白', emoji: '🍶', role: '开局上头王', punch: '前十分钟你是主角，后面开始看命。', profile: 'playmaker', pool: 'game', franchise: '王者荣耀', note: '你总想先把气势打满，再考虑后果是否能接住。' },
  { id: 'GM08', name: '孙悟空', emoji: '🐒', role: '开局上头王', punch: '你不是缺谨慎，你只是觉得谨慎影响手感。', profile: 'initiator', pool: 'game', franchise: '王者荣耀', note: '你很难对“再等等”这三个字产生天然亲近。' },
  { id: 'GM09', name: '蔡文姬', emoji: '🎵', role: '人类售后', punch: '局不一定能赢，但队友先别炸。', profile: 'support', pool: 'game', franchise: '王者荣耀', note: '你打游戏时很容易活成人类情绪缓冲垫。' },
  { id: 'GM10', name: '大乔', emoji: '🎐', role: '人类售后', punch: '别人塌房时，你在忙着给全队找撤退路线。', profile: 'playmaker', pool: 'game', franchise: '王者荣耀', note: '你习惯先把烂摊子修上，再谈谁对谁错。' },
  { id: 'GM11', name: '庄周', emoji: '🦋', role: '摆烂哲学家', punch: '不是完全不想赢，只是想先舒服地活着。', profile: 'trickster', pool: 'game', franchise: '王者荣耀', note: '你把“算了”活出了一种很有主见的味道。' },
  { id: 'GM12', name: '刘禅', emoji: '🛋️', role: '摆烂哲学家', punch: '偶尔摆，偶尔立功，主打一个别问稳定性。', profile: 'allrounder', pool: 'game', franchise: '王者荣耀', note: '你和世界的相处方式，更像低功耗长期运行。' },
  { id: 'GM13', name: '妲己', emoji: '🦊', role: '顺风发言人', punch: '一旦局势站你这边，整个麦都是你的。', profile: 'playmaker', pool: 'game', franchise: '王者荣耀', note: '你顺风时的人格浓度通常会显著上涨。' },
  { id: 'GM14', name: '钟馗', emoji: '👹', role: '顺风发言人', punch: '手感一来，发言权也跟着一起回来了。', profile: 'initiator', pool: 'game', franchise: '王者荣耀', note: '你很容易在一波打爽之后突然觉得自己又行了。' },
  { id: 'GM15', name: '鬼谷子', emoji: '🌐', role: '赶路者', punch: '理论上一直在参团，实际经常刚好差半拍。', profile: 'roamer', pool: 'game', franchise: '王者荣耀', note: '你的人生很像持续中的转场。' },
  { id: 'GM16', name: '宙斯', emoji: '⚡', role: '高地保安', punch: '站得远、骂得准、活得久。', profile: 'controller', pool: 'game', franchise: 'DOTA 2', note: '你更愿意在安全范围内把影响力拉满。' },
  { id: 'GM17', name: '影魔', emoji: '👁️', role: '高地保安', punch: '塔下气场两米八，出门后全靠心态。', profile: 'latecarry', pool: 'game', franchise: 'DOTA 2', note: '你很擅长把输出和求生欲同时维持在线。' },
  { id: 'GM18', name: '先知', emoji: '🌳', role: '野区失踪人口', punch: '地图再大，你也总能挑一个最不像正面的入口出现。', profile: 'roamer', pool: 'game', franchise: 'DOTA 2', note: '你很适合把“我不在现场”演成战术安排。' },
  { id: 'GM19', name: '幽鬼', emoji: '🌒', role: '野区失踪人口', punch: '平时像影子，关键时像突然想起自己还在这局里。', profile: 'latecarry', pool: 'game', franchise: 'DOTA 2', note: '你总在别人快忘了你时重新建立存在感。' },
  { id: 'GM20', name: '祈求者', emoji: '🧠', role: '操作表演艺术家', punch: '复杂不是缺点，是你的默认打开方式。', profile: 'trickster', pool: 'game', franchise: 'DOTA 2', note: '你脑内线程多到有时会把自己也绕进去。' },
  { id: 'GM21', name: '帕克', emoji: '🐉', role: '操作表演艺术家', punch: '灵活、漂亮、很难抓，但也不一定很好解释。', profile: 'playmaker', pool: 'game', franchise: 'DOTA 2', note: '你总想把“会玩”这件事打出个人审美。' },
  { id: 'GM22', name: '风暴之灵', emoji: '🌩️', role: '开局上头王', punch: '一旦手感热起来，你会默认这局已经姓你。', profile: 'playmaker', pool: 'game', franchise: 'DOTA 2', note: '你特别容易在好状态里提前庆祝。' },
  { id: 'GM23', name: '幻影刺客', emoji: '🗡️', role: '开局上头王', punch: '不是每次都对，但每次都像准备赌把大的。', profile: 'assassin', pool: 'game', franchise: 'DOTA 2', note: '你总觉得高收益值得一试，哪怕代价也挺直观。' },
  { id: 'GM24', name: '水晶室女', emoji: '❄️', role: '人类售后', punch: '局里最像在认真维持秩序的人。', profile: 'support', pool: 'game', franchise: 'DOTA 2', note: '别人开摆时，你经常还在努力让局面像个局。' },
  { id: 'GM25', name: '术士', emoji: '📜', role: '人类售后', punch: '存在感不一定最早来，但收尾时很难没你。', profile: 'shotcaller', pool: 'game', franchise: 'DOTA 2', note: '你总能在快炸的时候给全队补一口玄学稳定。' },
  { id: 'GM26', name: '潮汐猎人', emoji: '🌊', role: '摆烂哲学家', punch: '大部分时间像在养老，关键时候再证明自己还活着。', profile: 'controller', pool: 'game', franchise: 'DOTA 2', note: '你很会把低功耗运行攒成一波存在感。' },
  { id: 'GM27', name: '敌法师', emoji: '🌀', role: '摆烂哲学家', punch: '不是躲事，是先把自己的发育权争回来。', profile: 'latecarry', pool: 'game', franchise: 'DOTA 2', note: '你对“别打扰我先活明白”这件事非常执着。' },
  { id: 'GM28', name: '痛苦女王', emoji: '🦇', role: '顺风发言人', punch: '顺风时你本人和你的声音都会一起变大。', profile: 'playmaker', pool: 'game', franchise: 'DOTA 2', note: '你一旦打舒服了，就很难继续低调。' },
  { id: 'GM29', name: '屠夫', emoji: '🪝', role: '顺风发言人', punch: '钩中一次之后，你会自动进入“我就是这局中心”的状态。', profile: 'initiator', pool: 'game', franchise: 'DOTA 2', note: '你对“来感觉了”这件事的体感异常强烈。' },
  { id: 'GM30', name: '撼地者', emoji: '🌋', role: '赶路者', punch: '一直在找角度，也一直在赶路，偶尔顺便一锤封神。', profile: 'initiator', pool: 'game', franchise: 'DOTA 2', note: '你和真正的出手点之间，常常隔着一段漫长助跑。' }
]

const positiveHistoryFigures = materializePool(positiveSeeds, positiveProfiles)
const curiousHistoryFigures = materializePool(curiousSeeds, curiousProfiles)
const gameFigures = materializePool(gameSeeds, gameProfiles)

export const RESULT_POOLS = {
  positiveHistory: {
    key: 'positiveHistory',
    title: '历史正面人物',
    subtitle: '偏稳、偏正、偏可托付的那一面',
    theme: 'positiveHistory',
    figures: positiveHistoryFigures
  },
  curiousHistory: {
    key: 'curiousHistory',
    title: '历史有梗人物',
    subtitle: '更戏剧、更偏门、也更有故事感',
    theme: 'curiousHistory',
    figures: curiousHistoryFigures
  },
  game: {
    key: 'game',
    title: '游戏人物',
    subtitle: '王者荣耀 15 + DOTA 15 的抽象玩家生物池',
    theme: 'game',
    figures: gameFigures
  }
}

export const ALL_FIGURES = Object.values(RESULT_POOLS).flatMap(pool => pool.figures)

export const THEMES = {
  base: { main: '#2E4057', light: '#EEF2F7', accent: '#1D2A39' },
  positiveHistory: { main: '#2F6B5F', light: '#E8F4F0', accent: '#1E4C44' },
  curiousHistory: { main: '#8A4F2A', light: '#F8EDE4', accent: '#5C3014' },
  game: { main: '#4B4FD8', light: '#ECECFE', accent: '#2C2FA3' }
}
