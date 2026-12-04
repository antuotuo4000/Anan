/* ==========================================================================
   Anan Research (王安安数据中心) — Value Investing Content & Reports Registry
   Integrates real interactive HTML deep-dive reports alongside original
   value investing methodology essays, coverage table, principles & reading list.
   ========================================================================== */

window.ANAN_DATA = {
  categories: [
    { id: 'all', label: '全部研究' },
    { id: 'company', label: '公司与产品' },
    { id: 'executive', label: '高管与领袖' },
    { id: 'culture', label: '企业文化' },
    { id: 'framework', label: '投资框架' },
    { id: 'saved', label: '我的收藏' }
  ],

  articles: [
    {
      id: 'google-20-executives',
      featured: true,
      category: 'executive',
      categoryLabel: '高管与领袖',
      badgeTone: 'blue',
      ticker: 'NASDAQ: GOOGL',
      company: 'Alphabet & Google',
      title: 'Alphabet & Google 20 大核心高管全景深度研报：AI 全栈统帅与不设 COO 的组织密码',
      subtitle: '深度解构 Pichai、Ashkenazi、Porat、Kurian、Hassabis 等 20 位权力中枢人物，透视单季 $513.6 亿 CapEx 背后的资本配置经济学。',
      excerpt: '在不设 COO 的极简高层架构下，桑达尔·皮查伊如何直管 20.4 万员工与年化超 $5,100 亿营收帝国？本研报以全景档案方式逐一拆解 Alphabet 20 位核心高管的权力版图、激励契约、AI 全栈自研度与股东治理核查清单。',
      date: '2026-11-24',
      readTime: '深度研报 · 20 人物档案',
      type: 'report',
      reportUrl: './reports/Google_20_Senior_Executives.single.html',
      cover: './assets/cover-architecture.jpg',
      tags: ['GOOGL', '高管全景', '资本配置', '全栈 AI', '公司治理'],
      kpis: [
        { label: 'Q3 合并营收', value: '$127.58B (+25%)' },
        { label: '营业利润率', value: '31.8% ($40.58B)' },
        { label: '研究覆盖深度', value: '20 位核心高管' }
      ],
      chapters: [
        '一、权力版图与组织架构：皮查伊如何在不设 COO 的前提下直管 20.4 万员工帝国？',
        '二、四大领导力支柱：硅谷范式转移中的权力中枢稳定性',
        '三、全球超大规模科技巨头统帅横向对比：AI 全栈自研度、云增速与治理效率',
        '四、资本配置经济学与任期价值沙盘：当单季 $513.6 亿 CapEx 首次反超经营现金流',
        '五、二十二年权力进阶史与四大定鼎战役：从钦奈学子到万亿帝国统帅',
        '六、CEO 战略执行与股东治理量化核查清单'
      ]
    },
    {
      id: 'on-11-blockbuster-products',
      featured: false,
      category: 'company',
      categoryLabel: '公司与产品',
      badgeTone: 'green',
      ticker: 'NYSE: ONON',
      company: 'On Holding 昂跑',
      title: '昂跑 On Holding (ONON) 11 大核心爆款产品深度研报：高全价率常青款如何托举 66.9% 集团毛利率',
      subtitle: '从 Cloud 6 常青宇宙到 LightSpray、Cloudmonster、THE ROGER，拆解瑞士运动品牌的单品商业经济学。',
      excerpt: '消费品长期复利的底座，在于能否将一款爆品演化为跨越十年的常青矩阵。本研报系统拆解昂跑 11 款主力爆品的工程架构、$160–$180 提价锚点、全价销售纪律，以及 6 项量化护城河核查指标。',
      date: '2026-11-16',
      readTime: '深度研报 · 11 款单品拆解',
      type: 'report',
      reportUrl: './reports/On_11_Blockbuster_Products.html',
      cover: './assets/cover-prism.jpg',
      tags: ['ONON', '产品矩阵', '毛利率', '品牌定价权', '消费护城河'],
      kpis: [
        { label: '集团毛利率', value: '66.9%' },
        { label: '主力零售价带', value: '$160 – $180' },
        { label: '覆盖单品数量', value: '11 大爆款矩阵' }
      ],
      chapters: [
        '一、四层通勤力学架构拆解：从偏窄时尚鞋到全人群人体工学底座',
        '二、长青十年不衰的四大护城河支柱与五维产品力雷达',
        '三、Cloud 6 家族内部矩阵与全球高端通勤鞋实测横评',
        '四、单品商业经济学：高全价率常青款如何托举 66.9% 集团毛利率',
        '五、2014–2026 十二年常青树演进与四大产品战役',
        '六、Cloud 6 常青基本盘产品护城河 6 项量化核查清单'
      ]
    },
    {
      id: 'altria-corporate-culture',
      featured: false,
      category: 'culture',
      categoryLabel: '企业文化',
      badgeTone: 'orange',
      ticker: 'NYSE: MO',
      company: 'Altria Group 奥驰亚',
      title: '奥驰亚集团 Altria (MO) 企业文化与组织架构深度研报：5,900 人如何驾驭 57 年股息复利机器',
      subtitle: '透视 Moving Beyond Smoking 双轨转型、专业运营子公司矩阵与人均 $341 万创收的极简高人效密码。',
      excerpt: '为什么一家处于强监管与品类转型期的百年公司，能保持 62.4% 调整后 OCI 利润率并实现连续 57 年 61 次股息增长？本研报从控股+共享中台、四大文化支柱与资本纪律出发，复盘防御型现金牛的组织操作系统。',
      date: '2026-11-04',
      readTime: '深度研报 · 组织与文化',
      type: 'report',
      reportUrl: './reports/Altria_Corporate_Culture_Analysis.html',
      cover: './assets/cover-notebook.jpg',
      tags: ['MO', '企业文化', '高股息复利', '资本纪律', '现金牛'],
      kpis: [
        { label: 'FY25 人均创收', value: '$3.41M / 人' },
        { label: '调整后 OCI 率', value: '62.4%' },
        { label: '股息连续增长', value: '57 年 · 61 次' }
      ],
      chapters: [
        '一、运营子公司矩阵与共享中台：如何用 5,900 人驾驭双轨转型',
        '二、四大企业文化支柱：塑造未来、坚守正道、彼此关怀、并肩迎战',
        '三、全球顶级烟草与防御巨头文化对比：四种转型路径与利润率统治力',
        '四、资本纪律与股息复利推演：$341 万超高人效与 57 年加息奇迹',
        '五、三代文化演进与管理复盘：从多元化帝国到极简高息无烟先锋',
        '六、“奥驰亚文化法则”现金牛与转型企业交互式核查清单'
      ]
    },
    {
      id: 'steve-jobs-monograph',
      featured: false,
      category: 'executive',
      categoryLabel: '高管与领袖',
      badgeTone: 'blue',
      ticker: 'NASDAQ: AAPL',
      company: 'Steve Jobs · Apple / Pixar',
      title: '史蒂夫·乔布斯 (1955–2011) 深度商业与产品战略研报：“Whole Widget”全栈闭环与 2.2% 极简研发杠杆',
      subtitle: '基于 1997–2011 年 SEC 10-K 历史数据，复盘从 ~$30 亿濒危市值到 ~$3,500 亿数字帝国的 15 年商业逆转。',
      excerpt: '脱离神话滤镜，回归 10-K 财务报表与组织管理事实：乔布斯二次执掌苹果后，如何用 2×2 产品四宫格做减法，以仅占营收 2.2% 的研发费率撬动全球最高零售坪效与 $816 亿零负债现金池。',
      date: '2026-10-21',
      readTime: '深度研报 · 领袖专论',
      type: 'report',
      reportUrl: './reports/steve_jobs_1955_2011_15.html',
      cover: './assets/cover-architecture.jpg',
      tags: ['AAPL', '乔布斯', '产品战略', '全栈闭环', '逆转复盘'],
      kpis: [
        { label: '二次执掌市值跃升', value: '$3B → $350B' },
        { label: 'FY11 营收 / 净利', value: '$108.2B / $25.9B' },
        { label: 'Pixar 并购 / 专利', value: '$7.4B · 450+' }
      ],
      chapters: [
        '一、商业版图与产品架构：从 2×2 救亡四宫格到千亿美元多终端帝国',
        '二、产品哲学与四重核心护城河：“Whole Widget”全栈闭环与 2.2% 研发杠杆',
        '三、传奇科技领袖横向对比：五种商业范式与零售坪效统治力',
        '四、商业回报与价值复利推演：$816 亿零负债现金池与跨周期股东回报',
        '五、三幕人生演进与管理复盘：从孤傲少年天才到成熟商业帝国统帅',
        '六、“乔布斯法则”企业与产品评估交互式核查清单'
      ]
    },
    {
      id: 'framework-people-culture-moat',
      featured: false,
      category: 'framework',
      categoryLabel: '投资框架',
      badgeTone: 'teal',
      ticker: 'METHODOLOGY',
      company: '研究框架笔记',
      title: '为什么把「高管图谱」与「企业文化」放在基本面研究的第一顺位？',
      subtitle: '财务报表是后视镜，产品矩阵是当下引擎，而高管团队与组织文化决定了企业十年后的资本配置方向。',
      excerpt: '绝大多数二级市场研究停留在损益表预测和短期指引，却忽略了真正决定长期复利斜率的底层变量：谁在掌舵、激励机制如何设计、组织文化能否抵御规模膨胀后的熵增。',
      date: '2026-10-08',
      readTime: '10 分钟阅读',
      type: 'essay',
      cover: '',
      tags: ['研究框架', '高管评估', '企业文化', '长期主义'],
      toc: [
        { id: 'sec-mirror', title: '财报是结果，人与组织才是原因' },
        { id: 'sec-four-dim', title: '王安安数据中心的四维穿透框架' },
        { id: 'sec-exec-signals', title: '高管分析的三个硬核观察锚点' },
        { id: 'sec-culture-entropy', title: '如何量化识别“好文化”与“官僚化”' }
      ],
      content: `
        <h2 id="sec-mirror">一、财报是结果，人与组织才是原因</h2>
        <p>在早期做价值投资时，我曾过度迷信静态财务比率：低市盈率、高毛利率、高账面现金。但在复盘过去十年的商业史后会发现，<strong>绝大多数“价值陷阱”在陷入衰退的前三年，财务报表看起来依然光鲜</strong>。</p>
        <p>原因并不复杂：财务报表记录的是过去已经发生的经营成果，而企业未来的自由现金流，取决于两个持续演化的动态系统——<strong>产品竞争力的代际迭代</strong>，以及<strong>核心管理层的资本配置能力</strong>。</p>
        <blockquote>“当你买入一家准备持有十年的公司，你本质上是在与它的核心高管团队和组织文化合伙。财务数字告诉你他们昨天做得怎么样，而人和文化告诉你他们明天会把赚到的现金花到哪里。”</blockquote>

        <h2 id="sec-four-dim">二、王安安数据中心的四维穿透框架</h2>
        <p>这也是为什么本博客的研究体系没有局限在传统财报点评，而是坚持用四个互相印证的维度去建立企业全景档案：</p>
        <div class="prose-table-wrap">
          <table class="prose-table">
            <thead>
              <tr>
                <th>研究维度</th>
                <th>核心回答的问题</th>
                <th>对应代表案例</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>01 · 公司与产品矩阵</strong></td>
                <td>用户为什么愿意以全价复购？单品经济学能否托举集团毛利？</td>
                <td>昂跑 ONON 11 大爆款矩阵</td>
              </tr>
              <tr>
                <td><strong>02 · 高管与领袖图谱</strong></td>
                <td>关键决策权如何分配？核心高管的过往战绩与长期激励是否对齐股东？</td>
                <td>Google 20 大高管 · 乔布斯专论</td>
              </tr>
              <tr>
                <td><strong>03 · 企业文化与组织</strong></td>
                <td>人均创收效率如何？面对技术范式转移或监管变化，组织能否自我纠偏？</td>
                <td>奥驰亚 MO 5,900 人极简架构</td>
              </tr>
              <tr>
                <td><strong>04 · 资本配置与估值</strong></td>
                <td>留存利润的再投资回报率（ROIIC）是否高于资本成本？当前价格有无安全边际？</td>
                <td>单季 CapEx 沙盘 · 股息复利推演</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 id="sec-exec-signals">三、高管分析的三个硬核观察锚点</h2>
        <p>研究高管绝不是看媒体专访里的漂亮口号，而是看三类可核验的硬证据：</p>
        <ul>
          <li><strong>薪酬代理声明（DEF 14A）中的真实考核指标</strong>：高管股权激励是锚定每股自由现金流 / ROIC，还是仅仅锚定短期营收规模？激励结构直接塑造行为。</li>
          <li><strong>危机或范式转移期的逆向决策</strong>：如 1997 年乔布斯砍掉 70% 产品线聚焦 2×2 矩阵，或 Alphabet 在 AI 算力周期中果断压注全栈自研 TPU 与模型团队重组。</li>
          <li><strong>接班梯队与组织厚度</strong>：一家真正伟大的公司不能只靠单点英雄，必须观察 CEO 之下第二、第三梯队（SVP / 业务一号位）的专业密度与留存率。</li>
        </ul>

        <h2 id="sec-culture-entropy">四、如何量化识别“好文化”与“官僚化”</h2>
        <p>企业文化听起来很虚，但落在财务与经营数据上其实极其锋利。在拆解奥驰亚与苹果等案例时，我习惯用三个交叉指标验证文化成色：</p>
        <div class="prose-callout">
          <div class="prose-callout-title">文化健康度三项交叉检验</div>
          <p style="margin-bottom:0;">1) <strong>人均创收与人均净利趋势</strong>：组织扩张是否带来显著的规模不经济？<br>2) <strong>费用率纪律（SG&amp;A / 研发杠杆）</strong>：在顺风期是否放任冗余部门滋生？<br>3) <strong>资本返还诚实度</strong>：当核心业务不再需要巨额资本开支时，管理层是盲目跨界并购满足虚荣心，还是诚实地通过分红与回购返还股东？</p>
        </div>
        <p>只有把财报的“冷数据”和高管文化的“活脉络”对齐，我们才能在市场情绪极端波动时，真正拿得住优质股权。</p>
      `
    },
    {
      id: 'framework-fcf-compounding',
      featured: false,
      category: 'framework',
      categoryLabel: '投资框架',
      badgeTone: 'teal',
      ticker: 'VALUATION',
      company: '估值经济学笔记',
      title: '自由现金流、资本配置与安全边际：拆解跨周期复利机器的底层数学',
      subtitle: '理解长期回报的三重来源：自由现金流收益率、留存利润再投资回报率，以及估值倍数的均值回归。',
      excerpt: '股票长期收益率终将向企业的投入资本回报率（ROIC）收敛。本文系统梳理自由现金流质量检验、资本开支周期辨析（维护性 vs 扩张性 CapEx）以及买入前的安全边际敏感性矩阵。',
      date: '2026-09-26',
      readTime: '12 分钟阅读',
      type: 'essay',
      cover: '',
      tags: ['自由现金流', 'ROIC', '安全边际', 'DCF 估值'],
      toc: [
        { id: 'sec-math', title: '长期复合回报的底层恒等式' },
        { id: 'sec-capex', title: '区分维护性 CapEx 与扩张性 CapEx' },
        { id: 'sec-matrix', title: '安全边际：拒绝单一精确预测' },
        { id: 'sec-discipline', title: '等待击球区的行为纪律' }
      ],
      content: `
        <h2 id="sec-math">一、长期复合回报的底层恒等式</h2>
        <p>查理·芒格曾给出过价值投资领域最凝练的数学直觉：<strong>长期来看，一只股票的回报率很难远高于这家企业自身的资本回报率</strong>。如果把持有 10 年以上的股东回报拆解，本质上只有两个驱动项：</p>
        <blockquote>长期年化内生回报 ≈ 自由现金流派息/回购收益率 + (留存收益比例 × 增量资本回报率 ROIIC)</blockquote>
        <p>这意味着两类截然不同、但同样迷人的价值投资标的都可以跑出卓越复利：一类是像 <strong>Altria (MO)</strong> 这样极低资本需求、高分红率的防御型现金牛；另一类是像 <strong>Alphabet (GOOGL)</strong> 或 <strong>On Holding (ONON)</strong> 这样能够把利润持续投入高 ROIIC 新曲线的成长型复利机器。</p>

        <h2 id="sec-capex">二、区分维护性 CapEx 与扩张性 CapEx</h2>
        <p>经典公式 <code>FCF = 经营现金流 - 资本开支 (CapEx)</code> 看似简单，但在分析处于 AI 基础设施建设周期或全球门店扩张期的公司时，如果不区分 CapEx 的性质，极易产生严重误判：</p>
        <ul>
          <li><strong>维护性资本开支（Maintenance CapEx）</strong>：为维持现有盈利能力与市场份额必须持续投入的成本，属于真实的“所有者盈余”扣减项。</li>
          <li><strong>扩张性资本开支（Growth CapEx）</strong>：为建立新护城河、拓展新产能或算力底座而进行的前置投资。关键在于跟踪这些新增投入在 2–4 年后能否转化为更高的增量营业利润。</li>
        </ul>

        <h2 id="sec-matrix">三、安全边际：拒绝单一精确预测</h2>
        <p>估值最容易犯的错误，是在 Excel 里把永续增长率精确到小数点后两位。我更倾向于用<strong>保守情景下的隐含回报矩阵</strong>来检验安全边际——宁要模糊的正确，不要精确的错误：</p>
        <div class="prose-table-wrap">
          <table class="prose-table">
            <thead>
              <tr>
                <th>情景假设</th>
                <th>未来 5 年 FCF 年化增速</th>
                <th>退出 FCF 倍数</th>
                <th>对应投资决策含义</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>悲观底线情景</strong></td>
                <td class="tabular-nums font-mono">4% – 6%</td>
                <td class="tabular-nums font-mono">14x – 15x</td>
                <td>仍能保本或获得 6%+ 年化回报（底线安全）</td>
              </tr>
              <tr>
                <td><strong>中性基准情景</strong></td>
                <td class="tabular-nums font-mono">10% – 12%</td>
                <td class="tabular-nums font-mono">18x – 20x</td>
                <td>对应 12% – 15% 复合回报（理想击球区）</td>
              </tr>
              <tr>
                <td><strong>乐观上行情景</strong></td>
                <td class="tabular-nums font-mono">15%+</td>
                <td class="tabular-nums font-mono">22x+</td>
                <td>作为免费看涨期权，绝不提前为其付费</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 id="sec-discipline">四、等待击球区的行为纪律</h2>
        <p>好的公司经常很贵，便宜的公司经常平庸。价值投资最难的从来不是计算贴现率，而是在完成公司、高管、文化三个维度的全部功课之后，依然能够保持极度耐心，把研究标的放进观察清单，平静地等待市场先生因为短期情绪错杀而给出足够厚的安全边际。</p>
      `
    }
  ],

  coverage: [
    {
      ticker: 'GOOGL',
      monogram: 'GO',
      name: 'Alphabet & Google',
      market: '美股',
      focus: '高管图谱 · 全栈 AI',
      metricLabel: '31.8% OPM',
      metricSub: 'Q3 营收 $127.58B',
      moat: '搜索生态 + TPU/AI 全栈 + 云底座',
      status: 'published',
      statusLabel: '已发布研报',
      statusDot: 'success',
      articleId: 'google-20-executives'
    },
    {
      ticker: 'ONON',
      monogram: 'ON',
      name: 'On Holding 昂跑',
      market: '美股',
      focus: '11 大爆款产品矩阵',
      metricLabel: '66.9% 毛利率',
      metricSub: '主力价带 $160–$180',
      moat: '瑞士设计心智 + 高全价率常青款',
      status: 'published',
      statusLabel: '已发布研报',
      statusDot: 'success',
      articleId: 'on-11-blockbuster-products'
    },
    {
      ticker: 'MO',
      monogram: 'MO',
      name: 'Altria Group 奥驰亚',
      market: '美股',
      focus: '企业文化 · 高息复利',
      metricLabel: '62.4% OCI',
      metricSub: '57 年 61 次加息',
      moat: '强品牌定价权 + 极简 5,900 人架构',
      status: 'published',
      statusLabel: '已发布研报',
      statusDot: 'success',
      articleId: 'altria-corporate-culture'
    },
    {
      ticker: 'AAPL',
      monogram: 'AP',
      name: 'Apple (乔布斯时代复盘)',
      market: '美股',
      focus: '领袖专论 · 产品战略',
      metricLabel: '2.2% 研发率',
      metricSub: '市值 $3B → $350B',
      moat: 'Whole Widget 软硬服全栈闭环',
      status: 'published',
      statusLabel: '已发布研报',
      statusDot: 'success',
      articleId: 'steve-jobs-monograph'
    },
    {
      ticker: 'COST',
      monogram: 'CO',
      name: 'Costco Wholesale',
      market: '美股',
      focus: '会员制飞轮 · 组织文化',
      metricLabel: '92.9% 续费率',
      metricSub: '极低加价率纪律',
      moat: '规模共享经济 + 极致 SKU 精选',
      status: 'tracking',
      statusLabel: '深度跟踪中',
      statusDot: 'info',
      articleId: null
    },
    {
      ticker: 'BRK.B',
      monogram: 'BK',
      name: 'Berkshire Hathaway',
      market: '美股',
      focus: '分权治理 · 资本配置',
      metricLabel: '浮存金引擎',
      metricSub: '后巴菲特时代接班',
      moat: '极端去中心化文化 + 永续资本池',
      status: 'tracking',
      statusLabel: '深度跟踪中',
      statusDot: 'info',
      articleId: null
    },
    {
      ticker: '0700.HK',
      monogram: 'TC',
      name: '腾讯控股 Tencent',
      market: '港股',
      focus: '社交通信底座 · 回购纪律',
      metricLabel: '高自由现金流',
      metricSub: '视频号与 AI 变现',
      moat: '超级社交网络效应 + 游戏长青运营',
      status: 'researching',
      statusLabel: '高管调研中',
      statusDot: 'away',
      articleId: null
    },
    {
      ticker: 'TSM',
      monogram: 'TS',
      name: '台积电 TSMC',
      market: '美股',
      focus: '先进制程 · 工程师文化',
      metricLabel: '53%+ 毛利率',
      metricSub: '纯代工信任护城河',
      moat: '良率学习曲线 + 绝不与客户竞争',
      status: 'researching',
      statusLabel: '文化拆解中',
      statusDot: 'away',
      articleId: null
    }
  ],

  principles: [
    {
      num: '01',
      title: '能力圈第一性：能否用三句话讲清它如何赚钱？',
      body: '如果一家公司的商业模式需要依赖宏大叙事或复杂金融工程才能解释，直接放进“太难”文件夹。真正伟大的生意——无论是昂跑的全价常青跑鞋，还是奥驰亚的高效现金流体系——底层经济学必然清晰透明。'
    },
    {
      num: '02',
      title: '穿透管理层：高管图谱与激励契约是否与小股东对齐？',
      body: '不仅看 CEO，更要系统拆解 CFO、业务一号位与核心技术掌门人的履历、权力边界与薪酬考核指标。优先选择把资本配置当成第一职责、在逆风期敢做减法的管理团队。'
    },
    {
      num: '03',
      title: '检验企业文化：组织能否在规模扩张后抵抗官僚熵增？',
      body: '通过人均创收、人均净利、研发杠杆与跨周期战略定力来量化“企业文化”。警惕在顺风期疯狂扩招、缺乏清晰损益表责任归属的臃肿组织。'
    },
    {
      num: '04',
      title: '自由现金流为王：利润表必须得到现金流量表的长期验证',
      body: '会计利润可以被调节，但长期累积的自由现金流很难造假。重点区分维护性 CapEx 与扩张性 CapEx，确保每一美元留存利润都能创造超过一美元的长期内在价值。'
    },
    {
      num: '05',
      title: '安全边际纪律：只为保守情景付费，把上行空间留作保护垫',
      body: '好公司不等于好价格。完成公司、产品、高管与文化四维研究后，耐心等待市场先生情绪过度悲观时出手，让估值倍数与内在价值的回归成为时间的顺风。'
    }
  ],

  books: [
    {
      title: '聪明的投资者',
      author: '本杰明·格雷厄姆',
      tag: '奠基经典',
      quote: '“市场先生是你的仆人，而不是你的向导；安全边际是投资成功永恒的基石。”',
      progress: 100,
      note: '精读 3 遍 · 第 8 章与第 20 章常备案头'
    },
    {
      title: '穷查理宝典',
      author: '查理·芒格',
      tag: '多元思维',
      quote: '“反过来想，总是反过来想。在好生意上付出合理价格，远胜过在平庸生意上贪便宜。”',
      progress: 100,
      note: '精读 4 遍 · 检查清单方法论源头'
    },
    {
      title: '商界局外人 (The Outsiders)',
      author: '威廉·桑代克',
      tag: '资本配置',
      quote: '“伟大 CEO 的核心工作只有两件：高效运营现有业务，以及理性配置公司产生的现金。”',
      progress: 100,
      note: '高管分析框架必读参考书'
    },
    {
      title: '巴菲特致股东的信',
      author: '沃伦·巴菲特',
      tag: '商业本质',
      quote: '“时间是优秀企业的朋友，却是平庸企业的敌人。护城河每年都在变宽还是变窄？”',
      progress: 92,
      note: '持续重温 1965–2025 历年原信'
    }
  ]
};
