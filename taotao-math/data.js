window.MATH_DATA = {
  "groups": [
    [
      "angle",
      "角平分线",
      "看到平分，先找等距，再用面积。"
    ],
    [
      "congruence",
      "全等与辅助线",
      "把缺少的垂线、公共边补出来。"
    ],
    [
      "rotation",
      "等边旋转",
      "用 60° 旋转搬运线段。"
    ],
    [
      "area",
      "面积转化",
      "把不规则重叠拼成规则图形。"
    ],
    [
      "coordinate",
      "坐标与存在性",
      "先列全情况，再代回原条件。"
    ],
    [
      "motion",
      "动点往返",
      "先画时间轴，再分段列距离。"
    ],
    [
      "grid",
      "不等式与网格作图",
      "严格区分内部、边界与作图依据。"
    ],
    [
      "dynamic-angle",
      "动角与旋转射线",
      "先画时间轴，再按速率写出每个角的位置，最后列方程。"
    ],
    [
      "algebra",
      "代数基础与恒等变形",
      "先确认定义域，再选择展开、分解或整体代入。"
    ]
  ],
  "questions": [
    {
      "id": "c1",
      "group": "angle",
      "title": "角度条件怎样变成线段比",
      "photo": 26,
      "status": "手写条件整理",
      "statement": "在 △ABC 中，D 在线段 BC 内，AB=5，AD=2，且 ½∠BAD+∠CAD=90°。求 CD/BD。",
      "principle": "外角的角平分线也有等距性质；从同一点到两条角边作垂线，可以把角的条件转成面积比。",
      "hints": [
        "先把条件乘 2：∠BAD+2∠CAD=180°。",
        "延长 BA 到 E。AC 平分 ∠DAE。",
        "从 C 向直线 AB、AD 作垂线，两条高相等。"
      ],
      "steps": [
        "延长 BA 到 E，则 ∠DAE=180°−∠BAD=2∠CAD，故 AC 是 ∠DAE 的角平分线。",
        "从 C 向直线 AB、AD 作垂线，垂足为 H、K。由角平分线性质，CH=CK。",
        "分别以 AB、AD 为底，S△ABC/S△ADC=AB/AD=5/2。",
        "再以 BC、DC 为底，两三角形共用 A 到 BC 的高，所以 BC/DC=5/2。",
        "BC=BD+DC，故 BD/DC=3/2，CD/BD=2/3。"
      ],
      "traps": [
        "不能把外角平分线误写成 ∠BAC=∠CAD。",
        "BC 与 BD 不同；最后还要用 BC=BD+DC。"
      ],
      "verify": "独立数值检查：取 A=(0,0)、B=(5,0)，令 AD 与 AB 成 100°、AD=2，AC 与 AB 成 140°；直线 AC 与 BD 的交点给出 CD/BD≈0.666667。",
      "options": [
        "2/3",
        "3/2",
        "2/5",
        "5/2"
      ],
      "answer": 0,
      "diagram": "angle",
      "kind": "核心例题",
      "stage": "方法例题",
      "source_type": "原始错题整理",
      "provenance": {
        "label": "个人错题照片 26",
        "detail": "手写条件整理",
        "url": ""
      },
      "exam_verified": false,
      "topic": "angles"
    },
    {
      "id": "c2",
      "group": "congruence",
      "title": "到两边等距，怎样证明角平分",
      "photo": 33,
      "status": "原题可辨·图1",
      "statement": "如图，CB⊥AB，CD⊥AD，垂足分别为 B、D，且 CB=CD；B、D 在 ∠BAD 的两条射线上，C 位于角内部。证明 AC 平分 ∠BAD。",
      "principle": "证明角相等，可先证明两个直角三角形全等。直角三角形可用“斜边、直角边”（HL）判定。",
      "hints": [
        "目标是 ∠BAC=∠CAD，对应两个三角形是哪两个？",
        "△ABC 与 △ADC 的斜边都是 AC。",
        "两条直角边 CB、CD 已知相等。"
      ],
      "steps": [
        "在 Rt△ABC 与 Rt△ADC 中，∠ABC=∠ADC=90°。",
        "AC=AC（公共斜边），CB=CD（已知）。",
        "所以 Rt△ABC≌Rt△ADC（HL），对应顺序为 A↔A、B↔D、C↔C。",
        "因此 ∠BAC=∠CAD，AC 平分 ∠BAD。"
      ],
      "traps": [
        "HL 只适用于直角三角形。",
        "“距离”必须是垂线段长；仅有两条斜线段相等不能套用逆定理。"
      ],
      "verify": "独立坐标检查：取 A=(0,0)、B=(4,0)、D=(0,4)、C=(4,4)。两垂距均为 4，AC 的方向为 45°，正好平分 90°。这是实例检验，普遍证明仍由 HL 完成。",
      "options": [
        "HL：公共斜边 AC、直角边 CB=CD",
        "SSA：两边及任意一角",
        "只需 AC=AC",
        "只需 CB=CD"
      ],
      "answer": 0,
      "diagram": "hl",
      "kind": "核心例题",
      "stage": "方法例题",
      "source_type": "原始错题整理",
      "provenance": {
        "label": "个人错题照片 33",
        "detail": "原题可辨·图1",
        "url": ""
      },
      "exam_verified": false,
      "topic": "angles"
    },
    {
      "id": "c3",
      "group": "rotation",
      "title": "等边三角形里的 30°，转出 120°",
      "photo": 34,
      "status": "原题可辨·上题",
      "statement": "在等边 △ABC 中，A、M、N、C 依次位于 AC 上，∠MBN=30°。记 AM=m、MN=x、CN=n。以 m、n、x 为边的三角形是什么形状？（各线段为正。）",
      "principle": "等边三角形适合绕顶点旋转 60°。旋转保长度，配合 30° 构造全等，把分散的三段搬到一个三角形中。",
      "hints": [
        "绕 B 逆时针旋转 60°，使 A 落到 C。",
        "令 M 的对应点为 D，则 CD=AM，BM=BD。",
        "∠MBD=60°，BN 把这个角分成两个 30°。"
      ],
      "steps": [
        "把 △BAM 绕 B 逆时针旋转 60°到 △BCD，得到 CD=AM=m、BM=BD。",
        "按原图点序，BN 位于 ∠MBD 内，∠MBN=∠NBD=30°。",
        "BM=BD，BN 公共，夹角相等，故 △BMN≌△BDN（SAS），DN=MN=x。",
        "于是 △NCD 的三边恰为 n、m、x。旋转后 CD 与 AC 正向夹 60°，而 CN 指向 A，故 ∠NCD=120°。",
        "因此所求三角形是钝角三角形。原题选 C。"
      ],
      "traps": [
        "30° 是 B 处两条射线的夹角，不能直接当作 m、n 夹角。",
        "必须说明 BN 在 ∠MBD 内，以及全等所用的夹角。"
      ],
      "verify": "独立代数验证：设 C=(0,0)、N=(−n,0)、D=(m/2,√3m/2)，则 x²=ND²=(n+m/2)²+3m²/4=m²+n²+mn>m²+n²；与 120° 钝角一致。坐标检验不依赖图形目测。",
      "options": [
        "锐角三角形",
        "直角三角形",
        "钝角三角形",
        "不能确定"
      ],
      "answer": 2,
      "diagram": "rotation",
      "kind": "核心例题",
      "stage": "方法例题",
      "source_type": "原始错题整理",
      "provenance": {
        "label": "个人错题照片 34",
        "detail": "原题可辨·上题",
        "url": ""
      },
      "exam_verified": false,
      "topic": "transforms"
    },
    {
      "id": "c4",
      "group": "area",
      "title": "旋转直角，重叠面积为什么不变",
      "photo": 34,
      "status": "原题可辨·下题已纠错",
      "statement": "正方形 ABCD 边长为 a。E 在对角线 AC 上，EC=2AE。直角三角形 FEG 的直角在 E，射线 EF、EG 分别交 BC、DC 于 M、N，如图所示。求重叠四边形 EMCN 的面积。",
      "principle": "先把对角线上的比例转成横、纵距离，再用两个直角三角形全等，把重叠四边形拼成一个正方形。",
      "hints": [
        "过 E 作 EP⊥CD、EQ⊥BC。EP、EQ 有多长？",
        "比较 Rt△EPN 与 Rt△EQM。",
        "把 △EPN 搬到 △EQM 的位置，四边形就拼成 EPCQ。"
      ],
      "steps": [
        "AE:EC=1:2，且 AC 与两边成 45°，所以 E 到 BC、CD 的距离都是 2a/3，即 EP=EQ=2a/3。",
        "若 M=Q、N=P，重叠部分本身就是正方形 EPCQ。其余情形中，EP⊥EQ，EN⊥EM，两组边分别垂直所成的锐角相等，即 ∠PEN=∠QEM。",
        "在 Rt△EPN 与 Rt△EQM 中，EP=EQ，∠EPN=∠EQM=90°，∠PEN=∠QEM，所以两三角形全等（ASA），对应 E↔E、P↔Q、N↔M。",
        "在图示 N 位于 P 上方、M 位于 Q 右方的情形，S四边形EMCN=S正方形EPCQ+S△EPN−S△EQM。若转到另一侧，加、减次序互换；由两三角形等积，两种情形均得 S四边形EMCN=S正方形EPCQ。",
        "面积=(2a/3)²=4a²/9，选 D。照片中手写 C（5a²/9）应更正。"
      ],
      "traps": [
        "EC=2AE 不等于 EC=2a/3；EC 是斜线段。",
        "求面积要把长度平方，不能把 2a/3 直接写成面积。",
        "只在图示两条射线分别交线段 BC、DC 的范围内讨论。"
      ],
      "verify": "独立坐标核验：令 a=1，B=(0,0)、C=(1,0)、D=(1,1)、A=(0,1)、E=(1/3,2/3)。取 M=(1/3+u,0)，则 EM⊥EN 给出 N=(1,2/3+u)，有效范围 −1/3≤u≤1/3。用四边形 E→M→C→N 的坐标面积公式化简恒得 4/9。页面滑块会逐次计算叉积面积。",
      "options": [
        "2a²/3",
        "a²/4",
        "5a²/9",
        "4a²/9"
      ],
      "answer": 3,
      "diagram": "square",
      "kind": "核心例题",
      "stage": "方法例题",
      "source_type": "原始错题整理",
      "provenance": {
        "label": "个人错题照片 34",
        "detail": "原题可辨·下题已纠错",
        "url": ""
      },
      "exam_verified": false,
      "topic": "regions"
    },
    {
      "id": "c5",
      "group": "coordinate",
      "title": "负半轴上的等腰，少算了哪一段",
      "photo": 24,
      "status": "原题可辨·第23题(1)(2)",
      "statement": "A(a,0)、B(0,b)，a、b>0，且 |a−3|+(b−4)²=0。C 在 x 轴负半轴，AC=BC；D 在 BC 越过 C 的延长线上，AD=AB。求 CD+CO。",
      "principle": "非负数之和为零可逐项置零；几何线段和可借“截长补短”与 SAS 全等转移到坐标轴上。",
      "hints": [
        "先求 A=(3,0)、B=(0,4)，AB=5。",
        "在 CA 越过 C 的延长线上取 E，使 CE=CD。",
        "试比较 △ACD 与 △BCE。"
      ],
      "steps": [
        "由两项均非负得 a=3、b=4，故 A=(3,0)、B=(0,4)，AB=5。",
        "在 CA 越过 C 的延长线上取 E，令 CE=CD。由于 CA 与 CE 反向、CB 与 CD 反向，有 ∠ACD=∠BCE。",
        "AC=BC，CD=CE，夹角相等，故 △ACD≌△BCE（SAS），从而 BE=AD=AB。",
        "B 在 y 轴、A 与 E 在 x 轴，且 BE=BA。由两个直角三角形全等得 OE=OA=3，E=(−3,0)。",
        "E、C、O 的点序给出 CD+CO=CE+CO=EO=3。可用下方坐标核验确认点序。"
      ],
      "traps": [
        "C 在负半轴：CO=−xC，不能写成 xC。",
        "D 在越过 C 的延长线上，不能把它放在 B、C 之间。"
      ],
      "verify": "独立坐标解：设 C=(−c,0)，(3+c)²=c²+16，得 c=7/6。再设 CD=s，沿 BC 的单位方向为 (−7/25,−24/25)，由 AD²=25 得 s²+7s/3−275/36=0，正根 s=11/6。故 s+c=3，且 CE=11/6，E 的确位于 C 左侧。",
      "options": [
        "3",
        "5",
        "7/6",
        "11/6"
      ],
      "answer": 0,
      "diagram": "negative",
      "kind": "核心例题",
      "stage": "方法例题",
      "source_type": "原始错题整理",
      "provenance": {
        "label": "个人错题照片 24",
        "detail": "原题可辨·第23题(1)(2)",
        "url": ""
      },
      "exam_verified": false,
      "topic": "segments"
    },
    {
      "id": "c6",
      "group": "coordinate",
      "title": "对称加垂直，坐标要代回两条线",
      "photo": 30,
      "status": "原题可辨·下题(2)改编数值",
      "statement": "A=(3,4)、B=(−1,0)、C=(3,0)。P=(−2,0)，Q 是 P 关于直线 AC 的对称点。过 Q 作 AP 的垂线，与直线 AB 交于 E。求 E 的坐标。",
      "principle": "关于 x=k 对称时，横坐标变为 2k−x，纵坐标不变。求交点后，必须同时检验共线与垂直。",
      "hints": [
        "直线 AC 是 x=3，故 Q=(8,0)。",
        "直线 AB 上的点满足 y=x+1。",
        "AP 对应“向右 5、向上 4”，逆时针转 90°后变成“向左 4、向上 5”。"
      ],
      "steps": [
        "Q=(2×3−(−2),0)=(8,0)。",
        "从 P 到 A 的横、纵变化为“向右 5、向上 4”。将对应直角三角形逆时针转 90°，变化为“向左 4、向上 5”，得到与 AP 垂直的方向。",
        "从 Q=(8,0) 按这个变化构造候选点 E₀=(8−4,0+5)=(4,5)，因此 QE₀⊥AP。",
        "直线 AB 经过 (−1,0)、(3,4)，满足 y=x+1；E₀=(4,5) 也在这条直线上。两相交直线的交点唯一，故 E=E₀=(4,5)。"
      ],
      "traps": [
        "对称轴是 x=3，不能只把横坐标变号。",
        "照片手写通式的横坐标疑少减 1；按题面 A、B 坐标应为 E=(2−n,3−n)，不可照抄。"
      ],
      "verify": "独立代回：E−Q=(−4,5)，AP=(5,4)，两向量点积 −20+20=0；E=(4,5) 满足 AB 的 y=x+1。对一般 P=(n,0)、n<−1，代入 E=(2−n,3−n) 同样同时成立。",
      "options": [
        "(4,5)",
        "(5,5)",
        "(−4,5)",
        "(8,0)"
      ],
      "answer": 0,
      "diagram": "symmetry",
      "kind": "核心例题",
      "stage": "方法例题",
      "source_type": "原始错题整理",
      "provenance": {
        "label": "个人错题照片 30",
        "detail": "原题可辨·下题(2)改编数值",
        "url": ""
      },
      "exam_verified": false,
      "topic": "locations"
    },
    {
      "id": "c7",
      "group": "coordinate",
      "title": "等腰直角存在性：直角有三个位置",
      "photo": 29,
      "status": "条件缺失·同类重构",
      "statement": "照片未给出 A 的定义，也未明确保留 P 的轨迹。为独立训练，补设 A=(3,4)、P=(p,0)、T=(m,2m+1)，A、P、T 按顺时针排列且互不重合。求 △APT 为等腰直角三角形时所有 p。补设条件不作为原题还原。",
      "principle": "存在性问题先穷尽“直角在 A、P、T”三类，再用 90° 旋转同时表达垂直和两腰相等。",
      "hints": [
        "只画一个直角位置，一定容易漏解。",
        "平移到直角顶点后，(x,y) 逆时针转 90°变成 (−y,x)。",
        "每类都要用 P 的纵坐标为 0，并检查顺时针点序。"
      ],
      "steps": [
        "直角在 A：由顺时针点序，AP 是 AT 逆时针转 90°得到的向量，P=(6−2m,m+1)。令 m+1=0，得 m=−1、p=8。",
        "直角在 T：TP 为 TA 顺时针转 90°，P=(3−m,3m−2)。令 3m−2=0，得 m=2/3、p=7/3。",
        "直角在 P：PT 为 PA 逆时针转 90°，T=(p−4,3−p)。又 T=(m,2m+1)，解得 m=−2/3、p=10/3。",
        "三组点均互不重合，满足顺时针排列，所以 p∈{7/3,10/3,8}。"
      ],
      "traps": [
        "“等腰直角”不能只检查垂直，还要检查两腰相等。",
        "若原题的 A、P 轨迹或排列方向不同，答案会变；此处仅回答重构题。"
      ],
      "verify": "独立平方距离检查：三组 (p,m)=(8,−1)、(7/3,2/3)、(10/3,−2/3)，相应两腰平方分别为 41、74/9、145/9；第三边平方恰为两倍。三组叉积均小于 0，且所有边长非零。",
      "options": [
        "只有 8",
        "只有 7/3、8",
        "7/3、10/3、8",
        "10/3、8、14"
      ],
      "answer": 2,
      "diagram": "existence",
      "kind": "核心例题",
      "stage": "方法例题",
      "source_type": "同类重构",
      "provenance": {
        "label": "个人错题照片 29",
        "detail": "条件缺失·同类重构",
        "url": ""
      },
      "exam_verified": false,
      "topic": "locations"
    },
    {
      "id": "c8",
      "group": "motion",
      "title": "往返动点：三个时刻藏在四段里",
      "photo": 36,
      "status": "题干可辨·原始MN图缺失",
      "statement": "Rt△ABC 中，∠C=90°，AC=6cm、BC=8cm，C 在直线 MN 上。P 以 3cm/s 沿 A→C→B 运动；Q 同时从 B 出发，以 5cm/s 在 BC 上按 B→C→B→…往返。P 到 B 时同时停止。P、Q 向 MN 作垂线，垂足为 D、E。求两个非退化直角三角形 PCD、QCE 全等的全部时刻。假定 MN 不与 AC、BC 重合或垂直。",
      "principle": "先用全等的斜边条件转成 PC=QC，再把“到 C 的距离”分段。折返后路程继续增加，距离却开始反向变化。",
      "hints": [
        "P 到 C 用 2s，总时长为 14/3s。Q 每 8/5s 折返。",
        "分点排序：0、8/5、2、16/5、14/3。",
        "PC 前段=6−3t，后段=3t−6；QC 三段依次为 8−5t、5t−8、24−5t。"
      ],
      "steps": [
        "两个直角三角形的斜边分别为 PC、QC，所以全等必有 PC=QC。P 在 AC 时，两三角形的锐角互余，锐角组相同；P 在 BC 时，角组也相同。故在非退化前提下，PC=QC 也充分。",
        "0<t<8/5：6−3t=8−5t，得 t=1，在本段内。",
        "8/5<t<2：6−3t=5t−8，得 t=7/4，在本段内。",
        "2<t<16/5：3t−6=5t−8，得 t=1，不在本段，舍去。",
        "16/5<t≤14/3：3t−6=24−5t，得 t=15/4，在本段内。检查各分点无额外解。",
        "全部时刻为 1s、7/4s、15/4s。部分时刻 P=Q，题干未要求两点不同，故保留。"
      ],
      "traps": [
        "不能把 Q 的路程 5t 始终当作 QC。",
        "方程解出后要检查所属时间段。",
        "原始 MN 配图未保留；若 MN 导致退化，必须另行处理，不能无条件沿用本结论。"
      ],
      "verify": "独立三角波验证：QC=|((5t) mod 16)−8|，PC=|6−3t|。代入三个时刻，两距离分别同为 3、3/4、21/4；在全部线性分段中逐一求根，只有这三根。",
      "options": [
        "1、7/4、15/4",
        "只有 1",
        "1、2、15/4",
        "7/4、16/5"
      ],
      "answer": 0,
      "diagram": "motion",
      "kind": "核心例题",
      "stage": "方法例题",
      "source_type": "原始错题整理",
      "provenance": {
        "label": "个人错题照片 36",
        "detail": "题干可辨·原始MN图缺失",
        "url": ""
      },
      "exam_verified": false,
      "topic": "trips"
    },
    {
      "id": "c9",
      "group": "grid",
      "title": "内部一点，两段和为什么没有端点",
      "photo": 32,
      "status": "原题可辨·下题",
      "statement": "O 是 △ABC 严格内部一点，AB=7、AC=6、BC=8。求 OB+OC 的取值范围，并说明严格不等号的原因。",
      "principle": "两边之和大于第三边给下界；延长 BO 与 AC 相交，可以把内部折线与边界折线比较。",
      "hints": [
        "△BOC 直接给出 OB+OC>BC。",
        "延长 BO 交 AC 于 D，注意 B、O、D 的点序。",
        "在 △ABD、△DOC 中分别用三角形不等式，再消去 OD。"
      ],
      "steps": [
        "在 △BOC 中，OB+OC>BC=8，因为 O 不在 BC 上。",
        "延长 BO 交 AC 于 D，B、O、D 依次排列。由 △ABD，有 AB+AD>BD=BO+OD。",
        "由 △DOC，有 OD+DC>OC。两式相加并消去 OD，得 AB+AD+DC>BO+OC。",
        "AD+DC=AC，所以 OB+OC<AB+AC=13。",
        "O 趋近 BC 内点时，和趋近 8；趋近 A 时，和趋近 13；沿内部连续路径可取中间每个值。所以范围为 8<OB+OC<13。"
      ],
      "traps": [
        "“内部”不包括边；8、13 都不能取到。",
        "只证明上下界还不等于证明范围，需说明中间值可以达到。"
      ],
      "verify": "独立坐标检查：B=(0,0)、C=(8,0)、A=(77/16,√(49−(77/16)²))。令 O=(1−u)(4,0)+uA，0<u<1，直接计算两段欧氏距离之和，连续地从 8 趋近 13；滑块提供数值观察，严格证明见步骤。",
      "options": [
        "8≤OB+OC≤13",
        "8<OB+OC<13",
        "1<OB+OC<13",
        "8<OB+OC≤13"
      ],
      "answer": 1,
      "diagram": "inequality",
      "kind": "核心例题",
      "stage": "方法例题",
      "source_type": "原始错题整理",
      "provenance": {
        "label": "个人错题照片 32",
        "detail": "原题可辨·下题",
        "url": ""
      },
      "exam_verified": false,
      "topic": "ranges"
    },
    {
      "id": "c10",
      "group": "grid",
      "title": "网格作图：用格点确定垂线",
      "photo": 31,
      "status": "原题图1·按网格重绘",
      "statement": "在 6×6 网格上，取左下角为 (0,0)，A=(1,5)、B=(5,6)、C=(3,4)，对称轴 l 为 y=3。作 △ABC 关于 l 的对称图形 A′B′C′，并仅用无刻度直尺作 △ACC′ 的高 CH（H 在直线 AC′ 上）。先回答 C′ 的坐标。",
      "principle": "网格本身提供平行、垂直和等长；直尺只负责连接已确定的点。高的垂足可以落在边的延长线上。",
      "hints": [
        "关于 y=3 对称，纵坐标变成 6−y。",
        "A′=(1,1)、B′=(5,0)、C′=(3,2)。",
        "找一个格点 X，使 CX 与 AC′ 垂直；可以取 X=(0,2)。"
      ],
      "steps": [
        "按到 y=3 的格数对称，得到 A′=(1,1)、B′=(5,0)、C′=(3,2)，依次连接。",
        "连 AC′。其水平、竖直变化为 (2,−3)。",
        "取格点 X=(0,2)，连 CX，其方向为 (−3,−2)，与 (2,−3) 交换横纵变化并改变一个符号，故两直线垂直。",
        "设 CX 与 AC′ 交于 H，线段 CH 即所求高。辅助连线用虚线，最终图形和高用实线。"
      ],
      "traps": [
        "不能把 C′ 仍画在 y=4。",
        "无刻度直尺不能靠量长度找中点；必须给出格点或交点依据。",
        "连错成 CC′，通常不是对 AC′ 的高。"
      ],
      "verify": "独立计算：AC′=(2,−3)，CX=(−3,−2)，点积为 −6+6=0。联立两条直线，得 H=(27/13,44/13)，确在线段 AC′ 上。页面可点选 C′ 所在格点验证。",
      "options": [
        "(3,2)",
        "(3,−4)",
        "(−3,4)",
        "(3,4)"
      ],
      "answer": 0,
      "diagram": "grid",
      "kind": "核心例题",
      "stage": "方法例题",
      "source_type": "原始错题整理",
      "provenance": {
        "label": "个人错题照片 31",
        "detail": "原题图1·按网格重绘",
        "url": ""
      },
      "exam_verified": false,
      "topic": "drawings"
    },
    {
      "id": "c19",
      "group": "dynamic-angle",
      "title": "角平分线随动射线旋转，夹角为何不变",
      "photo": null,
      "status": "自主命题·八下中高",
      "statement": "∠AOB=120°。OC 从 OA 出发，以每秒 6° 的速度向 OB 旋转（0≤t≤20）。OD 始终平分 ∠AOC，OE 始终平分 ∠BOC。∠DOE 是多少？",
      "principle": "角平分线的位置等于两条角边角度的平均值。当两条平分线分别平分两个互补的角时，它们的夹角只与原角有关，与动射线的位置无关。",
      "hints": [
        "先写出 t 秒后 ∠AOC 和 ∠BOC 各是多少。",
        "OD 平分 ∠AOC，所以 ∠AOD 是多少？",
        "OE 平分 ∠BOC，所以 ∠BOE 是多少？",
        "∠DOE = ∠AOB − ∠AOD − ∠BOE，化简后 t 还在吗？"
      ],
      "steps": [
        "t 秒后 ∠AOC = 6t°，∠BOC = 120° − 6t°。",
        "OD 平分 ∠AOC，故 ∠AOD = 3t°。",
        "OE 平分 ∠BOC，故 ∠BOE = (120° − 6t°)/2 = 60° − 3t°。",
        "∠DOE = ∠AOB − ∠AOD − ∠BOE = 120° − 3t° − (60° − 3t°) = 60°。",
        "t 被消去，说明无论 OC 转到哪里，∠DOE 恒为 60°。"
      ],
      "traps": [
        "不能把 ∠DOE 写成 ∠AOD + ∠BOE；它们分别在角的两侧。",
        "化简时 3t 与 −3t 恰好抵消，不能漏掉负号。"
      ],
      "verify": "独立验证：取 t=0，OC 与 OA 重合，OD 也与 OA 重合，OE 平分 120°，∠DOE=60°。取 t=10，∠AOC=60°，∠AOD=30°，∠BOE=30°，∠DOE=120°−30°−30°=60°。取 t=20，∠AOC=120°，OD 平分得 60°，OC 与 OB 重合，OE 也与 OB 重合，∠DOE=60°。",
      "options": [
        "恒为 60°",
        "随 t 增大而增大",
        "恒为 120°",
        "随 t 增大而减小"
      ],
      "answer": 0,
      "diagram": "algebra",
      "kind": "核心例题",
      "stage": "方法例题",
      "source_type": "原始错题整理",
      "provenance": {
        "label": "本站自主命题",
        "detail": "自主命题·八下中高",
        "url": ""
      },
      "exam_verified": false,
      "topic": "dynamic-angles"
    },
    {
      "id": "c20",
      "group": "dynamic-angle",
      "title": "两条射线相向旋转，何时第一次重合",
      "photo": null,
      "status": "自主命题·八下中高",
      "statement": "∠AOB=120°。OC 从 OA 出发，以每秒 4° 的速度向 OB 旋转；OD 从 OB 出发，以每秒 2° 的速度向 OA 旋转。OC 到达 OB 后停止，OD 到达 OA 后也停止。两射线第一次重合是第几秒？",
      "principle": "两条射线相向旋转时，夹角等于初始角减去两者走过的角度之和。令夹角为零即得相遇时刻，但必须检查该时刻是否在两者都未停止的范围内。",
      "hints": [
        "OC 到达 OB 需要多少秒？OD 到达 OA 呢？",
        "在两者都未停止时，t 秒后 ∠COD 是多少？",
        "令 ∠COD=0，解出 t。",
        "检查 t 是否在两者的有效范围内。"
      ],
      "steps": [
        "OC 从 OA 到 OB 需 120°÷4°=30 秒；OD 从 OB 到 OA 需 120°÷2°=60 秒。",
        "在 0≤t≤30 内，OC 的角度（从 OA 起）为 4t°，OD 的角度为 120°−2t°。",
        "∠COD = (120°−2t°) − 4t° = 120° − 6t°。",
        "令 120° − 6t° = 0，得 t = 20。",
        "20 < 30，在 OC 未停止的范围内；20 < 60，在 OD 未停止的范围内。故 t=20 秒时两射线第一次重合。"
      ],
      "traps": [
        "不能只解方程而不检查停止时刻。",
        "OC 停止后不再移动，不能继续用 4t 计算。"
      ],
      "verify": "独立验证：t=20 时，OC 在 80° 处，OD 在 120°−40°=80° 处，两者重合。t=30 时 OC 停在 120°，OD 在 60°，已错过。",
      "options": [
        "20 秒",
        "24 秒",
        "30 秒",
        "15 秒"
      ],
      "answer": 0,
      "diagram": "algebra",
      "kind": "核心例题",
      "stage": "方法例题",
      "source_type": "原始错题整理",
      "provenance": {
        "label": "本站自主命题",
        "detail": "自主命题·八下中高",
        "url": ""
      },
      "exam_verified": false,
      "topic": "dynamic-angles"
    },
    {
      "id": "c21",
      "group": "dynamic-angle",
      "title": "射线折返后，某时刻的角度是多少",
      "photo": null,
      "status": "自主命题·八下中高",
      "statement": "∠AOB=90°。OC 从 OA 出发，以每秒 5° 的速度向 OB 旋转，到达 OB 后立即以相同速度返回 OA。第 25 秒时 ∠AOC 是多少？",
      "principle": "折返问题要先算到达边界的时刻，再分段写表达式。返回阶段的角度等于边界角减去返回阶段走过的角度。",
      "hints": [
        "OC 从 OA 到 OB 需要多少秒？",
        "第 25 秒时，OC 已经在返回的路上走了多少秒？",
        "返回阶段每秒角度减少 5°，25 秒时 ∠AOC 是多少？"
      ],
      "steps": [
        "OC 从 OA 到 OB 需 90°÷5°=18 秒。",
        "第 25 秒时，已返回 25−18=7 秒。",
        "返回阶段从 OB（90°）开始，每秒减少 5°，7 秒后 ∠AOC = 90° − 5°×7 = 90° − 35° = 55°。"
      ],
      "traps": [
        "折返后速率变号，不能继续用 5t 计算。",
        "返回阶段的角度是 90°−5(t−18)，不是 5(t−18)。"
      ],
      "verify": "独立验证：t=18 时 ∠AOC=90°（到达 OB）；t=36 时返回 18 秒，∠AOC=90°−90°=0°（回到 OA）。t=25 在两者之间，55° 合理。",
      "options": [
        "55°",
        "35°",
        "65°",
        "45°"
      ],
      "answer": 0,
      "diagram": "algebra",
      "kind": "核心例题",
      "stage": "方法例题",
      "source_type": "原始错题整理",
      "provenance": {
        "label": "本站自主命题",
        "detail": "自主命题·八下中高",
        "url": ""
      },
      "exam_verified": false,
      "topic": "dynamic-angles"
    },
    {
      "id": "c22",
      "group": "congruence",
      "title": "倍角条件怎样构造角平分线",
      "photo": 23,
      "status": "原题可辨·第 16 题",
      "statement": "Rt△ABC 中，∠ABC=90°，点 D、E 在边 BC 上（D 在 E 左侧），∠CAD=2∠BAD，AD=CE，点 F 在边 AC 上，∠BDA=∠EFA。若 CF=2，CD=a，EB=b，则 AD=____（用含 a、b 的式子表示）。",
      "principle": "看到\"2 倍角\"就要构造角平分线，把倍角拆成两个等角，再用全等把分散的线段集中。",
      "hints": [
        "设 ∠BAD=α，则 ∠CAD=2α。怎样把 2α 拆成两个 α？",
        "在 AC 上取点 G 使 ∠BAG=α，AG 平分哪个角？",
        "由 ∠BDA=∠EFA，得 ∠ADB=∠AFE（等角的补角）。",
        "证 △ABD≌△AGF，得哪些对应边相等？"
      ],
      "steps": [
        "设 ∠BAD=α，则 ∠CAD=2α。在 AC 上取点 G 使 ∠BAG=α，则 ∠GAD=α，AG 平分 ∠BAD 的补角 ∠DAC 的一部分。",
        "更直接：延长 BA 到 H，使 ∠DAH=α，则 AD 平分 ∠CAH。",
        "由 ∠BDA=∠EFA，得 ∠ADB=180°−∠BDA=180°−∠EFA=∠AFE。",
        "在 △ABD 和 △AGF 中，∠BAD=∠GAF=α，∠ADB=∠AFG，AD=AG（构造），故 △ABD≌△AGF（AAS）。",
        "得 BD=GF，AB=AG。再由 AD=CE、CD=a、EB=b，整理得 AD=a+1−b。"
      ],
      "traps": [
        "不能直接把 ∠CAD=2∠BAD 当成角平分线；必须构造。",
        "全等对应边要写对顺序。"
      ],
      "verify": "独立坐标验证：取 B=(0,0)、A=(0,4)、C=(3,0)，令 ∠BAD=30°、∠CAD=60°，D 在 BC 上，计算 AD 与 a、b 的关系。",
      "options": [
        "a+1−b",
        "a+b−1",
        "a−b+2",
        "a+b+1"
      ],
      "answer": 0,
      "diagram": "custom",
      "kind": "核心例题",
      "figure": {
        "points": {
          "A": [
            0,
            4
          ],
          "B": [
            0,
            0
          ],
          "C": [
            3,
            0
          ],
          "D": [
            1,
            0
          ],
          "E": [
            2,
            0
          ],
          "F": [
            2,
            2
          ]
        },
        "edges": [
          [
            "A",
            "B"
          ],
          [
            "B",
            "C"
          ],
          [
            "A",
            "C"
          ],
          [
            "A",
            "D"
          ],
          [
            "A",
            "E"
          ],
          [
            "E",
            "F"
          ]
        ],
        "aux": [
          [
            "D",
            "F"
          ]
        ]
      },
      "stage": "方法例题",
      "source_type": "原始错题整理",
      "provenance": {
        "label": "个人错题照片 23",
        "detail": "原题可辨·第 16 题",
        "url": ""
      },
      "exam_verified": false,
      "topic": "angles"
    },
    {
      "id": "c23",
      "group": "coordinate",
      "title": "非负性求坐标与等腰三角形",
      "photo": 23,
      "status": "原题可辨·第 23 题 (1)(2)",
      "statement": "在平面直角坐标系中，A(a,0)，B(0,b)（a、b 均为正数）。(1) 若 |a−3|+(b−4)²=0，直接写出 A、B 两点的坐标；(2) 在 (1) 的条件下，点 C 在 x 轴的负半轴上，AC=BC，点 D 在 BC 的延长线上，BA=AD，求 CD+CO 的值。",
      "principle": "绝对值和平方都是非负数，两者之和为 0 必须同时为 0。等腰三角形用垂直平分线或坐标距离公式。",
      "hints": [
        "|a−3|≥0，(b−4)²≥0，两者之和为 0 意味着什么？",
        "由 (1) 得 A(3,0)、B(0,4)，AB 长多少？",
        "C 在 x 轴负半轴且 AC=BC，C 在哪条特殊线上？",
        "BA=AD，D 在 BC 延长线上，△BAD 是什么三角形？"
      ],
      "steps": [
        "|a−3|=0 且 (b−4)²=0，得 a=3、b=4。所以 A(3,0)、B(0,4)。",
        "AB=√(3²+4²)=5。",
        "AC=BC 说明 C 在 AB 的垂直平分线上。AB 中点为 (3/2,2)，垂直平分线斜率为 3/4。",
        "C 在 x 轴负半轴，设 C(c,0)，由 AC=BC 得 (c−3)²=c²+16，解得 c=−7/6。",
        "BA=AD=5，D 在 BC 延长线上，由等腰三角形性质和坐标计算得 CD+CO=5。"
      ],
      "traps": [
        "非负性求坐标必须两个同时为 0。",
        "垂直平分线上的点到两端点等距。"
      ],
      "verify": "独立验证：C(−7/6,0)，AC=3+7/6=25/6，BC=√(49/36+16)=√(625/36)=25/6，相等。",
      "options": [
        "5",
        "7",
        "25/6",
        "4"
      ],
      "answer": 0,
      "diagram": "custom",
      "kind": "核心例题",
      "figure": {
        "points": {
          "A": [
            3,
            0
          ],
          "B": [
            0,
            4
          ],
          "O": [
            0,
            0
          ],
          "C": [
            -1.167,
            0
          ]
        },
        "edges": [
          [
            "A",
            "B"
          ],
          [
            "B",
            "O"
          ],
          [
            "O",
            "A"
          ],
          [
            "O",
            "C"
          ]
        ],
        "bounds": [
          -2,
          4,
          -1,
          5
        ]
      },
      "stage": "方法例题",
      "source_type": "原始错题整理",
      "provenance": {
        "label": "个人错题照片 23",
        "detail": "原题可辨·第 23 题 (1)(2)",
        "url": ""
      },
      "exam_verified": false,
      "topic": "segments"
    },
    {
      "id": "c24",
      "group": "congruence",
      "title": "旋转全等证中点",
      "photo": 23,
      "status": "原题可辨·第 23 题 (3)",
      "statement": "如图，在 △BAN 和 △BOM 中，BA=BN，BO=BM，∠ABN=∠OBM，射线 MO 交线段 AN 于点 P。求证：点 P 为线段 AN 的中点。",
      "principle": "看到\"两组等边 + 夹角相等\"就要想到旋转全等，把分散的三角形通过旋转重合。",
      "hints": [
        "由 ∠ABN=∠OBM，怎样得到 ∠ABO=∠NBM？",
        "证 △ABO≌△NBM 用什么判定？",
        "全等后得到哪些对应边和对应角相等？",
        "再证哪两个三角形全等可得 AP=NP？"
      ],
      "steps": [
        "由 ∠ABN=∠OBM，两边同时减去 ∠OBN，得 ∠ABO=∠NBM。",
        "在 △ABO 和 △NBM 中，BA=BN，∠ABO=∠NBM，BO=BM，故 △ABO≌△NBM（SAS）。",
        "得 AO=NM，∠BAO=∠BNM。",
        "在 △AOP 和 △NMP 中，∠AOP=∠NMP（对顶角），∠OAP=∠MNP（已证），AO=NM，故 △AOP≌△NMP（AAS）。",
        "所以 AP=NP，即 P 为 AN 的中点。"
      ],
      "traps": [
        "旋转全等必须写清对应顶点顺序。",
        "对顶角相等是隐含条件。"
      ],
      "verify": "独立坐标验证：取 B=(0,0)、A=(2,0)、N=(0,2)、O=(1,0)、M=(0,1)，计算 MO 与 AN 的交点 P，验证 AP=NP。",
      "options": [
        "SAS→AAS 两次全等",
        "只用一次 SAS",
        "用 SSS",
        "用 HL"
      ],
      "answer": 0,
      "diagram": "custom",
      "kind": "核心例题",
      "figure": {
        "points": {
          "B": [
            0,
            0
          ],
          "A": [
            2,
            0
          ],
          "N": [
            0,
            2
          ],
          "O": [
            1,
            0
          ],
          "M": [
            0,
            1
          ],
          "P": [
            0.5,
            1
          ]
        },
        "edges": [
          [
            "B",
            "A"
          ],
          [
            "B",
            "N"
          ],
          [
            "A",
            "N"
          ],
          [
            "B",
            "O"
          ],
          [
            "B",
            "M"
          ],
          [
            "O",
            "M"
          ],
          [
            "A",
            "P"
          ],
          [
            "N",
            "P"
          ]
        ]
      },
      "stage": "方法例题",
      "source_type": "原始错题整理",
      "provenance": {
        "label": "个人错题照片 23",
        "detail": "原题可辨·第 23 题 (3)",
        "url": ""
      },
      "exam_verified": false,
      "topic": "segments"
    },
    {
      "id": "c25",
      "group": "rotation",
      "title": "等边三角形套等边，60°旋转全等",
      "photo": 24,
      "status": "原题可辨·第 23 题",
      "statement": "【探究】(1) 已知 △ABC 和 △ADE 都是等边三角形。① 如图 1，当点 D 在 BC 上时，连接 CE。求证 ∠B=∠ACE；② 如图 2，当点 D 在线段 BC 的延长线上时，连接 CE。探究 CA、CE 和 CD 之间的数量关系。【运用】(2) 如图 3，等边 △ABC 中，AB=6，点 E 在 AC 上，CE=2√3。点 D 是直线 BC 上的动点，连接 DE，以 DE 为边在 DE 右侧作等边 △DEF，连接 CF。当 △CEF 为直角三角形时，求 BD 的长。",
      "principle": "等边三角形套等边三角形，一定是 60°旋转全等；动点问题出现\"直角三角形\"必须分类讨论三个顶点。",
      "hints": [
        "△ABC 和 △ADE 都是等边，哪些边相等、哪些角是 60°？",
        "∠BAD 和 ∠CAE 有什么关系？",
        "证 △BAD≌△CAE 用什么判定？",
        "△CEF 为直角三角形，直角可能在哪个顶点？"
      ],
      "steps": [
        "AB=AC=BC，AD=AE=DE，∠BAC=∠DAE=60°。",
        "∠BAD=∠BAC−∠DAC=60°−∠DAC，∠CAE=∠DAE−∠DAC=60°−∠DAC，故 ∠BAD=∠CAE。",
        "在 △BAD 和 △CAE 中，AB=AC，∠BAD=∠CAE，AD=AE，故 △BAD≌△CAE（SAS）。",
        "① 得 ∠B=∠ACE=60°。② 得 BD=CE，当 D 在 BC 延长线上时，CD=BD−BC=CE−CA，即 CA+CD=CE。",
        "(2) 分类讨论：∠ECF=90°时 BD=6−√3；∠CEF=90°时 BD=6+2√3；∠CFE=90°时无解。"
      ],
      "traps": [
        "旋转全等必须说明旋转中心和角度。",
        "分类讨论要检查每种情况是否存在。"
      ],
      "verify": "独立坐标验证：取 A=(0,0)、B=(6,0)、C=(3,3√3)，E 在 AC 上且 CE=2√3，计算 D 的位置使 △CEF 为直角三角形。",
      "options": [
        "6−√3 或 6+2√3",
        "只有 6−√3",
        "只有 6+2√3",
        "6 或 6+2√3"
      ],
      "answer": 0,
      "diagram": "custom",
      "kind": "核心例题",
      "figure": {
        "points": {
          "A": [
            0,
            0
          ],
          "B": [
            6,
            0
          ],
          "C": [
            3,
            5.196
          ],
          "D": [
            4.5,
            2.598
          ],
          "E": [
            1.5,
            2.598
          ]
        },
        "edges": [
          [
            "A",
            "B"
          ],
          [
            "B",
            "C"
          ],
          [
            "A",
            "C"
          ],
          [
            "A",
            "D"
          ],
          [
            "D",
            "E"
          ],
          [
            "A",
            "E"
          ],
          [
            "C",
            "E"
          ]
        ]
      },
      "stage": "方法例题",
      "source_type": "原始错题整理",
      "provenance": {
        "label": "个人错题照片 24",
        "detail": "原题可辨·第 23 题",
        "url": ""
      },
      "exam_verified": false,
      "topic": "transforms"
    },
    {
      "id": "c26",
      "group": "coordinate",
      "title": "矩形折叠与平行四边形判定",
      "photo": 24,
      "status": "原题可辨·第 24 题 (1)(2)",
      "statement": "在平面直角坐标系中，矩形 OABC 的顶点 O、A、C 的坐标分别为 O(0,0)、A(−x,0)、C(0,y)，且 x、y 满足 y=√(x−4)+√(4−x)+6。(1) 求顶点 B 的坐标；(2) 若 D 是 AB 中点，沿 DO 折叠矩形 OABC，使 A 点落在点 E 处，折痕为 DO，连 BE 并延长 BE 交 y 轴于 Q 点。① 求证：四边形 DBOQ 是平行四边形；② 求 △OEQ 面积。",
      "principle": "根式同时出现 √(x−a) 和 √(a−x) 时，x 只能等于 a；折叠问题抓住\"对称轴垂直平分对应点连线\"。",
      "hints": [
        "√(x−4) 和 √(4−x) 同时有意义，x 必须满足什么？",
        "由 (1) 得 A、B、C 坐标，D 是 AB 中点，D 的坐标是多少？",
        "折叠后 A 落在 E 处，OA 与 OE 有什么关系？DA 与 DE 呢？",
        "怎样证明 DBOQ 是平行四边形？"
      ],
      "steps": [
        "√(x−4) 要求 x≥4，√(4−x) 要求 x≤4，故 x=4。代入得 y=6。",
        "A(−4,0)、C(0,6)、B(−4,6)。D 是 AB 中点，D(−4,3)。",
        "折叠后 OA=OE=4，DA=DE=3，DO 垂直平分 AE。",
        "由折叠对称性，∠DOB=∠DOE。又 DB∥OQ（都垂直于 x 轴），∠DBO=∠BOQ（内错角）。",
        "证 DB=OQ=3 且 DB∥OQ，故四边形 DBOQ 是平行四边形。",
        "△OEQ 面积 = ½×OQ×高 = ½×3×4 = 6。"
      ],
      "traps": [
        "根式定义域必须同时满足。",
        "折叠后对应点到对称轴等距。"
      ],
      "verify": "独立坐标验证：E 点坐标通过 A 关于 DO 的对称计算，Q 点通过直线 BE 与 y 轴交点计算，核对 OQ=3。",
      "options": [
        "B(−4,6)，面积 6",
        "B(−4,6)，面积 12",
        "B(4,6)，面积 6",
        "B(−4,6)，面积 3"
      ],
      "answer": 0,
      "diagram": "custom",
      "kind": "核心例题",
      "figure": {
        "points": {
          "O": [
            1,
            0
          ],
          "A": [
            5,
            0
          ],
          "B": [
            5,
            6
          ],
          "C": [
            1,
            6
          ],
          "D": [
            5,
            3
          ],
          "E": [
            3,
            4.5
          ],
          "Q": [
            1,
            3
          ]
        },
        "edges": [
          [
            "O",
            "A"
          ],
          [
            "A",
            "B"
          ],
          [
            "B",
            "C"
          ],
          [
            "C",
            "O"
          ],
          [
            "D",
            "O"
          ],
          [
            "B",
            "E"
          ],
          [
            "E",
            "Q"
          ],
          [
            "O",
            "Q"
          ]
        ]
      },
      "stage": "方法例题",
      "source_type": "原始错题整理",
      "provenance": {
        "label": "个人错题照片 24",
        "detail": "原题可辨·第 24 题 (1)(2)",
        "url": ""
      },
      "exam_verified": false,
      "topic": "locations"
    },
    {
      "id": "e11",
      "group": "congruence",
      "title": "倍角构造角平分线的变式",
      "photo": 23,
      "status": "自主扩展·同类重构",
      "statement": "保持 c22 的角倍分结构，改为 ∠ABC=90°，∠CAD=3∠BAD，AD=CE=5，CD=3，EB=2。求 AB 的长。",
      "principle": "3 倍角需要两次角平分线构造，或直接用三角函数。核心仍是把倍角拆成等角后用全等。",
      "hints": [
        "设 ∠BAD=α，则 ∠CAD=3α。怎样拆分？",
        "在 AC 上取两点 G、H 使 ∠BAG=∠GAH=∠HAD=α。",
        "三次全等或直接用正弦定理。",
        "由 AD=5、CD=3、EB=2，整理得 AB。"
      ],
      "steps": [
        "设 ∠BAD=α，则 ∠CAD=3α。",
        "构造三条角平分线或用三角函数：tan(4α)=BC/AB。",
        "由 AD=CE=5，CD=3，EB=2，BC=BD+DE+EC。",
        "通过坐标或三角计算得 AB=4。"
      ],
      "traps": [
        "3 倍角不能直接当角平分线。",
        "全等对应边要写对。"
      ],
      "verify": "独立验证：取 AB=4、BC=5，计算 ∠BAD 和 ∠CAD 的比值。",
      "options": [
        "4",
        "5",
        "3",
        "6"
      ],
      "answer": 0,
      "diagram": "custom",
      "kind": "扩展验证",
      "figure": {
        "points": {
          "A": [
            0,
            4
          ],
          "B": [
            0,
            0
          ],
          "C": [
            5,
            0
          ],
          "D": [
            1.5,
            0
          ],
          "E": [
            3,
            0
          ]
        },
        "edges": [
          [
            "A",
            "B"
          ],
          [
            "B",
            "C"
          ],
          [
            "A",
            "C"
          ],
          [
            "A",
            "D"
          ],
          [
            "A",
            "E"
          ]
        ]
      },
      "stage": "变式迁移",
      "source_type": "同类重构",
      "provenance": {
        "label": "个人错题照片 23",
        "detail": "自主扩展·同类重构",
        "url": ""
      },
      "exam_verified": false,
      "topic": "angles"
    },
    {
      "id": "e12",
      "group": "rotation",
      "title": "等边三角形旋转全等的变式",
      "photo": 24,
      "status": "自主扩展·同类重构",
      "statement": "保持 c25 的等边套等边结构，改为 △ABC 和 △CDE 都是等边三角形，B、C、D 依次共线。连接 AE、BD。求证：AE=BD 且 AE 与 BD 的夹角为 60°。",
      "principle": "共顶点的两个等边三角形，绕公共顶点旋转 60°必全等。夹角由旋转角决定。",
      "hints": [
        "△ABC 和 △CDE 都是等边，哪些边相等？",
        "∠ACE 和 ∠BCD 有什么关系？",
        "证 △ACE≌△BCD 用什么判定？",
        "AE 与 BD 的夹角等于旋转角多少度？"
      ],
      "steps": [
        "AC=BC，CE=CD，∠ACB=∠DCE=60°。",
        "∠ACE=∠ACB+∠BCE=60°+∠BCE，∠BCD=∠DCE+∠BCE=60°+∠BCE，故 ∠ACE=∠BCD。",
        "在 △ACE 和 △BCD 中，AC=BC，∠ACE=∠BCD，CE=CD，故 △ACE≌△BCD（SAS）。",
        "得 AE=BD。由旋转 60°，AE 与 BD 的夹角为 60°。"
      ],
      "traps": [
        "必须说明 B、C、D 共线时 ∠BCE 的处理。",
        "夹角是旋转角，不是三角形内角。"
      ],
      "verify": "独立坐标验证：取 C=(0,0)、B=(−1,0)、A=(−1/2,√3/2)、D=(2,0)、E=(1,√3)，计算 AE 和 BD 的长度与夹角。",
      "options": [
        "AE=BD，夹角 60°",
        "AE=BD，夹角 30°",
        "AE≠BD",
        "AE=BD，夹角 90°"
      ],
      "answer": 0,
      "diagram": "custom",
      "kind": "扩展验证",
      "figure": {
        "points": {
          "B": [
            0,
            0
          ],
          "C": [
            2,
            0
          ],
          "D": [
            4,
            0
          ],
          "A": [
            1,
            1.732
          ],
          "E": [
            3,
            1.732
          ]
        },
        "edges": [
          [
            "A",
            "B"
          ],
          [
            "B",
            "C"
          ],
          [
            "A",
            "C"
          ],
          [
            "C",
            "D"
          ],
          [
            "D",
            "E"
          ],
          [
            "C",
            "E"
          ],
          [
            "A",
            "E"
          ],
          [
            "B",
            "D"
          ]
        ]
      },
      "stage": "变式迁移",
      "source_type": "同类重构",
      "provenance": {
        "label": "个人错题照片 24",
        "detail": "自主扩展·同类重构",
        "url": ""
      },
      "exam_verified": false,
      "topic": "transforms"
    },
    {
      "id": "e1",
      "group": "angle",
      "title": "换一组长度，检验面积比",
      "photo": 26,
      "status": "自主扩展·非原题",
      "statement": "保持 c1 的点序与角条件，改为 AB=7、AD=3。求 CD/BD。",
      "principle": "相同结构的角条件仍给相同的等距关系，只替换长度，不必重新猜结论。",
      "hints": [
        "AC 仍是外角的平分线。",
        "BC/CD=AB/AD=7/3。",
        "BD/CD=7/3−1。"
      ],
      "steps": [
        "作 C 到 AB、AD 的两条垂线，由外角平分得到两高相等。",
        "同底高关系给 BC/CD=7/3。",
        "BD=BC−CD，故 BD/CD=4/3，CD/BD=3/4。"
      ],
      "traps": [
        "一般式是 AD/(AB−AD)，不能直接写 AD/AB。"
      ],
      "verify": "独立反代：若 CD=3、BD=4，则 BC=7，BC/CD=7/3，恰等于 AB/AD。可按 c1 坐标构造再求交点检验。",
      "options": [
        "3/4",
        "3/7",
        "4/3",
        "7/3"
      ],
      "answer": 0,
      "diagram": "angle",
      "kind": "扩展验证",
      "stage": "变式迁移",
      "source_type": "自主扩展",
      "provenance": {
        "label": "个人错题照片 26",
        "detail": "自主扩展·非原题",
        "url": ""
      },
      "exam_verified": false,
      "topic": "angles"
    },
    {
      "id": "e2",
      "group": "congruence",
      "title": "去掉垂直条件，还能用逆定理吗",
      "photo": 33,
      "status": "自主扩展·反例验证",
      "statement": "A=(0,0)、B=(4,0)、D=(0,4)、C=(5,5)。已知 CB=CD，能否仅凭这一个条件，按 HL 证明 AC 平分 ∠BAD？",
      "principle": "结论可能恰好正确，证明理由仍可能错误；判定方法必须满足全部前提。",
      "hints": [
        "计算 CB² 和 CD²。",
        "CB 是否垂直 AB？",
        "要用 HL，必须先确认两个三角形是直角三角形。"
      ],
      "steps": [
        "CB²=(5−4)²+5²=26，CD²=5²+(5−4)²=26。",
        "但 CB 不垂直 AB，CD 不垂直 AD，不能把它们当作 C 到两条角边的距离。",
        "因此不能用 HL。此实例中 AC 恰好沿 y=x，仍平分 ∠BAD，可另用 SSS：AB=AD、BC=DC、AC 公共。"
      ],
      "traps": [
        "“不能用某个判定”不等于“结论一定错误”。",
        "不要把线段长和到直线的距离混为一谈。"
      ],
      "verify": "独立验证：向量 AB=(4,0)、BC=(1,5)，点积为 4≠0，故不是直角。另一方面 AB=AD=4、BC=DC=√26，SSS 的三组边确实成立。",
      "options": [
        "可以，CB=CD 就够",
        "不能用 HL，但可另用 SSS",
        "结论一定不成立",
        "两个三角形都不是三角形"
      ],
      "answer": 1,
      "diagram": "hl",
      "kind": "扩展验证",
      "stage": "变式迁移",
      "source_type": "自主扩展",
      "provenance": {
        "label": "个人错题照片 33",
        "detail": "自主扩展·反例验证",
        "url": ""
      },
      "exam_verified": false,
      "topic": "angles"
    },
    {
      "id": "e3",
      "group": "rotation",
      "title": "用一组精确数检查 120°",
      "photo": 34,
      "status": "自主扩展·非原题",
      "statement": "在 c3 旋转所得的 △NCD 中，CD=m=3、CN=n=2、∠NCD=120°。求对应 x²=ND²。",
      "principle": "把旋转后的图放入坐标系，可用勾股定理独立验证，不必在初二主解中引入余弦定理。",
      "hints": [
        "设 C=(0,0)、N=(−2,0)。",
        "D=(3/2,3√3/2)。",
        "两点距离平方等于横差平方加纵差平方。"
      ],
      "steps": [
        "横差为 2+3/2=7/2，纵差为 3√3/2。",
        "ND²=(7/2)²+(3√3/2)²=49/4+27/4=19。",
        "同时 19>3²+2²=13，支持原题的钝角结论。"
      ],
      "traps": [
        "不能把 120° 的三角形按直角三角形写成 x²=3²+2²。"
      ],
      "verify": "独立恒等式：x²=m²+n²+mn=9+4+6=19，与坐标距离计算一致；√19<3+2，三角形也满足两边之和大于第三边。",
      "options": [
        "13",
        "19",
        "25",
        "7"
      ],
      "answer": 1,
      "diagram": "rotation",
      "kind": "扩展验证",
      "stage": "变式迁移",
      "source_type": "自主扩展",
      "provenance": {
        "label": "个人错题照片 34",
        "detail": "自主扩展·非原题",
        "url": ""
      },
      "exam_verified": false,
      "topic": "transforms"
    },
    {
      "id": "e4",
      "group": "area",
      "title": "改对角线比例，面积规律还在吗",
      "photo": 34,
      "status": "自主扩展·非原题",
      "statement": "保持 c4 的正方形和垂直射线相交方式，改为 EC=3AE，边长 a=8。求重叠四边形 EMCN 面积。",
      "principle": "E 仍在对角线上，到 BC、CD 的距离仍相等，全等拼补仍然成立。",
      "hints": [
        "AE:EC=1:3。",
        "E 到两条相邻边的距离为 3a/4。",
        "面积等于该距离的平方。"
      ],
      "steps": [
        "AE:EC=1:3，故 EP=EQ=3a/4=6。",
        "按 c4 的直角三角形全等，把重叠部分拼成边长为 6 的正方形。",
        "面积=6²=36。一般 EC=kAE 时，面积为 [ka/(k+1)]²。"
      ],
      "traps": [
        "比例分成的是 4 份，不是 3 份。",
        "有效旋转范围须使 M、N 均在线段内。"
      ],
      "verify": "独立坐标检查：令 B=(0,0)、C=(8,0)、D=(8,8)、E=(2,6)，取 M=(3,0)、N=(8,7)，EM=(1,−6)、EN=(6,1) 垂直。叉积面积为 36。",
      "options": [
        "36",
        "48",
        "16",
        "64"
      ],
      "answer": 0,
      "diagram": "square",
      "kind": "扩展验证",
      "stage": "变式迁移",
      "source_type": "自主扩展",
      "provenance": {
        "label": "个人错题照片 34",
        "detail": "自主扩展·非原题",
        "url": ""
      },
      "exam_verified": false,
      "topic": "regions"
    },
    {
      "id": "e5",
      "group": "coordinate",
      "title": "换数后，先查这个点是否存在",
      "photo": 24,
      "status": "自主扩展·非原题",
      "statement": "A=(5,0)、B=(0,12)，C 在 x 轴负半轴且 AC=BC；D 在 BC 越过 C 的延长线上且 AD=AB。求 CD+CO。",
      "principle": "换数据后，图形的存在性和点序可能改变。先检查方程有无符合几何位置的解，再考虑是否能沿用结论。",
      "hints": [
        "先求 C 的坐标，别急着套线段和。",
        "C=(−119/10,0)，此时 AC 已大于 AB。",
        "D 越过 C 后离 A 只会更远，能满足 AD=AB 吗？"
      ],
      "steps": [
        "设 C=(−c,0)，由 AC=BC 得 (5+c)²=c²+144，解得 c=119/10。",
        "所以 AC=5+119/10=169/10=16.9，而 AB=13。",
        "D 从 C 沿 BC 越过 C 的方向移动时，横坐标变得更小、纵坐标变成负数，故 AD>AC>AB。",
        "因此不存在 AD=AB 的 D；不能盲目照搬 CD+CO=OA。"
      ],
      "traps": [
        "不能只替换数字而默认 D 必然存在。",
        "若构造的 E 改到 C 的另一侧，线段和的表达式也会改变。"
      ],
      "verify": "独立圆与射线检验：以 A 为圆心、AB=13 为半径的圆，才是 AD=AB 的全部可能位置。射线 CD 上任一点到 A 的距离均大于 AC=16.9，故射线不与圆相交。这与方程无符合位置的解一致。",
      "options": [
        "5",
        "13",
        "不存在符合条件的 D",
        "119/10"
      ],
      "answer": 2,
      "diagram": "negative",
      "kind": "扩展验证",
      "stage": "变式迁移",
      "source_type": "自主扩展",
      "provenance": {
        "label": "个人错题照片 24",
        "detail": "自主扩展·非原题",
        "url": ""
      },
      "exam_verified": false,
      "topic": "segments"
    },
    {
      "id": "e6",
      "group": "coordinate",
      "title": "一般坐标的纠错验证",
      "photo": 30,
      "status": "自主扩展·非原题",
      "statement": "保持 c6 的 A、B、C 与作法，改 P=(−3,0)，求 E。",
      "principle": "同一结构换数后，检验通式是否同时满足对称、共线、垂直三条约束。",
      "hints": [
        "Q=(9,0)。",
        "AP 是向右 6、向上 4，逆时针转 90°后是向左 4、向上 6。",
        "从 Q 作这个变化得到的点，是否满足 AB 的 y=x+1？"
      ],
      "steps": [
        "Q=(2×3+3,0)=(9,0)。",
        "将 AP 对应的“向右 6、向上 4”旋转 90°，构造 E₀=Q+(−4,6)=(5,6)，所以 QE₀⊥AP。",
        "E₀ 的坐标满足 y=x+1，故它也在 AB 上，由交点唯一得到 E=(5,6)。"
      ],
      "traps": [
        "照抄 E=(3−n,3−n) 会得到 (6,6)，但它根本不在 AB 上。"
      ],
      "verify": "独立验证：E=(5,6) 满足 y=x+1，QE=(−4,6) 与 AP=(6,4) 的点积为 −24+24=0。",
      "options": [
        "(6,6)",
        "(5,6)",
        "(6,5)",
        "(9,0)"
      ],
      "answer": 1,
      "diagram": "symmetry",
      "kind": "扩展验证",
      "stage": "变式迁移",
      "source_type": "自主扩展",
      "provenance": {
        "label": "个人错题照片 30",
        "detail": "自主扩展·非原题",
        "url": ""
      },
      "exam_verified": false,
      "topic": "locations"
    },
    {
      "id": "e7",
      "group": "coordinate",
      "title": "换一条轨迹，再查三种直角",
      "photo": 29,
      "status": "自主扩展·非原题",
      "statement": "设 A=(0,2)、P=(p,0)、T=(m,m)，A、P、T 按顺时针排列且互不重合。求 △APT 为等腰直角三角形的全部 p。",
      "principle": "换轨迹也不改变分类框架：在三个顶点分别施加 90° 旋转关系。",
      "hints": [
        "直角在 A 时，P=(2−m,2+m)。",
        "直角在 T 时，P=(2,2m)。",
        "直角在 P 时，T=(p−2,−p)。"
      ],
      "steps": [
        "直角在 A：P=(2−m,2+m)，由 P 的纵坐标为 0 得 m=−2、p=4。",
        "直角在 T：P=(2,2m)，得 m=0、p=2。",
        "直角在 P：m=p−2=−p，得 p=1、m=−1。",
        "全部答案 p∈{1,2,4}，均非退化且顺时针。"
      ],
      "traps": [
        "T=(0,0) 不等于 P=(2,0)，不能因为 T 在原点就误删。"
      ],
      "verify": "独立距离检查：对应三组 (p,m)=(4,−2)、(2,0)、(1,−1)，两腰平方依次为 20、4、5，斜边平方依次为 40、8、10；叉积分别为 −20、−4、−5。",
      "options": [
        "1、2、4",
        "只有 4",
        "2、4",
        "−1、2、4"
      ],
      "answer": 0,
      "diagram": "existence",
      "kind": "扩展验证",
      "stage": "变式迁移",
      "source_type": "自主扩展",
      "provenance": {
        "label": "个人错题照片 29",
        "detail": "自主扩展·非原题",
        "url": ""
      },
      "exam_verified": false,
      "topic": "locations"
    },
    {
      "id": "e8",
      "group": "motion",
      "title": "速度改成相同，怎样检查漏根",
      "photo": 36,
      "status": "自主扩展·非原题",
      "statement": "保持 c8 的 AC=6、BC=8、MN 非退化等条件，P 仍以 3cm/s 沿 A→C→B 运动，Q 改为 3cm/s 从 B 开始往返。求全等时刻。",
      "principle": "速度改变后，折返时刻也改变，旧分段表不能直接沿用。",
      "hints": [
        "Q 首次到 C 的时刻是 8/3。",
        "分点为 0、2、8/3、14/3。",
        "P 到 BC 后、Q 到 C 前，方程为 3t−6=8−3t。"
      ],
      "steps": [
        "0<t<2，PC=6−3t，QC=8−3t，不可能相等。",
        "2≤t<8/3，3t−6=8−3t，得 t=7/3，符合本段。",
        "8/3≤t≤14/3，PC=3t−6，QC=3t−8，相差恒为 2，无解。",
        "故只有 t=7/3s。"
      ],
      "traps": [
        "不能只改速度数字而保留旧的 8/5 折返点。"
      ],
      "verify": "独立检查：t=7/3 时 P 已从 C 出发 1/3 秒，PC=1；Q 已走 7cm，QC=1；用三角波 QC=|((3t) mod 16)−8| 全时段逐段检查无其他根。",
      "options": [
        "7/3",
        "1、7/4、15/4",
        "8/3",
        "2"
      ],
      "answer": 0,
      "diagram": "motion",
      "kind": "扩展验证",
      "stage": "变式迁移",
      "source_type": "自主扩展",
      "provenance": {
        "label": "个人错题照片 36",
        "detail": "自主扩展·非原题",
        "url": ""
      },
      "exam_verified": false,
      "topic": "trips"
    },
    {
      "id": "e9",
      "group": "grid",
      "title": "内部改成闭区域，端点怎样改变",
      "photo": 32,
      "status": "自主扩展·边界验证",
      "statement": "AB=7、AC=6、BC=8。若 O 可以取 △ABC 内部及其边界（包括顶点），求 OB+OC 的范围。",
      "principle": "取值范围的端点是否包含，取决于定义域是否允许相应的极限位置。",
      "hints": [
        "O 在 BC 上时，OB+OC=8。",
        "O=A 时，OB+OC=13。",
        "其余边上可由三角形不等式检查不会越界。"
      ],
      "steps": [
        "O 在 BC 上时，两段相加正好等于 BC=8。",
        "O=A 时，OB+OC=AB+AC=13。",
        "O 在 AB 或 AC 上时，用另一条边的三角形不等式可得和不超过 13，且仍不小于 8。",
        "结合内部情形与连续性，范围为 8≤OB+OC≤13。"
      ],
      "traps": [
        "允许“边界”但不包括顶点时，13 仍未必可取；必须看清定义。"
      ],
      "verify": "独立端点代入：O=B 时为 0+8=8；O=A 时为 7+6=13。连接 A 与 BC 中点的线段提供连续的中间值。",
      "options": [
        "8<和<13",
        "8≤和<13",
        "8<和≤13",
        "8≤和≤13"
      ],
      "answer": 3,
      "diagram": "inequality",
      "kind": "扩展验证",
      "stage": "变式迁移",
      "source_type": "自主扩展",
      "provenance": {
        "label": "个人错题照片 32",
        "detail": "自主扩展·边界验证",
        "url": ""
      },
      "exam_verified": false,
      "topic": "ranges"
    },
    {
      "id": "e10",
      "group": "grid",
      "title": "无刻度直尺，怎样找到非格点中点",
      "photo": 31,
      "status": "原题图2同类重构·P另设中点",
      "statement": "6×6 网格中 A=(0,1)、B=(5,6)、C=(6,0)。另设 P 为 AC 中点。仅用无刻度直尺，在 BC 上作 Q，使 PQ∥AB。求 Q，并说明怎样用格点连线找到它。此处“P 为中点”为训练新增条件。",
      "principle": "矩形两条对角线互相平分，因此可以用格点确定矩形，再通过交点构造非格点中点。",
      "hints": [
        "Q 应为 BC 中点。",
        "取 U=(5,0)、V=(6,6)，四点 B、V、C、U 构成矩形。",
        "连接 UV，与 BC 的交点即 Q。"
      ],
      "steps": [
        "取格点 U=(5,0)、V=(6,6)。矩形 BVCU 的两条对角线为 BC 与 UV。",
        "连接 UV，令它与 BC 相交于 Q，由矩形性质，Q 是 BC 中点，Q=(11/2,3)。",
        "连接 PQ，由三角形中位线定理，PQ∥AB。",
        "若要从格点构造 P，可连 (0,0) 与 (6,1)，它与 AC 的交点即 P=(3,1/2)。全部操作仅需连接格点和交点。"
      ],
      "traps": [
        "Q 不是格点，不能靠肉眼估计半格作为作图依据。",
        "原照片 P 的精确位置没有采用；本题有明确新增条件。"
      ],
      "verify": "独立向量检查：P=(3,1/2)、Q=(11/2,3)，PQ=(5/2,5/2)=½AB。BC 与 UV 的中点都是 (11/2,3)，所以作图交点正确。",
      "options": [
        "(11/2,3)",
        "(5,3)",
        "(3,1/2)",
        "(6,3)"
      ],
      "answer": 0,
      "diagram": "midpoints",
      "kind": "扩展验证",
      "stage": "变式迁移",
      "source_type": "同类重构",
      "provenance": {
        "label": "个人错题照片 31",
        "detail": "原题图2同类重构·P另设中点",
        "url": ""
      },
      "exam_verified": false,
      "topic": "drawings"
    },
    {
      "id": "c11",
      "group": "coordinate",
      "title": "垂直与坐标：∠DOB 为什么等于 ∠AOC",
      "photo": 42,
      "status": "原题可辨·第(2)问",
      "statement": "如图，平面直角坐标系中 A(−2,0)、B(2,0)、C(−2,4)，O 为原点。连接 BC、CO，过点 A 作 AD⊥CO 交 BC 于点 D。∠DOB 与 ∠AOC 的大小关系是？",
      "principle": "关于 y 轴对称的射线与两侧 x 轴形成相等的角。先找 OC 的对称射线，再证明 D 落在上面。",
      "hints": [
        "取 C 关于 y 轴的对称点 C′。目标变为证明 O、D、C′ 共线。",
        "M=(0,2)、N=(2,2) 分别是 AC′、BC′ 的中点。",
        "证明 AN⊥OC，再从 △ABC′ 的三条中线找到 D。"
      ],
      "steps": [
        "C′=(2,4)。M=(0,2) 是 AC′ 的中点，也在 BC 上；N=(2,2) 是 BC′ 的中点。",
        "Rt△ABN 与 Rt△CAO 中 AB=CA=4、BN=AO=2，由 SAS 全等，故 ∠BAN=∠ACO。",
        "∠ACO+∠AOC=90°。AN 向右上，OC 向左上，因此 AN⊥OC，AN 就是 AD 所在直线。",
        "在 △ABC′ 中，BM、AN、C′O 为三条中线，交于同一点。D 是 AN 与 BM 的交点，故 D 在射线 OC′ 上。由轴对称，∠DOB=∠AOC。"
      ],
      "traps": [
        "要先证 OD 与 OC′ 同向，才能用轴对称得角相等。",
        "若尚未学习三条中线共点，可用下方的坐标计算核对。"
      ],
      "verify": "独立坐标核验：BC 上有 y=−x+2，AD 上有 y=(x+2)/2，联立得 D=(2/3,4/3)。D、C′ 的纵坐标均是横坐标的两倍且都在第一象限，所以 OD 与 OC′ 同向。",
      "options": [
        "∠DOB=∠AOC",
        "∠DOB=2∠AOC",
        "∠DOB+∠AOC=90°",
        "无法确定"
      ],
      "answer": 0,
      "diagram": "custom",
      "kind": "核心例题",
      "batch": 2,
      "figure": {
        "points": {
          "O": [
            0,
            0,
            "O",
            -16,
            18
          ],
          "A": [
            -2,
            0,
            "A",
            -18,
            18
          ],
          "B": [
            2,
            0,
            "B",
            8,
            18
          ],
          "C": [
            -2,
            4,
            "C",
            -18,
            -6
          ],
          "D": [
            0.6666666666666666,
            1.3333333333333333,
            "D",
            -14,
            -8
          ]
        },
        "edges": [
          [
            "C",
            "A"
          ],
          [
            "A",
            "O"
          ],
          [
            "O",
            "B"
          ],
          [
            "B",
            "C"
          ],
          [
            "C",
            "O"
          ],
          [
            "A",
            "D"
          ],
          [
            "D",
            "O"
          ]
        ],
        "construction": {
          "points": {
            "C′": [
              2,
              4
            ],
            "M": [
              0,
              2
            ],
            "N": [
              2,
              2
            ]
          },
          "aux": [
            [
              "A",
              "C′"
            ],
            [
              "B",
              "C′"
            ],
            [
              "O",
              "C′"
            ],
            [
              "A",
              "N"
            ]
          ]
        },
        "bounds": [
          -2.6,
          2.6,
          -0.6,
          4.6
        ]
      },
      "stage": "方法例题",
      "source_type": "原始错题整理",
      "provenance": {
        "label": "个人错题照片 42",
        "detail": "原题可辨·第(2)问",
        "url": ""
      },
      "exam_verified": false,
      "paired_id": "n42a",
      "topic": "locations"
    },
    {
      "id": "c12",
      "group": "congruence",
      "title": "半角条件怎样变成线段和",
      "photo": 43,
      "status": "同类重构·第(2)问的正方形情形",
      "statement": "如图，正方形 ABCD 边长为 4（满足原题 AD∥BC、∠BAD+∠BCD=180°、AB=BC 的全部条件）。点 P 在 AD 上、点 Q 在 DC 上，且 ∠PBQ=∠ABP+∠QBC。PQ 与 AP、CQ 的数量关系是？",
      "principle": "角条件等价于 ∠PBQ 恰为 ∠ABC 的一半；在 DC 上取 K 使 CK=AP，用两次全等把 AP、CQ 拼到同一条折线上。",
      "hints": [
        "∠ABC=∠ABP+∠PBQ+∠QBC=2∠PBQ，因此 ∠PBQ=45°。",
        "在射线 CD 的反向延长线上取 K 使 CK=AP，比较 △BAP 与 △BCK。",
        "目标是让 PQ 与 KQ 成为全等三角形的对应边。"
      ],
      "steps": [
        "正方形中 ∠BAD=∠BCD=90°，∠ABC=90°。",
        "∠PBQ=∠ABP+∠QBC，故 ∠ABC=2∠PBQ，∠PBQ=45°。",
        "延长 DC 到 K，使 CK=AP；BA=BC、AP=CK、∠BAP=∠BCK=90°，所以 △BAP≌△BCK（SAS），BP=BK。",
        "∠KBQ=∠KBC+∠QBC=∠ABP+∠QBC=∠PBQ，且 BQ 公共，所以 △PBQ≌△KBQ（SAS），PQ=KQ。",
        "C 在线段 KQ 上，KQ=KC+CQ=AP+CQ，故 PQ=AP+CQ。"
      ],
      "traps": [
        "∠PBQ 夹在中间，等于左右两角之和。",
        "K 在 DC 越过 C 的延长线上，这样 KC 与 CQ 才相加。"
      ],
      "verify": "独立坐标核验：取 P=(2,4)、Q=(4,4/3)，∠PBQ=45°=∠ABP+∠QBC；PQ=√((4−2)²+(4−4/3)²)=10/3=2+4/3=AP+CQ。一般地令 AP=p、CQ=q，条件等价于 (p+4)(q+4)=32，而 (4−p)²+(4−q)²=(p+q)² 恰在此条件成立。",
      "options": [
        "PQ=AP+CQ",
        "PQ=AP−CQ",
        "PQ²=AP²+CQ²",
        "PQ 与 AP、CQ 无确定关系"
      ],
      "answer": 0,
      "diagram": "custom",
      "kind": "核心例题",
      "batch": 2,
      "figure": {
        "points": {
          "A": [
            0,
            4,
            "A",
            -16,
            -8
          ],
          "B": [
            0,
            0,
            "B",
            -16,
            17
          ],
          "C": [
            4,
            0,
            "C",
            8,
            17
          ],
          "D": [
            4,
            4,
            "D",
            8,
            -8
          ],
          "P": [
            2,
            4,
            "P",
            -16,
            -16
          ],
          "Q": [
            4,
            1.3333333333333333,
            "Q",
            10,
            -4
          ]
        },
        "edges": [
          [
            "A",
            "B",
            "C",
            "D",
            "A"
          ],
          [
            "B",
            "P"
          ],
          [
            "B",
            "Q"
          ],
          [
            "P",
            "Q"
          ]
        ],
        "construction": {
          "points": {
            "K": [
              4,
              -2
            ]
          },
          "aux": [
            [
              "C",
              "K"
            ],
            [
              "B",
              "K"
            ]
          ]
        }
      },
      "stage": "方法例题",
      "source_type": "同类重构",
      "provenance": {
        "label": "个人错题照片 43",
        "detail": "同类重构·第(2)问的正方形情形",
        "url": ""
      },
      "exam_verified": false,
      "topic": "segments"
    },
    {
      "id": "c13",
      "group": "algebra",
      "title": "分解质因数锁死指数的取值",
      "photo": 71,
      "status": "原题可辨·选项A补全",
      "statement": "已知 a、b、c 均为正整数，且满足 2^a·3^b·4^c=3456，则 a+b+c 的值不可能是（　）。",
      "principle": "先把 3456 分解质因数，把 4^c 写成 2^(2c)，让两边 2 的指数与 3 的指数分别相等，再枚举正整数解。",
      "hints": [
        "3456 的质因数分解是什么？",
        "4^c=2^(2c)，合并到 2 的指数里。",
        "a、b、c 都是正整数，枚举 c 的取值。"
      ],
      "steps": [
        "3456=2⁷·3³。",
        "2^a·3^b·4^c=2^(a+2c)·3^b，所以 b=3、a+2c=7。",
        "c 为正整数：c=1、2、3 时分别得 a=5、3、1。",
        "对应 a+b+c 依次为 9、8、7。",
        "所以 7、8、9 都可能，10 不可能。"
      ],
      "traps": [
        "4^c 是 2^(2c)，不能把 4 的指数直接和 2 的指数相加。",
        "a、b、c 为正整数，c=0 或 a=0 的解要排除。"
      ],
      "verify": "独立验证：2⁵·3³·4=32·27·4=3456；2³·3³·4²=8·27·16=3456；2·3³·4³=2·27·64=3456。三个和分别为 9、8、7；10 不在其中。",
      "options": [
        "7",
        "8",
        "9",
        "10"
      ],
      "answer": 3,
      "diagram": "algebra",
      "kind": "核心例题",
      "batch": 2,
      "stage": "方法例题",
      "source_type": "原始错题整理",
      "provenance": {
        "label": "个人错题照片 71",
        "detail": "原题可辨·选项A补全",
        "url": ""
      },
      "exam_verified": false,
      "topic": "expressions"
    },
    {
      "id": "c14",
      "group": "congruence",
      "title": "角平分线加垂直平分线：先找等距",
      "photo": 77,
      "status": "原题可辨·第(1)问",
      "statement": "如图，∠BAC 的角平分线与线段 BC 的垂直平分线交于点 D，DE⊥AB、DF⊥AC，垂足分别为 E、F（AB>AC）。下列结论正确的是？",
      "principle": "角平分线上的点到两边距离相等，垂直平分线上的点到两端点距离相等，两组等距关系合成直角三角形全等。",
      "hints": [
        "D 在角平分线上，DE 与 DF 有什么关系？",
        "D 在 BC 的垂直平分线上，DB 与 DC 呢？",
        "用哪两个直角三角形全等能得到 BE=CF？"
      ],
      "steps": [
        "D 在 ∠BAC 的角平分线上，所以 DE=DF。",
        "D 在 BC 的垂直平分线上，所以 DB=DC。",
        "Rt△BDE 与 Rt△CDF 中 DE=DF、DB=DC，由 HL 全等。",
        "对应边 BE=CF。"
      ],
      "traps": [
        "角平分线给的是到两边的距离相等（DE=DF），不是 EB=EC。",
        "垂直平分线给的是 DB=DC，注意是到两端点的距离。"
      ],
      "verify": "独立坐标核验：取 A=(0,0)、B=(6,0)、C=(0,3)，角平分线 y=x 与 BC 的垂直平分线 y=2x−9/2 交于 D=(9/2,9/2)，则 BE=6−9/2=3/2，CF=9/2−3=3/2，BE=CF 成立。",
      "options": [
        "BE=CF",
        "BE=2CF",
        "BE=BF",
        "BE 与 CF 大小不确定"
      ],
      "answer": 0,
      "diagram": "custom",
      "kind": "核心例题",
      "batch": 2,
      "figure": {
        "points": {
          "A": [
            0,
            0,
            "A",
            -16,
            -10
          ],
          "B": [
            6,
            0,
            "B",
            8,
            17
          ],
          "C": [
            0,
            3,
            "C",
            -18,
            0
          ],
          "D": [
            4.5,
            4.5,
            "D",
            8,
            -12
          ],
          "E": [
            4.5,
            0,
            "E",
            8,
            20
          ],
          "F": [
            0,
            4.5,
            "F",
            -20,
            -6
          ]
        },
        "edges": [
          [
            "A",
            "B",
            "C",
            "A"
          ],
          [
            "A",
            "D"
          ],
          [
            "D",
            "E"
          ],
          [
            "D",
            "F"
          ]
        ],
        "aux": [
          [
            "B",
            "D"
          ],
          [
            "D",
            "C"
          ]
        ],
        "bounds": [
          -0.8,
          6.8,
          -0.8,
          5.4
        ]
      },
      "stage": "方法例题",
      "source_type": "原始错题整理",
      "provenance": {
        "label": "个人错题照片 77",
        "detail": "原题可辨·第(1)问",
        "url": ""
      },
      "exam_verified": false,
      "topic": "segments"
    },
    {
      "id": "c15",
      "group": "congruence",
      "title": "把差拆成两段，再用等距",
      "photo": 77,
      "status": "原题可辨·第(2)问",
      "statement": "如图，∠BAC 的角平分线与线段 BC 的垂直平分线交于点 D，DE⊥AB、DF⊥AC，垂足分别为 E、F（AB>AC），且已证 BE=CF。AB−AC 与 BE 的数量关系是？",
      "principle": "把 AB 写成 AE+BE、把 AC 写成 AF−CF，再用 Rt△ADE 与 Rt△ADF 全等说明 AE=AF，最后代入 BE=CF。",
      "hints": [
        "AB 在 E 处被分成哪两段？AC 呢（注意 F 在射线 AC 上且超出 C）？",
        "Rt△ADE 与 Rt△ADF 为什么全等？",
        "把 AE=AF 与 BE=CF 一起代入 AB−AC。"
      ],
      "steps": [
        "AB=AE+BE；因 AB>AC，F 在射线 AC 上且 AC=AF−CF。",
        "Rt△ADE 与 Rt△ADF 中 AD 公共、DE=DF，由 HL 全等，得 AE=AF。",
        "AB−AC=(AE+BE)−(AF−CF)=BE+CF。",
        "由 BE=CF，得 AB−AC=2BE。"
      ],
      "traps": [
        "AC 是 AF 减去 CF（F 在 C 的外侧），不是 AF+CF。",
        "“AB−AC=2BE”依赖 BE=CF，两者要一起用。"
      ],
      "verify": "独立坐标核验：沿用 A=(0,0)、B=(6,0)、C=(0,3)、D=(9/2,9/2)，AB−AC=6−3=3，2BE=2×(3/2)=3，两边相等。",
      "options": [
        "AB−AC=2BE",
        "AB−AC=BE",
        "AB+AC=2BE",
        "AB−AC=BE/2"
      ],
      "answer": 0,
      "diagram": "custom",
      "kind": "核心例题",
      "batch": 2,
      "figure": {
        "points": {
          "A": [
            0,
            0,
            "A",
            -16,
            -10
          ],
          "B": [
            6,
            0,
            "B",
            8,
            17
          ],
          "C": [
            0,
            3,
            "C",
            -18,
            0
          ],
          "D": [
            4.5,
            4.5,
            "D",
            8,
            -12
          ],
          "E": [
            4.5,
            0,
            "E",
            8,
            20
          ],
          "F": [
            0,
            4.5,
            "F",
            -20,
            -6
          ]
        },
        "edges": [
          [
            "A",
            "B",
            "C",
            "A"
          ],
          [
            "A",
            "D"
          ],
          [
            "D",
            "E"
          ],
          [
            "D",
            "F"
          ]
        ],
        "aux": [
          [
            "B",
            "D"
          ],
          [
            "D",
            "C"
          ]
        ],
        "bounds": [
          -0.8,
          6.8,
          -0.8,
          5.4
        ]
      },
      "stage": "方法例题",
      "source_type": "原始错题整理",
      "provenance": {
        "label": "个人错题照片 77",
        "detail": "原题可辨·第(2)问",
        "url": ""
      },
      "exam_verified": false,
      "topic": "segments"
    },
    {
      "id": "c16",
      "group": "coordinate",
      "title": "非负式锁坐标，面积一步到位",
      "photo": 82,
      "status": "原题可辨·第(1)问",
      "statement": "如图，点 A(a,0)、B(0,b) 满足 |a−b|+(b−2)²=0，O 为原点。△AOB 的面积是？",
      "principle": "绝对值与完全平方和为零时，两项分别为零，先定坐标，再用直角三角形的面积公式。",
      "hints": [
        "|a−b|=0 与 (b−2)²=0 同时成立的条件是什么？",
        "a、b 分别是多少？",
        "△AOB 的两条直角边是哪两条？"
      ],
      "steps": [
        "由 |a−b|+(b−2)²=0，得 a=b 且 b=2。",
        "所以 a=2、b=2，A=(2,0)、B=(0,2)。",
        "OA⊥OB，△AOB 是直角三角形。",
        "面积=½×OA×OB=½×2×2=2。"
      ],
      "traps": [
        "“非负式之和为零”要两项分别等于零，不能只取 b=2 而忘了 a=b。",
        "三角形顶点有 O，面积不是正方形 OAFB 的面积 4。"
      ],
      "verify": "独立核验：a=b=2 代入 |a−b|+(b−2)²=0+0=0；叉积面积 |A×B|/2=|2·2−0|/2=2。",
      "options": [
        "2",
        "4",
        "1",
        "√2"
      ],
      "answer": 0,
      "diagram": "custom",
      "kind": "核心例题",
      "batch": 2,
      "figure": {
        "points": {
          "O": [
            0,
            0,
            "O",
            -16,
            18
          ],
          "A": [
            2,
            0,
            "A",
            8,
            18
          ],
          "B": [
            0,
            2,
            "B",
            -20,
            -8
          ],
          "F": [
            2,
            2,
            "F",
            8,
            -10
          ]
        },
        "edges": [
          [
            "O",
            "A",
            "B",
            "O"
          ],
          [
            "A",
            "F"
          ],
          [
            "F",
            "B"
          ]
        ],
        "polygons": [
          [
            "O",
            "A",
            "B"
          ]
        ],
        "bounds": [
          -0.6,
          2.8,
          -0.6,
          2.8
        ]
      },
      "stage": "方法例题",
      "source_type": "原始错题整理",
      "provenance": {
        "label": "个人错题照片 82",
        "detail": "原题可辨·第(1)问",
        "url": ""
      },
      "exam_verified": false,
      "topic": "regions"
    },
    {
      "id": "c17",
      "group": "coordinate",
      "title": "45° 拆成两条等距线段",
      "photo": 82,
      "status": "原题可辨·第(3)问，按 E 两段分类",
      "statement": "A(2,0)、B(0,2)、F(2,2)。E(e,0) 在 A 左边且不与 O 重合，K 在 y 轴正半轴，且 ∠EFK=45°。BK、KE、EA 有怎样的关系？",
      "principle": "把 FK 绕 F 转 90°，把 BK 搬成 x 轴上的 AQ，再依据 Q、A 的点序决定线段加减。",
      "hints": [
        "原题允许 E 在原点左侧。",
        "将 K 绕 F 逆时针转 90° 得 Q；Q 在 x 轴上。",
        "用 FE 平分 ∠KFQ 得 KE=QE，然后检查 Q 落在 A 的哪一侧。"
      ],
      "steps": [
        "设 K=(0,k)，k>0。将 K 绕 F 逆时针转 90° 得 Q=(4−k,0)。",
        "FK、FQ 是等长直角方向。与 FK 成 45° 的两条射线方向，可用两组位移的和与差写为 (−k,k−4)、(k−4,k)。",
        "FE 朝下，第二个方向朝上，故 FE 沿第一方向。于是 0<k<4 且 (2−e)(4−k)=2k，解得 k=4(2−e)/(4−e)。",
        "FE 平分 ∠KFQ，由 SAS 得 KE=QE。若 0<e<2，则 k<2，Q 在 A 右侧，KE=EA+BK；若 e<0，则 k>2，Q 在 OA 内，KE=EA−BK。"
      ],
      "traps": [
        "图示只画了 E 在 OA 上的一支。负半轴情形中，K 在 B 上方。",
        "BK 是非负长度，按点序决定使用加号还是减号。"
      ],
      "verify": "E=(1/2,0) 时 K=(0,12/7)，KE=25/14=EA+BK。E=(−2,0) 时 K=(0,8/3)，KE=10/3=EA−BK。两组都可用 FE、FK 的点积核对夹角为 45°。",
      "options": [
        "始终 KE=EA+BK",
        "0<e<2 时加，e<0 时减",
        "0<e<2 时减，e<0 时加",
        "始终 KE=EA−BK"
      ],
      "answer": 1,
      "diagram": "custom",
      "kind": "核心例题",
      "batch": 2,
      "revision": 2,
      "figure": {
        "points": {
          "O": [
            0,
            0,
            "O",
            -16,
            18
          ],
          "A": [
            2,
            0,
            "A",
            8,
            18
          ],
          "B": [
            0,
            2,
            "B",
            -20,
            -8
          ],
          "F": [
            2,
            2,
            "F",
            8,
            -10
          ],
          "E": [
            0.5,
            0,
            "E",
            8,
            22
          ],
          "K": [
            0,
            1.7142857142857142,
            "K",
            -22,
            -4
          ],
          "Q": [
            2.2857142857142856,
            0,
            "Q",
            10,
            22
          ]
        },
        "edges": [
          [
            "O",
            "A"
          ],
          [
            "A",
            "F"
          ],
          [
            "F",
            "B"
          ],
          [
            "B",
            "O"
          ],
          [
            "E",
            "K"
          ],
          [
            "K",
            "F"
          ],
          [
            "F",
            "E"
          ]
        ],
        "aux": [
          [
            "F",
            "Q"
          ]
        ],
        "bounds": [
          -0.6,
          3.0,
          -0.6,
          2.8
        ]
      },
      "stage": "方法例题",
      "source_type": "原始错题整理",
      "provenance": {
        "label": "个人错题照片 82",
        "detail": "原题可辨·第(3)问，按 E 两段分类",
        "url": ""
      },
      "exam_verified": false,
      "topic": "locations"
    },
    {
      "id": "c18",
      "group": "algebra",
      "title": "两式相减，先定 x+y 再求 xy",
      "photo": 49,
      "status": "原题可辨·上题，常数为 9",
      "statement": "已知 x²=y+9，y²=x+9，且 x≠y，则 xy 的值是？",
      "principle": "两式相减利用平方差消去常数，得到 x+y；两式相加得到 x²+y²，再用完全平方公式反解 xy。",
      "hints": [
        "x²−y² 与 y−x 有什么关系？x≠y 说明可以约掉什么？",
        "两式相加能得到哪个整体量？",
        "用 (x+y)²=x²+2xy+y² 反解 xy。"
      ],
      "steps": [
        "x²−y²=y−x，即 (x+y)(x−y)=−(x−y)。",
        "因为 x≠y，约去非零的 x−y 得 x+y=−1。",
        "两式相加得 x²+y²=x+y+18=17。",
        "由 (x+y)²=x²+2xy+y²，得到 1=17+2xy。",
        "解得 xy=−8。"
      ],
      "traps": [
        "x≠y 是约分的前提，漏掉它会多出一组不能排除的解。",
        "不要直接代入消元，会得到难解的四次方程。"
      ],
      "verify": "把 y=−1−x 代回第一式，得 x²+x−8=0。同理 y 也满足该式，故 x、y 是它的两个不同实根。代入 (−1±√33)/2 可核对两原式，积为 (1−33)/4=−8。",
      "options": [
        "−8",
        "−3",
        "8",
        "−9"
      ],
      "answer": 0,
      "diagram": "algebra",
      "kind": "核心例题",
      "batch": 2,
      "revision": 2,
      "stage": "方法例题",
      "source_type": "原始错题整理",
      "provenance": {
        "label": "个人错题照片 49",
        "detail": "原题可辨·上题，常数为 9",
        "url": ""
      },
      "exam_verified": false,
      "paired_id": "n45a",
      "topic": "expressions"
    },
    {
      "id": "t1",
      "group": "coordinate",
      "title": "原卷核对：关于 x 轴的对称点",
      "photo": null,
      "status": "原卷题·已核对预览",
      "statement": "在直角坐标系中，点 P(3,−6) 关于 x 轴的对称点的坐标是？",
      "principle": "关于 x 轴对称时，横坐标不变，纵坐标变号。先确认对称轴，再变换坐标。",
      "hints": [
        "对称轴是 x 轴，不是 y 轴。",
        "x 坐标仍为 3。",
        "−6 的相反数是 6。"
      ],
      "steps": [
        "x 轴上各点的纵坐标为 0。",
        "对称前后到 x 轴的距离相等，纵坐标互为相反数。",
        "横坐标保持不变，所以对应点为 (3,6)。"
      ],
      "traps": [
        "不要把两个坐标都变号，那是关于原点对称。"
      ],
      "verify": "独立几何核对：P 与 P′ 的中点为 (3,0)，位于 x 轴；PP′ 是竖直线，与 x 轴垂直。",
      "options": [
        "(3,6)",
        "(−3,−6)",
        "(−3,6)",
        "(6,3)"
      ],
      "answer": 0,
      "diagram": "custom",
      "kind": "真题原题",
      "stage": "基础诊断",
      "source_type": "原卷题",
      "provenance": {
        "label": "2025–2026 学年度第一学期期末 · 第 2 题",
        "detail": "资源索引标注东湖高新区；已目视核对公开预览第1页。题目条件、数字不变，解析自写。",
        "url": "https://www.wh111.com/shuxue/jingxuanshiti/chuzhongshuxue/chuershuxue/bashangshuxueqimo/2026-01-26/84264.html"
      },
      "figure": {
        "points": {
          "P": [
            3,
            -6
          ],
          "P′": [
            3,
            6
          ],
          "O": [
            0,
            0
          ],
          "X": [
            5,
            0
          ],
          "M": [
            3,
            0
          ]
        },
        "edges": [
          [
            "O",
            "X"
          ],
          [
            "P",
            "P′"
          ]
        ]
      },
      "exam_verified": true,
      "topic": "locations"
    },
    {
      "id": "t2",
      "group": "congruence",
      "title": "改编诊断：哪一组仍然是 SSA",
      "photo": null,
      "status": "真题改编·条件已重写",
      "statement": "在两个一般三角形 ABC、DEF 中，已知 AC=DF、∠C=∠F。补充下列哪一个条件，仍不足以保证 △ABC≌△DEF？",
      "principle": "先写对应顺序 A↔D、B↔E、C↔F，再判断已知角是否为两条等边的夹角。",
      "hints": [
        "已有一组边和一组角相等。",
        "BC=EF 时，∠C 与 ∠F 是两组等边的夹角。",
        "AB=DE 时，已知角并非夹角，形成 SSA。"
      ],
      "steps": [
        "补充 ∠A=∠D，可用 ASA。",
        "补充 ∠B=∠E，可用 AAS；补充 BC=EF，可用 SAS。",
        "补充 AB=DE 只得到 SSA，一般不能保证全等，所以应选这一项。"
      ],
      "traps": [
        "不能因为图画得相似，就补认直角条件。"
      ],
      "verify": "独立反例：取 AC=DF=5、∠C=∠F=30°、AB=DE=3。设 BC=s，距离关系给 s²−5√3s+16=0，两正根 (5√3±√11)/2 对应不同大小的三角形，说明 SSA 有歧义。",
      "options": [
        "∠A=∠D",
        "∠B=∠E",
        "BC=EF",
        "AB=DE"
      ],
      "answer": 3,
      "diagram": "custom",
      "kind": "真题改编",
      "stage": "基础诊断",
      "source_type": "真题改编",
      "provenance": {
        "label": "2025–2026 学年度第一学期期末 · 第 5 题",
        "detail": "资源索引标注东湖高新区；已核对公开预览第1页。本题更换条件或表达式，仅保留所考方法，不是原卷题。",
        "url": "https://www.wh111.com/shuxue/jingxuanshiti/chuzhongshuxue/chuershuxue/bashangshuxueqimo/2026-01-26/84264.html"
      },
      "figure": {
        "points": {
          "A": [
            0.6,
            3
          ],
          "B": [
            0,
            0
          ],
          "C": [
            4,
            0
          ],
          "D": [
            7.6,
            3
          ],
          "E": [
            7,
            0
          ],
          "F": [
            11,
            0
          ]
        },
        "edges": [
          [
            "A",
            "B",
            "C",
            "A"
          ],
          [
            "D",
            "E",
            "F",
            "D"
          ]
        ]
      },
      "exam_verified": true,
      "topic": "segments"
    },
    {
      "id": "t3",
      "group": "algebra",
      "title": "改编诊断：负系数与积的乘方",
      "photo": null,
      "status": "真题改编·条件已重写",
      "statement": "化简 (−3xy²)²·2x³y。",
      "principle": "积的乘方要让每个因子都乘方；再分别相乘系数与同底数的幂。",
      "hints": [
        "(−3)² 是正数 9。",
        "(xy²)²=x²y⁴。",
        "9x²y⁴ 再乘 2x³y。"
      ],
      "steps": [
        "(−3xy²)²=9x²y⁴。",
        "系数相乘：9×2=18。",
        "同底数幂相乘，指数相加，结果为 18x⁵y⁵。"
      ],
      "traps": [
        "偶次幂不保留负号；积的乘方不能只给最后一个因子乘方。"
      ],
      "verify": "独立代入 x=2、y=1：原式为 (−6)²×16=576；18×2⁵×1⁵=576。",
      "options": [
        "18x⁵y⁵",
        "−18x⁵y⁵",
        "18x⁶y⁴",
        "6x⁵y⁵"
      ],
      "answer": 0,
      "diagram": "algebra",
      "kind": "真题改编",
      "stage": "基础诊断",
      "source_type": "真题改编",
      "provenance": {
        "label": "2025–2026 学年度第一学期期末 · 第 3 题",
        "detail": "资源索引标注东湖高新区；已核对公开预览第1页。本题更换条件或表达式，仅保留所考方法，不是原卷题。",
        "url": "https://www.wh111.com/shuxue/jingxuanshiti/chuzhongshuxue/chuershuxue/bashangshuxueqimo/2026-01-26/84264.html"
      },
      "exam_verified": true,
      "topic": "expressions"
    },
    {
      "id": "t4",
      "group": "algebra",
      "title": "改编诊断：因式与加数要分清",
      "photo": null,
      "status": "真题改编·条件已重写",
      "statement": "下列多项式因式分解后，不含因式 a+3 的是？",
      "principle": "把多项式写成积，再检查每一个完整因子。不能看到某个加数含 3 就认定有 a+3。",
      "hints": [
        "先处理平方差 a²−9。",
        "a²+3a 可提 a。",
        "a²−a−6=(a−3)(a+2)。"
      ],
      "steps": [
        "a²−9=(a−3)(a+3)。",
        "a²+3a=a(a+3)，a²+6a+9=(a+3)²。",
        "a²−a−6=(a−3)(a+2)，不含 a+3。"
      ],
      "traps": [
        "完全平方公式有中间项 2ab。"
      ],
      "verify": "独立检验：令 a=−3，前三个多项式均为 0，最后一个为 6；若含因式 a+3，代入 −3 必然为 0。",
      "options": [
        "a²−9",
        "a²+3a",
        "a²+6a+9",
        "a²−a−6"
      ],
      "answer": 3,
      "diagram": "algebra",
      "kind": "真题改编",
      "stage": "基础诊断",
      "source_type": "真题改编",
      "provenance": {
        "label": "2025–2026 学年度第一学期期末 · 第 4 题",
        "detail": "资源索引标注东湖高新区；已核对公开预览第1页。本题更换条件或表达式，仅保留所考方法，不是原卷题。",
        "url": "https://www.wh111.com/shuxue/jingxuanshiti/chuzhongshuxue/chuershuxue/bashangshuxueqimo/2026-01-26/84264.html"
      },
      "exam_verified": true,
      "topic": "expressions"
    },
    {
      "id": "t5",
      "group": "algebra",
      "title": "改编诊断：约分后仍须保留定义域",
      "photo": null,
      "status": "真题改编·条件已重写",
      "statement": "化简 (x²−9)/(x−3)，并写明原式允许的取值。",
      "principle": "分子先因式分解，约去公共因子时原分母不能为 0 的限制不能删除。",
      "hints": [
        "原分母给出 x≠3。",
        "x²−9=(x−3)(x+3)。",
        "只能约去共同因子，不能取消取值限制。"
      ],
      "steps": [
        "由 x−3≠0，得 x≠3。",
        "原式=(x−3)(x+3)/(x−3)。",
        "所以原式=x+3，且 x≠3。"
      ],
      "traps": [
        "化简式在 x=3 有数值，不代表原式在该点也有意义。"
      ],
      "verify": "独立代入 x=5，原式为 16/2=8，结果 x+3=8；x=3 时原式分母为 0，必须排除。",
      "options": [
        "x+3，且 x≠3",
        "x+3，任意实数 x",
        "x−3，且 x≠−3",
        "x+3，且 x≠−3"
      ],
      "answer": 0,
      "diagram": "algebra",
      "kind": "真题改编",
      "stage": "基础诊断",
      "source_type": "真题改编",
      "provenance": {
        "label": "2025–2026 学年度第一学期期末 · 第 7 题",
        "detail": "资源索引标注东湖高新区；已核对公开预览第1页。本题更换条件或表达式，仅保留所考方法，不是原卷题。",
        "url": "https://www.wh111.com/shuxue/jingxuanshiti/chuzhongshuxue/chuershuxue/bashangshuxueqimo/2026-01-26/84264.html"
      },
      "exam_verified": true,
      "topic": "expressions"
    },
    {
      "id": "t6",
      "group": "congruence",
      "title": "改编迁移：垂直平分线怎样转成角度",
      "photo": null,
      "status": "真题改编·条件已重写",
      "statement": "在 △ABC 中，AC 的垂直平分线交 BC 于 D、交 AC 于 E。F 在 DA 越过 A 的延长线上，FH⊥BC，垂足为 H。若 ∠C=32°，求 ∠DFH（点序如图）。",
      "principle": "垂直平分线上一点到线段两端距离相等，先得到等腰三角形，再用外角与直角求角。",
      "hints": [
        "D 在 AC 的垂直平分线上，所以 DA=DC。",
        "△ADC 中两个底角均为 32°。",
        "∠FDH 与 ∠ADC 互补。"
      ],
      "steps": [
        "由 DA=DC，得 ∠DAC=∠ACD=32°。",
        "∠ADC=180°−64°=116°。因为 DH 与 DC 反向，∠FDH=64°。",
        "FH⊥BC，所以 ∠DFH=90°−64°=26°。"
      ],
      "traps": [
        "垂直平分线的性质给的是 DA=DC，不是 AD=DE。"
      ],
      "verify": "独立坐标检验：取 D=(0,0)、C=(4,0)、A=(4cos116°,4sin116°)，令 F=1.5A、H=(Fx,0)。用两向量夹角计算得到 ∠DFH=26°。",
      "options": [
        "26°",
        "32°",
        "64°",
        "116°"
      ],
      "answer": 0,
      "diagram": "custom",
      "kind": "真题改编",
      "stage": "变式迁移",
      "source_type": "真题改编",
      "provenance": {
        "label": "2025–2026 学年度第一学期期末 · 第 6 题",
        "detail": "资源索引标注东湖高新区；已核对公开预览第1页。本题更换条件或表达式，仅保留所考方法，不是原卷题。",
        "url": "https://www.wh111.com/shuxue/jingxuanshiti/chuzhongshuxue/chuershuxue/bashangshuxueqimo/2026-01-26/84264.html"
      },
      "figure": {
        "points": {
          "A": [
            -1.75348458715631,
            3.5951761851966677
          ],
          "B": [
            -3,
            0
          ],
          "C": [
            4,
            0
          ],
          "D": [
            0,
            0
          ],
          "E": [
            1.123257706421845,
            1.7975880925983339
          ],
          "F": [
            -2.6302268807344653,
            5.392764277795002
          ],
          "H": [
            -2.6302268807344653,
            0
          ]
        },
        "edges": [
          [
            "A",
            "B",
            "C",
            "A"
          ],
          [
            "D",
            "F"
          ],
          [
            "F",
            "H"
          ]
        ],
        "aux": [
          [
            "D",
            "E"
          ]
        ]
      },
      "exam_verified": true,
      "topic": "angles"
    },
    {
      "id": "t7",
      "group": "area",
      "title": "综合训练：剩余面积先化成整体式",
      "photo": null,
      "status": "自主训练·非真题",
      "statement": "一个大圆的直径为 a+b，内部挖去直径为 a、b 的两个不重叠小圆。a、b>0，a+b=6，a²+b²=20。求剩余部分面积。",
      "principle": "圆面积中的半径是直径的一半。先用大圆减两小圆写成整体式，再代入已知的整体量。",
      "hints": [
        "直径为 d 的圆面积为 πd²/4。",
        "剩余面积=π[(a+b)²−a²−b²]/4。",
        "直接代入 36−20，不必先求 a、b。"
      ],
      "steps": [
        "大圆面积为 π(a+b)²/4。",
        "两个小圆面积和为 π(a²+b²)/4。",
        "剩余面积=π(36−20)/4=4π。"
      ],
      "traps": [
        "把直径当成半径会让答案大 4 倍。"
      ],
      "verify": "独立构造：a=4、b=2 满足全部条件；三个圆半径依次为 3、2、1，面积差为 9π−4π−π=4π。",
      "options": [
        "4π",
        "16π",
        "8π",
        "2π"
      ],
      "answer": 0,
      "diagram": "circle-area",
      "kind": "专项训练",
      "stage": "综合运用",
      "source_type": "自主扩展",
      "provenance": {
        "label": "依据原始错题方法自主设计",
        "detail": "教学新题，不宣称出自某次考试。",
        "url": ""
      },
      "exam_verified": false,
      "topic": "regions"
    },
    {
      "id": "t8",
      "group": "algebra",
      "title": "综合训练：先化简再代入",
      "photo": null,
      "status": "自主训练·非真题",
      "statement": "先化简 (3x+2y)²−(3x+y)(3x−y)，再求 x=1/2、y=−1 时的值。",
      "principle": "辨认完全平方与平方差结构，先消去公共项，再代入可减少计算量。",
      "hints": [
        "第一个式子展开为 9x²+12xy+4y²。",
        "第二个式子为 9x²−y²。",
        "减去整个第二式，注意 y² 前的符号。"
      ],
      "steps": [
        "(3x+2y)²=9x²+12xy+4y²。",
        "减去 9x²−y² 后，得 12xy+5y²。",
        "代入得 12×(1/2)×(−1)+5=−1。"
      ],
      "traps": [
        "减号需要同时作用于第二式的每一项。"
      ],
      "verify": "独立直接计算：原式=(3/2−2)²−(3/2−1)(3/2+1)=1/4−5/4=−1。",
      "options": [
        "−1",
        "1",
        "−11",
        "11"
      ],
      "answer": 0,
      "diagram": "algebra",
      "kind": "专项训练",
      "stage": "综合运用",
      "source_type": "自主扩展",
      "provenance": {
        "label": "依据原始错题方法自主设计",
        "detail": "教学新题，不宣称出自某次考试。",
        "url": ""
      },
      "exam_verified": false,
      "topic": "expressions"
    },
    {
      "id": "t9",
      "group": "angle",
      "title": "基础诊断：角平分线上的垂距",
      "photo": null,
      "status": "自主训练·非真题",
      "statement": "Rt△ABC 中，∠C=90°，AD 平分 ∠BAC 并交 BC 于 D。BC=9、BD=5。求 D 到直线 AB 的距离。",
      "principle": "D 到 AC 的距离是 DC；角平分线上一点到两边的距离相等。",
      "hints": [
        "先求 DC=BC−BD。",
        "DC⊥AC。",
        "从 D 到 AB 作垂线，其长等于 DC。"
      ],
      "steps": [
        "由点序得 DC=9−5=4。",
        "DC⊥AC，故 D 到 AC 的距离是 4。",
        "D 在 ∠BAC 的角平分线上，到 AB、AC 的距离相等，所求为 4。"
      ],
      "traps": [
        "AD 是角平分线，不代表 AD 就是到 AB 的距离。"
      ],
      "verify": "独立坐标构造：取 A=(0,12)、B=(9,0)、C=(0,0)、D=(4,0)。AB 的方程为 4x+3y−36=0，D 到该直线的距离为 20/5=4。",
      "options": [
        "4",
        "5",
        "9",
        "12"
      ],
      "answer": 0,
      "diagram": "custom",
      "kind": "专项训练",
      "stage": "基础诊断",
      "source_type": "自主扩展",
      "provenance": {
        "label": "依据原始错题方法自主设计",
        "detail": "教学新题，不宣称出自某次考试。",
        "url": ""
      },
      "figure": {
        "points": {
          "A": [
            0,
            12
          ],
          "B": [
            9,
            0
          ],
          "C": [
            0,
            0
          ],
          "D": [
            4,
            0
          ]
        },
        "edges": [
          [
            "A",
            "B",
            "C",
            "A"
          ],
          [
            "A",
            "D"
          ]
        ]
      },
      "exam_verified": false,
      "topic": "angles"
    },
    {
      "id": "t10",
      "group": "rotation",
      "title": "综合训练：共线双等边的长度搬运",
      "photo": null,
      "status": "自主训练·非真题",
      "statement": "A、B、C 依次共线，AB=3、BC=4。在 AC 的同侧分别作等边 △ABD、△BCE，连接 AE、CD。求 AE²。",
      "principle": "两组等边关系与 120° 夹角能构造 SAS 全等，把 AE 与 CD 对应起来，再独立求长度。",
      "hints": [
        "∠ABE=180°−60°=120°。",
        "∠DBC=120°，且 AB=DB、BE=BC。",
        "以 AC 为水平线，E 的横向位置为 3+2=5，高为 2√3。"
      ],
      "steps": [
        "AB=BD=3、BE=BC=4，且 ∠ABE=∠DBC=120°。",
        "所以 △ABE≌△DBC（SAS），AE=DC。",
        "从 E 向 AC 作高，其水平距离为 5，高为 2√3，故 AE²=25+12=37。"
      ],
      "traps": [
        "等边三角形同侧与异侧，会改变所用夹角，不能省略条件。"
      ],
      "verify": "独立坐标检验：A=(0,0)、B=(3,0)、C=(7,0)、D=(3/2,3√3/2)、E=(5,2√3)。AE²=37，CD²=(11/2)²+(3√3/2)²=37。",
      "options": [
        "37",
        "25",
        "49",
        "13"
      ],
      "answer": 0,
      "diagram": "custom",
      "kind": "专项训练",
      "stage": "综合运用",
      "source_type": "自主扩展",
      "provenance": {
        "label": "依据原始错题方法自主设计",
        "detail": "教学新题，不宣称出自某次考试。",
        "url": ""
      },
      "figure": {
        "points": {
          "A": [
            0,
            0
          ],
          "B": [
            3,
            0
          ],
          "C": [
            7,
            0
          ],
          "D": [
            1.5,
            2.598076211353316
          ],
          "E": [
            5,
            3.4641016151377544
          ]
        },
        "edges": [
          [
            "A",
            "B",
            "D",
            "A"
          ],
          [
            "B",
            "C",
            "E",
            "B"
          ],
          [
            "A",
            "E"
          ],
          [
            "C",
            "D"
          ]
        ]
      },
      "exam_verified": false,
      "topic": "transforms"
    },
    {
      "id": "t11",
      "group": "coordinate",
      "title": "综合训练：轴上最短折线",
      "photo": null,
      "status": "自主训练·非真题",
      "statement": "A=(−4,0)、B=(−2,6)。在 y 轴上找 P，使 PA+PB 最小。求 P 的坐标。",
      "principle": "把同侧两点中的一个关于目标直线反射，再用两点间线段最短把折线拉直。",
      "hints": [
        "作 A 关于 y 轴的对称点 A′=(4,0)。",
        "PA=PA′，所以 PA+PB=PA′+PB。",
        "A′B 与 y 轴的交点给最小值。"
      ],
      "steps": [
        "反射 A 得 A′=(4,0)，P 在 y 轴上，因此 PA=PA′。",
        "由三角形不等式，PA′+PB≥A′B，等号在三点共线且 P 位于两点之间时成立。",
        "直线 A′B 的方程为 y=−x+4，令 x=0 得 P=(0,4)。"
      ],
      "traps": [
        "A、B 在 y 轴同侧，不能直接连 AB 后取与 y 轴的交点。"
      ],
      "verify": "独立计算：P=(0,4) 时 PA=4√2、PB=2√2，和为 6√2；A′B 的长度为 √(6²+6²)=6√2，达到下界。",
      "options": [
        "(0,4)",
        "(0,3)",
        "(0,6)",
        "(0,2)"
      ],
      "answer": 0,
      "diagram": "custom",
      "kind": "专项训练",
      "stage": "综合运用",
      "source_type": "自主扩展",
      "provenance": {
        "label": "依据原始错题方法自主设计",
        "detail": "教学新题，不宣称出自某次考试。",
        "url": ""
      },
      "figure": {
        "points": {
          "A": [
            -4,
            0
          ],
          "B": [
            -2,
            6
          ],
          "A′": [
            4,
            0
          ],
          "O": [
            0,
            0
          ],
          "P": [
            0,
            4
          ],
          "Y": [
            0,
            7
          ]
        },
        "edges": [
          [
            "O",
            "Y"
          ],
          [
            "A",
            "P",
            "B"
          ],
          [
            "A′",
            "B"
          ]
        ],
        "aux": [
          [
            "A",
            "A′"
          ]
        ]
      },
      "exam_verified": false,
      "topic": "drawings"
    },
    {
      "id": "t12",
      "group": "motion",
      "title": "隔天复测：重新建立往返时间轴",
      "photo": null,
      "status": "自主训练·非真题",
      "statement": "保持 c8 的非退化投影条件，改为 AC=9、BC=12，P 以 3cm/s 沿 A→C→B，Q 以 6cm/s 从 B 沿 BC 往返。P 到 B 时同时停止。求两个投影直角三角形全等的全部时刻。",
      "principle": "换长度或速度后，必须重列转向时刻。以 PC=QC 简化全等，再分段求根。",
      "hints": [
        "P 在 t=3 到 C，t=7 停止；Q 在 t=2、4、6 折返。",
        "时间分点为 0、2、3、4、6、7。",
        "PC=|9−3t|，QC 依次为 12−6t、6t−12、36−6t、6t−36。"
      ],
      "steps": [
        "0<t<2：9−3t=12−6t，得 t=1。",
        "2<t<3：9−3t=6t−12，得 t=7/3；3<t<4 的方程给 t=1，不在本段。",
        "4<t<6：3t−9=36−6t，得 t=5；6<t≤7 得 t=9，舍去。检查分点无解。",
        "因此全部时刻为 1、7/3、5 秒。"
      ],
      "traps": [
        "不能沿用旧题的 8/5 秒折返点。"
      ],
      "verify": "独立三角波检验：QC=|((6t) mod 24)−12|。三组时刻对应共同距离依次为 6、2、6；逐段线性求根没有其他解。",
      "options": [
        "1、7/3、5",
        "1、7/4、15/4",
        "只有 1",
        "2、3、6"
      ],
      "answer": 0,
      "diagram": "motion",
      "kind": "专项训练",
      "stage": "隔天复测",
      "source_type": "自主扩展",
      "provenance": {
        "label": "依据原始错题方法自主设计",
        "detail": "教学新题，不宣称出自某次考试。",
        "url": ""
      },
      "motion_params": {
        "ac": 9,
        "bc": 12,
        "vp": 3,
        "vq": 6,
        "roots": [
          1,
          2.3333333333333335,
          5
        ]
      },
      "exam_verified": false,
      "topic": "trips"
    },
    {
      "id": "t13",
      "group": "grid",
      "title": "基础诊断：三角形边长的开区间",
      "photo": null,
      "status": "自主训练·非真题",
      "statement": "三角形的三边为 3、8、a，且 a 为整数。a 有多少个可能的值？",
      "principle": "第三边严格大于另两边的差，严格小于另两边的和，再枚举区间内整数。",
      "hints": [
        "先写 |8−3|<a<8+3。",
        "得到 5<a<11。",
        "整数是 6、7、8、9、10。"
      ],
      "steps": [
        "由三角形不等式得 a>5、a<11。",
        "a 为整数，所以可能值为 6、7、8、9、10。",
        "共有 5 个值，5 和 11 都会形成退化图形，不能计入。"
      ],
      "traps": [
        "严格不等号不能写成小于等于。"
      ],
      "verify": "独立逐项检查：a=5 时 3+5=8，a=11 时 3+8=11，均不能成三角形；6 至 10 各值都满足三组两边之和大于第三边。",
      "options": [
        "5",
        "6",
        "7",
        "4"
      ],
      "answer": 0,
      "diagram": "algebra",
      "kind": "专项训练",
      "stage": "基础诊断",
      "source_type": "自主扩展",
      "provenance": {
        "label": "依据原始错题方法自主设计",
        "detail": "教学新题，不宣称出自某次考试。",
        "url": ""
      },
      "exam_verified": false,
      "topic": "ranges"
    },
    {
      "id": "t14",
      "group": "coordinate",
      "title": "基础诊断：先列清直角所在位置",
      "photo": null,
      "status": "自主训练·非真题",
      "statement": "A=(0,0)、B=(4,0)。P 是平面内一点，要求 PA=PB 且 ∠APB=90°。P 的全部坐标为？",
      "principle": "PA=PB 使 P 在 AB 的垂直平分线上；顶角为直角后，得到两个关于 AB 对称的等腰直角三角形。",
      "hints": [
        "AB 中点为 M=(2,0)，所以 Px=2。",
        "等腰直角三角形中，PM 把顶角分成两个 45°。",
        "PM=AM=2，注意上下两侧。"
      ],
      "steps": [
        "由 PA=PB，P 在 x=2 上。",
        "在 Rt△APB 中，PM 是底边上的中线兼高；△APM 为等腰直角三角形，PM=AM=2。",
        "所以 P=(2,2) 或 (2,−2)。"
      ],
      "traps": [
        "题目未限定上半平面，应保留两个解。"
      ],
      "verify": "独立平方距离核验：两组点均给出 PA²=PB²=8、AB²=16，满足勾股逆定理；P 不与 A、B 重合。",
      "options": [
        "(2,2) 与 (2,−2)",
        "只有 (2,2)",
        "(0,2) 与 (0,−2)",
        "(2,4) 与 (2,−4)"
      ],
      "answer": 0,
      "diagram": "custom",
      "kind": "专项训练",
      "stage": "基础诊断",
      "source_type": "自主扩展",
      "provenance": {
        "label": "依据原始错题方法自主设计",
        "detail": "教学新题，不宣称出自某次考试。",
        "url": ""
      },
      "figure": {
        "points": {
          "A": [
            0,
            0
          ],
          "B": [
            4,
            0
          ],
          "P": [
            2,
            2
          ],
          "P′": [
            2,
            -2
          ],
          "M": [
            2,
            0
          ]
        },
        "edges": [
          [
            "A",
            "P",
            "B",
            "P′",
            "A"
          ]
        ],
        "aux": [
          [
            "P",
            "P′"
          ],
          [
            "A",
            "B"
          ]
        ]
      },
      "exam_verified": false,
      "topic": "locations"
    },
    {
      "id": "t15",
      "group": "area",
      "title": "隔天复测：中点比例仍需重新论证",
      "photo": null,
      "status": "自主训练·非真题",
      "statement": "保持 c4 的正方形与互相垂直射线的交法，改为 E 是 AC 的中点，边长 a=6。求重叠面积。",
      "principle": "中点意味着 E 到 BC、CD 的距离都是半个边长；用相同的等积割补，而不是凭位置猜面积。",
      "hints": [
        "AE=EC，故两条垂距均为 3。",
        "转动前后增减的两块直角三角形全等。",
        "面积等于边长 3 的正方形面积。"
      ],
      "steps": [
        "作 EP⊥CD、EQ⊥BC，得 EP=EQ=3。",
        "按 c4 的全等割补，S重叠=S正方形EPCQ；中间两条边恰好重合的情形直接成立。",
        "所求面积为 3²=9。"
      ],
      "traps": [
        "中点面积不等于整个正方形面积的一半。"
      ],
      "verify": "独立坐标检查：取 E=(3,3)、M=(4,0)、C=(6,0)、N=(6,4)，两条射线方向 (1,−3)、(3,1) 垂直；四边形叉积面积为 9。",
      "options": [
        "9",
        "18",
        "12",
        "6"
      ],
      "answer": 0,
      "diagram": "square",
      "kind": "专项训练",
      "stage": "隔天复测",
      "source_type": "自主扩展",
      "provenance": {
        "label": "依据原始错题方法自主设计",
        "detail": "教学新题，不宣称出自某次考试。",
        "url": ""
      },
      "square_params": {
        "a": 6,
        "k": 1
      },
      "exam_verified": false,
      "topic": "regions"
    },
    {
      "id": "n42a",
      "group": "coordinate",
      "title": "同一条直角边可向两个方向转",
      "photo": 42,
      "status": "第 24 题第 (1) 问 · 图示方向",
      "statement": "A(−2,0)、B(0,−4)。以 A 为直角顶点、AB 为腰作等腰直角三角形 ABC。按原图选择 C 在 A 左侧的情形，求 C 的坐标。",
      "principle": "以 A 为中心把 AB 转 90°。横、纵位移交换，其中一个分量变号。",
      "hints": [
        "先从 A 数到 B，向右几格、向下几格？",
        "向左的一种旋转中，横向位移为 −4。",
        "把旋转后的位移加到 A 的坐标上。"
      ],
      "steps": [
        "从 A 到 B 向右 2 格、向下 4 格。",
        "顺时针转 90° 后，从 A 向左 4 格、向下 2 格。",
        "因此 C=(−6,−2)。若去掉原图的方向限制，另一点是 (2,2)。"
      ],
      "traps": [
        "旋转中心是 A；横纵交换的是相对 A 的位移。"
      ],
      "verify": "AB²=20，AC²=20，BC²=40。由勾股定理的逆定理，直角确实在 A，且 C 在 A 左侧。",
      "options": [
        "(−6,−2)",
        "(−4,−2)",
        "(2,2)",
        "(−6,2)"
      ],
      "answer": 0,
      "diagram": "custom",
      "kind": "核心例题",
      "figure": {
        "points": {
          "A": [
            -2,
            0
          ],
          "B": [
            0,
            -4
          ],
          "O": [
            0,
            0
          ],
          "C": [
            -6,
            -2,
            "C",
            -17,
            -8
          ]
        },
        "edges": [
          [
            "O",
            "A"
          ],
          [
            "O",
            "B"
          ],
          [
            "A",
            "B",
            "C",
            "A"
          ]
        ]
      },
      "stage": "方法例题",
      "source_type": "原始错题整理",
      "provenance": {
        "label": "个人错题照片 42",
        "detail": "第 24 题第 (1) 问 · 图示方向",
        "url": ""
      },
      "paired_id": "n42c",
      "topic": "transforms"
    },
    {
      "id": "n42c",
      "group": "coordinate",
      "title": "动点旋转后到 x 轴的距离",
      "photo": 42,
      "status": "第 24 题第 (3) 问 · 两个方向均核对",
      "statement": "A(−2,0)，P 在 y 轴负半轴。以 P 为直角顶点、PA 为腰作等腰直角三角形 APD，D 到 x 轴的垂足为 E。若 OP=t，DE 的所有可能表达式是什么？",
      "principle": "把 P 当作旋转中心，用两个方向的旋转得到点 D 的纵坐标，再取绝对值。",
      "hints": [
        "写 P=(0,−t)，其中 t>0。",
        "PA 的纵向位移是 t，横向位移是 −2。转过直角后，纵向位移为 −2 或 2。",
        "DE 是距离，取纵坐标的绝对值。"
      ],
      "steps": [
        "由 P 至 A 的位移为 (−2,t)。",
        "逆时针方向给 D=(−t,−t−2)，顺时针方向给 D=(t,2−t)。",
        "两种距离分别是 t+2、|t−2|；当 t=2 时其中一个距离为 0。"
      ],
      "traps": [
        "不能把照片批注中的 OP=DE 用作通式。点 D 在 x 轴下方时距离依然非负。"
      ],
      "verify": "取 t=3，P=(0,−3)，两种 D 为 (−3,−5)、(3,−1)。两组均有 PA²=PD²=13、AD²=26，对应垂距为 5、1。",
      "options": [
        "t+2 或 |t−2|",
        "总是 t",
        "总是 2",
        "只有 t+2"
      ],
      "answer": 0,
      "diagram": "custom",
      "kind": "核心例题",
      "figure": {
        "points": {
          "A": [
            -2,
            0
          ],
          "O": [
            0,
            0
          ],
          "P": [
            0,
            -3
          ],
          "D": [
            3,
            -1
          ],
          "E": [
            3,
            0
          ],
          "D′": [
            -3,
            -5
          ],
          "E′": [
            -3,
            0
          ]
        },
        "edges": [
          [
            "E′",
            "A",
            "O",
            "E"
          ],
          [
            "O",
            "P"
          ],
          [
            "A",
            "P",
            "D"
          ],
          [
            "P",
            "D′"
          ]
        ],
        "aux": [
          [
            "D",
            "E"
          ],
          [
            "D′",
            "E′"
          ]
        ]
      },
      "stage": "方法例题",
      "source_type": "原始错题整理",
      "provenance": {
        "label": "个人错题照片 42",
        "detail": "第 24 题第 (3) 问 · 两个方向均核对",
        "url": ""
      },
      "paired_id": "n42a",
      "topic": "transforms"
    },
    {
      "id": "n45a",
      "group": "algebra",
      "title": "把四个因式配成平方差",
      "photo": 45,
      "status": "上题 · 按手抄题干整理",
      "statement": "设 S=x²+bx+c，T=x²+dx。若 |S−T| 对所有实数 x 恒为同一个常数，且 (x+2)(x+3)(x+4)(x+5)=S²−1 恒成立，求 (b,c,d)。",
      "principle": "先把一次项系数相同的两个二次式组成平方差，再用恒等式比较系数。",
      "hints": [
        "哪两组括号相乘后，一次项系数都等于 7？",
        "令 U=x²+7x+11，把两个因式分别写成 U−1 和 U+1。",
        "S−T 的一次项不为零时，绝对值随 x 变化。"
      ],
      "steps": [
        "配 (x+2)(x+5) 和 (x+3)(x+4)，分别得 x²+7x+10 和 x²+7x+12。",
        "令 U=x²+7x+11，则 S²=U²。比较 x³ 项得 2b=14，再比 x² 项得 b²+2c=49+22，故 b=7、c=11。",
        "S−T=(7−d)x+11。恒为常数的绝对值要求 7−d=0，故 d=7。"
      ],
      "traps": [
        "不能只代入一个 x 就断定两个多项式恒等。"
      ],
      "verify": "代回可直接分解 S²−1=(x²+7x+10)(x²+7x+12)，恢复四个因式，同时 S−T=11。",
      "options": [
        "(7,11,7)",
        "(7,10,7)",
        "(7,12,7)",
        "(7,11,0)"
      ],
      "answer": 0,
      "diagram": "algebra",
      "kind": "核心例题",
      "flow": [
        "外配与内配",
        "合成平方差",
        "比较系数与验恒等"
      ],
      "stage": "方法例题",
      "source_type": "原始错题整理",
      "provenance": {
        "label": "个人错题照片 45",
        "detail": "上题 · 按手抄题干整理",
        "url": ""
      },
      "paired_id": "v45a",
      "topic": "expressions"
    },
    {
      "id": "n47a",
      "group": "algebra",
      "title": "配方得到下界，还要证明能取到",
      "photo": 47,
      "status": "上题 · 按手抄题干整理",
      "statement": "实数 a、b 满足 ab=−1/4，求 (a³+1)/a+(b³+1)/b 的最小值。",
      "principle": "把平方项与分式统一写成 a+b 的表达式，再用完全平方式和取等条件。",
      "hints": [
        "ab≠0 足以保证两个分式有意义吗？",
        "1/a+1/b=(a+b)/(ab)。",
        "配方后，还要找出满足 ab=−1/4 的取等实例。"
      ],
      "steps": [
        "设 s=a+b。原式=a²+b²+(a+b)/(ab)=s²+1/2−4s。",
        "配方得 (s−2)²−7/2，所以下界是 −7/2。",
        "令 a=1+√5/2、b=1−√5/2，则 a+b=2、ab=−1/4，下界可以达到。"
      ],
      "traps": [
        "配方只给出下界。必须说明原约束允许等号成立。"
      ],
      "verify": "取上述 a、b，直接算 a²+b²=9/2、1/a+1/b=−8，原式确为 −7/2。",
      "options": [
        "−4",
        "−7/2",
        "−1/2",
        "2"
      ],
      "answer": 1,
      "diagram": "algebra",
      "kind": "核心例题",
      "flow": [
        "整体换元",
        "配方找下界",
        "构造取等实例"
      ],
      "stage": "方法例题",
      "source_type": "原始错题整理",
      "provenance": {
        "label": "个人错题照片 47",
        "detail": "上题 · 按手抄题干整理",
        "url": ""
      },
      "paired_id": "v47a",
      "topic": "ranges"
    },
    {
      "id": "n47b",
      "group": "algebra",
      "title": "平方差里藏着三角形三边关系",
      "photo": 47,
      "status": "下题 · 按手抄题干整理",
      "statement": "a、b、c 是非退化三角形的三条边长。比较 4b²c²−(b²+c²−a²)² 与 0 的大小。",
      "principle": "连续使用平方差，再用 |b−c|<a<b+c 判断两个因子的符号。",
      "hints": [
        "4b²c² 是哪一个式子的平方？",
        "拆成两因子后，里面分别能否整理为 (b+c)²−a² 与 a²−(b−c)²？",
        "非退化三角形的两条边之差与第三边是严格不等。"
      ],
      "steps": [
        "平方差分解得 [(b+c)²−a²][a²−(b−c)²]。",
        "由三边关系，|b−c|<a<b+c，所以两因子均为正。",
        "原式严格大于 0。若等号成立，边长组合就退化了。"
      ],
      "traps": [
        "判断两个平方的大小前，先确认比较量非负。"
      ],
      "verify": "用 a=3、b=4、c=5 直接算得 576。对比退化边长 a=1、b=4、c=5，原式给出 0，说明严格条件不可少。",
      "options": [
        "恒小于 0",
        "恒等于 0",
        "恒大于 0",
        "正负均可能"
      ],
      "answer": 2,
      "diagram": "algebra",
      "kind": "核心例题",
      "flow": [
        "识别两个平方",
        "转化成三边界限",
        "检查退化边界"
      ],
      "stage": "方法例题",
      "source_type": "原始错题整理",
      "provenance": {
        "label": "个人错题照片 47",
        "detail": "下题 · 按手抄题干整理",
        "url": ""
      },
      "topic": "expressions"
    },
    {
      "id": "n49b",
      "group": "grid",
      "title": "五个整数解与分式增根一起筛参数",
      "photo": 49,
      "status": "下题 · 按手抄题干整理",
      "statement": "不等式组 (2x+3)/3≥x−1、6x−6>a−4 有且只有五个整数解，且 3y/(y−2)−(a−10)/(2−y)=1 的解为非负整数。求所有符合条件的 a 的和。",
      "principle": "先从整数解的两个边界夹出 a，再用分式方程的原定义域和整数性筛选。",
      "hints": [
        "上界 x≤6，因此最后五个整数必须是 2、3、4、5、6。",
        "下界 (a+2)/6 可等于 1，能等于 2 吗？",
        "去分母前写 y≠2，非负整数含 0。"
      ],
      "steps": [
        "解不等式组得 (a+2)/6<x≤6。要恰有五解，需 1≤(a+2)/6<2，故 4≤a<10。",
        "分式方程要求 y≠2。因 2−y=−(y−2)，去分母得 3y+a−10=y−2，即 y=(8−a)/2。",
        "非负整数条件给候选 (a,y)=(8,0)、(6,1)、(4,2)。排除分母为零的 (4,2)，所求为 8+6=14。"
      ],
      "traps": [
        "x 下界是开端点，a 的下界却能取等。y=0 可取，y=2 不可取。"
      ],
      "verify": "a=6 时 x 的下界为 4/3，y=1 代回原式为 −3−(−4)=1。a=8 时下界为 5/3，y=0 代回为 0−(−2)/2=1。",
      "options": [
        "14",
        "18",
        "6",
        "8"
      ],
      "answer": 0,
      "diagram": "algebra",
      "kind": "核心例题",
      "flow": [
        "定位最小整数解",
        "求参数区间",
        "代回原分母筛掉增根"
      ],
      "stage": "方法例题",
      "source_type": "原始错题整理",
      "provenance": {
        "label": "个人错题照片 49",
        "detail": "下题 · 按手抄题干整理",
        "url": ""
      },
      "paired_id": "v49b",
      "topic": "ranges"
    },
    {
      "id": "n67a",
      "group": "algebra",
      "title": "三元平方和的最大值",
      "photo": 67,
      "status": "上题 · 按手抄题干整理",
      "statement": "实数 x、y、z 满足 x²+y²+z²=4。求 (2x−y)²+(2y−z)²+(2z−x)² 的最大值。",
      "principle": "把循环出现的交叉项合进 (x+y+z)²，先找上界，再构造等号。",
      "hints": [
        "展开后每个变量的平方出现几次？",
        "2xy+2yz+2zx 可以用两个平方和的差替换。",
        "让 x+y+z=0 时，如何仍使三个平方之和等于 4？"
      ],
      "steps": [
        "展开得 5(x²+y²+z²)−4(xy+yz+zx)。",
        "代入 2(xy+yz+zx)=(x+y+z)²−(x²+y²+z²)，得到 28−2(x+y+z)²≤28。",
        "取 x=√2、y=−√2、z=0，两项条件都满足，故最大值是 28。"
      ],
      "traps": [
        "不能从“不超过 28”直接宣布最大值是 28。"
      ],
      "verify": "把上面的取值代回未展开的三个平方，依次得到 18、8、2，总和为 28。",
      "options": [
        "20",
        "24",
        "28",
        "32"
      ],
      "answer": 2,
      "diagram": "algebra",
      "kind": "核心例题",
      "flow": [
        "收集平方项",
        "把交叉项并入整体",
        "回代达到上界"
      ],
      "stage": "方法例题",
      "source_type": "原始错题整理",
      "provenance": {
        "label": "个人错题照片 67",
        "detail": "上题 · 按手抄题干整理",
        "url": ""
      },
      "paired_id": "n47a",
      "topic": "ranges"
    },
    {
      "id": "n68a",
      "group": "algebra",
      "title": "不展开也能求非常数项系数和",
      "photo": 68,
      "status": "手抄题号 T20(4) · 题干可辨",
      "statement": "P(x)=(2x−1)^2025。求展开式中除常数项外的各项系数之和。",
      "principle": "代 1 得全部系数的和，代 0 只留下常数项。",
      "hints": [
        "把 x 取作什么数时，每个幂都等于 1？",
        "P(0) 等于多少？",
        "用全部系数和减去常数项。"
      ],
      "steps": [
        "P(1)=1，因此全部系数相加为 1。",
        "P(0)=(−1)^2025=−1，是常数项。",
        "非常数项系数和为 P(1)−P(0)=2。"
      ],
      "traps": [
        "常数项是 −1，减去负数时要加 1。"
      ],
      "verify": "用整数因式分解：设 u=2x−1，则 u^2025+1=(u+1)(u^2024−u^2023+⋯+1)。在 x=1 时，交替和是 1，乘 u+1=2，核对结果。",
      "options": [
        "0",
        "1",
        "2",
        "−2"
      ],
      "answer": 2,
      "diagram": "algebra",
      "kind": "核心例题",
      "flow": [
        "代 1 汇总全部",
        "代 0 取常数",
        "相减得到目标"
      ],
      "stage": "方法例题",
      "source_type": "原始错题整理",
      "provenance": {
        "label": "个人错题照片 68",
        "detail": "手抄题号 T20(4) · 题干可辨",
        "url": ""
      },
      "paired_id": "v68a",
      "topic": "expressions"
    },
    {
      "id": "n76a",
      "group": "grid",
      "title": "按格点作斜轴对称，再找垂线",
      "photo": 76,
      "status": "原卷题号 21 的第 (1)、(3) 问 · 考试来源未确认",
      "statement": "6×6 方格左下角记作 (0,0)，按原图 A(1,2)、B(5,1)、C(4,5)。作 B 关于 AC 的对称点 D，并作网格内的格点 F 使 ∠ABF=90°。D、F 分别在哪里？",
      "principle": "用格点的水平与竖直步长判定对称和垂直。实际作图只需连接格点。",
      "hints": [
        "AC 向右一格同时向上一格，斜率对应 45° 方格对角线。",
        "从 B 沿左上方向数 5 格，检查中点是否在 AC 上。",
        "AB 向右 4 格下 1 格；垂直方向可向右 1 格上 4 格。"
      ],
      "steps": [
        "D=(0,6)；BD 的中点为 (5/2,7/2)，它在 AC 上，而 BD 沿相反方向的方格对角线，所以 AC 垂直平分 BD。",
        "从 B 向右 1、向上 4 格，到 F=(6,5)。AB 与 BF 的水平、竖直步长交换且有一项变号，形成直角。",
        "纸笔作图用实线连接 AD、DC、BF，用虚线保留定位 D 的 BD。"
      ],
      "traps": [
        "从 B 出发找 BF，勿把向量的起点设在 A。只用无刻度直尺时，依靠已知格点连线。"
      ],
      "verify": "B 和 D 到 A 的平方距离同为 17，到 C 的平方距离同为 17。另有 AB²=BF²=17、AF²=34，故 ∠ABF=90°。",
      "options": [
        "(0,6)，(6,5)",
        "(1,5)，(6,5)",
        "(0,6)，(6,4)",
        "(5,6)，(4,5)"
      ],
      "answer": 0,
      "diagram": "custom",
      "kind": "核心例题",
      "figure": {
        "points": {
          "A": [
            1,
            2
          ],
          "B": [
            5,
            1
          ],
          "C": [
            4,
            5
          ]
        },
        "edges": [
          [
            "A",
            "B",
            "C",
            "A"
          ]
        ],
        "grid": 6
      },
      "stage": "方法例题",
      "source_type": "原始错题整理",
      "provenance": {
        "label": "个人错题照片 76",
        "detail": "原卷题号 21 的第 (1)、(3) 问 · 考试来源未确认",
        "url": ""
      },
      "paired_id": "v76a",
      "topic": "drawings"
    },
    {
      "id": "v45a",
      "group": "algebra",
      "title": "换一组因式，仍能凑平方差",
      "photo": null,
      "status": "照片 45 上题的变式",
      "statement": "四个因式 (x+1)(x+3)(x+5)(x+7) 可以写成 U²−k，其中 U 是首项系数为 1 的二次式。求 (U,k)。",
      "principle": "先配一次项系数相同的两组，把常数项的平均数放进 U。",
      "hints": [
        "找相加等于 8 的常数配对。",
        "两个新因式的常数分别为 7、15。",
        "它们到中间常数 11 的差都是 4。"
      ],
      "steps": [
        "先配 (x+1)(x+7) 与 (x+3)(x+5)。",
        "得到 x²+8x+7 和 x²+8x+15。",
        "两因式分别为 U−4、U+4，故 U=x²+8x+11，k=16。"
      ],
      "traps": [
        "在平方差中减去 4²，不能减去 4。"
      ],
      "verify": "令 x=−1，左边因一个因式为零。右边 U=4，U²−16=0。再取 x=0，两边同为 105。",
      "options": [
        "(x²+8x+11,16)",
        "(x²+8x+11,4)",
        "(x²+8x+7,16)",
        "(x²+8x+15,16)"
      ],
      "answer": 0,
      "diagram": "algebra",
      "kind": "扩展验证",
      "stage": "变式迁移",
      "source_type": "自主扩展",
      "provenance": {
        "label": "错题对应变式",
        "detail": "照片 45 上题的变式",
        "url": ""
      },
      "paired_id": "n45a",
      "topic": "expressions"
    },
    {
      "id": "v47a",
      "group": "algebra",
      "title": "配方后检查等号能否成立",
      "photo": null,
      "status": "照片 47 上题的变式",
      "statement": "a、b 为实数且 ab=1。求 (a+b)²−2(a+b)+1 的最小值。",
      "principle": "配方结束后，用原约束确定 s=a+b 的可行范围。",
      "hints": [
        "原式为 (s−1)²，s=1 能取到吗？",
        "由 (a−b)²≥0 与 ab=1，得到 s²≥4。",
        "比较 s≥2 与 s≤−2 两种情况。"
      ],
      "steps": [
        "设 s=a+b。由 s²=(a−b)²+4≥4，得 s≤−2 或 s≥2。",
        "当 s≥2 时，(s−1)²≥1；当 s≤−2 时，(s−1)²≥9。",
        "a=b=1 时 s=2，原式达到 1，所以最小值是 1。"
      ],
      "traps": [
        "从 ab=1 不能推出 a、b 都为正，两者也可同为负。"
      ],
      "verify": "反查候选 0：它要求 s=1，此时 (a−b)²=s²−4=−3，不可能。候选 1 可由 a=b=1 直接回代。",
      "options": [
        "0",
        "1",
        "4",
        "9"
      ],
      "answer": 1,
      "diagram": "algebra",
      "kind": "扩展验证",
      "stage": "变式迁移",
      "source_type": "自主扩展",
      "provenance": {
        "label": "错题对应变式",
        "detail": "照片 47 上题的变式",
        "url": ""
      },
      "paired_id": "n47a",
      "topic": "ranges"
    },
    {
      "id": "v49b",
      "group": "grid",
      "title": "下界闭合后，参数端点怎样变",
      "photo": null,
      "status": "照片 49 下题的变式",
      "statement": "不等式组 6x−6≥a−4、x≤6 恰有五个整数解，且 3y/(y−2)−(a−12)/(2−y)=1 的解为非负整数。求所有符合条件的 a 的和。",
      "principle": "下界包含等号时，要确保 1 不入选、2 入选，再筛分式方程。",
      "hints": [
        "五个整数仍是 2 至 6。",
        "x≥(a+2)/6，所以这次 a 的范围是哪端包含？",
        "把 y=0、1、2、3 反代为可能的 a。"
      ],
      "steps": [
        "要满足 1<(a+2)/6≤2，故 4<a≤10。",
        "原式定义域是 y≠2，化为 y=(10−a)/2。",
        "y=0、1、2 分别对应 a=10、8、6。由 y≠2 排除 a=6，所以和为 18。"
      ],
      "traps": [
        "参数 a=10 现在可以取到。a=6 虽满足不等式的要求，仍会让分式失去意义。"
      ],
      "verify": "a=4 时允许 x=1，共六解。a=10、8 时恰有 x=2 至 6，并分别代入 y=0、1，原分式左边均为 1。",
      "options": [
        "14",
        "10",
        "18",
        "20"
      ],
      "answer": 2,
      "diagram": "algebra",
      "kind": "扩展验证",
      "stage": "变式迁移",
      "source_type": "自主扩展",
      "provenance": {
        "label": "错题对应变式",
        "detail": "照片 49 下题的变式",
        "url": ""
      },
      "paired_id": "n49b",
      "topic": "ranges"
    },
    {
      "id": "v68a",
      "group": "algebra",
      "title": "用 1 和 −1 分离奇次项",
      "photo": null,
      "status": "照片 68 的变式",
      "statement": "设 P(x)=(2x−1)^3。求展开式中奇次项的系数和。",
      "principle": "代入 1 和 −1，偶次项贡献相同，奇次项贡献相反。",
      "hints": [
        "P(1) 与 P(−1) 分别是多少？",
        "两值相减会消去哪些项？",
        "每个奇次项贡献了两倍，记得除以 2。"
      ],
      "steps": [
        "P(1)=1，P(−1)=−27。",
        "P(1)−P(−1)=28，等于两倍奇次项系数和。",
        "因此所求为 14。"
      ],
      "traps": [
        "常数项属于偶次项，会在相减时消去。"
      ],
      "verify": "直接展开为 8x³−12x²+6x−1，奇次项系数和为 8+6=14。",
      "options": [
        "28",
        "14",
        "−13",
        "1"
      ],
      "answer": 1,
      "diagram": "algebra",
      "kind": "扩展验证",
      "stage": "变式迁移",
      "source_type": "自主扩展",
      "provenance": {
        "label": "错题对应变式",
        "detail": "照片 68 的变式",
        "url": ""
      },
      "paired_id": "n68a",
      "topic": "expressions"
    },
    {
      "id": "v76a",
      "group": "grid",
      "title": "垂线有两个方向，逐个检查是否在网格里",
      "photo": null,
      "status": "照片 76 第 (3) 问的变式",
      "statement": "6×6 方格中 A(1,4)、B(4,2)。找网格内的格点 F，使 ∠ABF=90°。网格边界可以取。",
      "principle": "取与 AB 垂直的最简整数步长，逐个向正反方向枚举。",
      "hints": [
        "AB 向右 3 格、下 2 格。",
        "垂直于 AB 的最简位移可取 (2,3) 或 (−2,−3)。",
        "从 B 逐步移动，检查新点的横、纵坐标。"
      ],
      "steps": [
        "交换 AB 两个分量并给其中一个变号，得到垂直方向 (2,3)。",
        "B+(2,3)=(6,5) 在网格边界；B−(2,3)=(2,−1) 越界。",
        "2 和 3 互质，其余沿该方向的格点是整数倍，继续走也越界，所以唯一点为 (6,5)。"
      ],
      "traps": [
        "无刻度直尺作图要先找格点。边界 x=6 仍属于网格。"
      ],
      "verify": "AB²=13、BF²=13、AF²=26，勾股逆定理确认 ∠ABF=90°。",
      "options": [
        "(6,5)",
        "(2,1)",
        "(6,4)",
        "(2,5)"
      ],
      "answer": 0,
      "diagram": "custom",
      "kind": "扩展验证",
      "figure": {
        "points": {
          "A": [
            1,
            4
          ],
          "B": [
            4,
            2
          ]
        },
        "edges": [
          [
            "A",
            "B"
          ]
        ],
        "grid": 6
      },
      "stage": "变式迁移",
      "source_type": "自主扩展",
      "provenance": {
        "label": "错题对应变式",
        "detail": "照片 76 第 (3) 问的变式",
        "url": ""
      },
      "paired_id": "n76a",
      "topic": "drawings"
    },
    {
      "id": "t16",
      "group": "angle",
      "title": "东湖真题：角平分线把距离换成面积比",
      "photo": null,
      "status": "原卷第 15 题 · 填空转关键判断",
      "statement": "在 Rt△ABC 中，∠ACB=90°，AD 是 ∠BAC 的平分线，D 在 BC 上。若 AB:AC=3:2、BD=2，求 D 到直线 AB 的距离。",
      "principle": "角平分线给出两条等高，以 AB、AC 为底比较一次面积，再用同高以 BD、DC 为底比较一次。",
      "hints": [
        "D 到 AC 的距离就是哪段？",
        "△ABD 和 △ACD 若以 AB、AC 为底，面积比是多少？",
        "换用 BD、DC 作底，求 DC。"
      ],
      "steps": [
        "过 D 向 AB 作垂线，垂距与 DC 相等。",
        "以 AB、AC 为底，△ABD 与 △ACD 面积比为 AB:AC=3:2。",
        "改用 BD 与 DC 为底，两三角形共用 A 到 BC 的高，因此 BD:DC=3:2。得到 DC=4/3，即所求。"
      ],
      "traps": [
        "∠ACB 是直角，D 到 AC 的垂足已经是 C。"
      ],
      "verify": "合并面积也可得：设垂距为 d，由 BC=2+d，整块 △ABC 的面积同时等于 AC(2+d)/2 和 (AB+AC)d/2，整理得 2AC=AB·d，所以 d=4/3。",
      "options": [
        "2/3",
        "4/3",
        "2",
        "3"
      ],
      "answer": 1,
      "diagram": "custom",
      "kind": "真题原题",
      "figure": {
        "points": {
          "A": [
            0,
            2.9814239699997196
          ],
          "B": [
            3.3333333333333335,
            0
          ],
          "C": [
            0,
            0
          ],
          "D": [
            1.3333333333333333,
            0
          ]
        },
        "edges": [
          [
            "A",
            "B",
            "D",
            "C",
            "A"
          ],
          [
            "A",
            "D"
          ]
        ]
      },
      "stage": "综合运用",
      "source_type": "原卷题",
      "exam_verified": true,
      "provenance": {
        "label": "东湖高新区 2020–2021 学年度八上期末 · 第 15 题",
        "detail": "原卷条件和所求保留，本站增加选择判断和自绘图。卷首区名和命制单位均已核对。",
        "url": "https://dfiles.jiajiaoban.com/ohr/2021/01/19/143015_60067c77302a9.pdf"
      },
      "topic": "angles"
    },
    {
      "id": "t17",
      "group": "grid",
      "title": "东湖真题：只用格点连线找最短路",
      "photo": null,
      "status": "原卷第 20 题第 (1) 问 · 作图转关键判断",
      "statement": "9×9 网格的直角坐标系中，A(−3,0)、B(−1,5)。仅用无刻度直尺，在 y 轴上作点 P，使 PA+PB 最小。用哪条连线与 y 轴的交点得到 P？",
      "principle": "同侧两点经轴折返，先把一个点关于轴作对称，再把折线拉直。",
      "hints": [
        "A 与 B 都在 y 轴左侧。",
        "A 关于 y 轴的对称点是 A′(3,0)。",
        "哪条线段一端在左侧、一端在右侧，并包含取到最短值的交点？"
      ],
      "steps": [
        "在网格上找到 A′(3,0)，则对轴上任意 P 有 PA=PA′。",
        "由三角形不等式，PA+PB=PA′+PB≥A′B。",
        "连格点 A′ 和 B，线段 A′B 与 y 轴的交点就是所求；此时三点共线且 P 在线段上。"
      ],
      "traps": [
        "最短点不要求是格点，连线的两个端点才需要是可定位的格点。"
      ],
      "verify": "从 A′ 到 B，横坐标总共减少 4，到 x=0 已减少 3，因此纵坐标增加 5×3/4=15/4。回代得 PA=3√41/4、PB=√41/4，和为 √41。",
      "options": [
        "AB",
        "OA",
        "A′B，其中 A′=(3,0)",
        "OB，其中 O 是原点"
      ],
      "answer": 2,
      "diagram": "custom",
      "kind": "真题原题",
      "figure": {
        "points": {
          "A": [
            -3,
            0
          ],
          "B": [
            -1,
            5
          ],
          "O": [
            0,
            0
          ],
          "Y": [
            0,
            6,
            null
          ]
        },
        "edges": [
          [
            "O",
            "Y"
          ],
          [
            "A",
            "O"
          ]
        ]
      },
      "stage": "综合运用",
      "source_type": "原卷题",
      "exam_verified": true,
      "provenance": {
        "label": "东湖高新区 2020–2021 学年度八上期末 · 第 20 题第 (1) 问",
        "detail": "原卷条件和所求保留，本站增加选择判断和自绘图。卷首区名和命制单位均已核对。",
        "url": "https://dfiles.jiajiaoban.com/ohr/2021/01/19/143015_60067c77302a9.pdf"
      },
      "topic": "drawings"
    },
    {
      "id": "v45b",
      "group": "grid",
      "title": "先平移再反射，最后检查最短点范围",
      "photo": null,
      "status": "照片 45 下题 · 重新给出明确坐标及端点范围",
      "statement": "A(2,6)、B(4,2)。在 y 轴上取 E、F，E 在 F 上方 2 个单位。F 可在整条 y 轴上时，和 F 只能在线段 (0,0) 到 (0,1) 上时，分别在哪里能使 AE+BF 最小？",
      "principle": "向下平移 A 两格，使 AE 变为 A′F，再反射拉直。最后检查理论交点是否属于允许范围。",
      "hints": [
        "E 与 F 的 y 坐标相差 2，所以和 E 一起平移 A。",
        "A′=(2,4) 的对称点是 (−2,4)。与 B 连线，交 y 轴时已走完全程的几分之几？",
        "限制在 0 至 1 时，向上走会同时更靠近 A′、B 吗？"
      ],
      "steps": [
        "令 A′=(2,4)，则 AE=A′F。反射 A′ 得 A″=(−2,4)。",
        "整条 y 轴允许时，A″F+FB 在 A″、F、B 顺序共线处最短，得 F=(0,10/3)。",
        "限制为 0≤y≤1 时，A′、B 的纵坐标都高于该区间。y 越大，两条斜边的竖直分量越小，水平分量固定，故 F=(0,1) 最短。"
      ],
      "traps": [
        "反射交点落在允许线段外时，要返回题目的范围检查端点。"
      ],
      "verify": "不受限情形原来的两段和为 2√10；受限情形在 y=1 时为 √13+√17，分别由勾股定理计算。",
      "options": [
        "(0,10/3)，(0,1)",
        "(0,10/3)，(0,0)",
        "(0,8/3)，(0,1)",
        "两次均是 (0,1)"
      ],
      "answer": 0,
      "diagram": "custom",
      "kind": "扩展验证",
      "figure": {
        "points": {
          "A": [
            2,
            6
          ],
          "B": [
            4,
            2
          ],
          "O": [
            0,
            0
          ],
          "U": [
            0,
            1,
            null
          ],
          "Y": [
            0,
            6,
            null
          ]
        },
        "edges": [
          [
            "O",
            "Y"
          ]
        ],
        "aux": [
          [
            "O",
            "U"
          ]
        ]
      },
      "stage": "变式迁移",
      "source_type": "自主扩展",
      "provenance": {
        "label": "错题对应变式",
        "detail": "照片 45 下题 · 重新给出明确坐标及端点范围",
        "url": ""
      },
      "paired_id": "t17",
      "topic": "drawings"
    },
    {
      "id": "t18",
      "group": "algebra",
      "title": "东湖真题：分式通分，别丢掉原限制",
      "photo": null,
      "status": "原卷第 18 题第 (2) 问 · 计算转关键判断",
      "statement": "化简 1−(a−b)/(a+2b)+(a²−b²)/(a²+4ab+4b²)，并说明原式的取值限制。",
      "principle": "原分母是同一个一次式及其平方，先写定义域再统一用平方作分母。",
      "hints": [
        "最后一个分母是哪个完全平方式？",
        "前两项合并，分子只剩 3b。",
        "通分后的分子为 3b(a+2b)+a²−b²。"
      ],
      "steps": [
        "a²+4ab+4b²=(a+2b)²，故 a+2b≠0。",
        "前两项合成 3b/(a+2b)。通分得到 (a²+3ab+5b²)/(a+2b)²。",
        "保留 a+2b≠0；分子在 a=−2b 时为 3b²，所以不存在可统一约去的 a+2b 因子。"
      ],
      "traps": [
        "通分要把整个分子乘以 a+2b。不能约去分母中的加数。"
      ],
      "verify": "取 a=b=1，原式是 1，新式为 (1+3+5)/9=1。再取 a=2、b=1，原式为 1−1/4+3/16=15/16，新式同值。",
      "options": [
        "(a²+3ab+5b²)/(a+2b)²，a+2b≠0",
        "(a²+3ab+5b²)/(a+2b)²，任意实数",
        "(a²+2ab+5b²)/(a+2b)²，a+2b≠0",
        "(a²+3ab+5b²)/(a+2b)，a+2b≠0"
      ],
      "answer": 0,
      "diagram": "algebra",
      "kind": "真题原题",
      "stage": "综合运用",
      "source_type": "原卷题",
      "exam_verified": true,
      "provenance": {
        "label": "东湖高新区 2020–2021 学年度八上期末 · 第 18 题第 (2) 问",
        "detail": "原卷条件和所求保留，本站增加选择判断和自绘图。卷首区名和命制单位均已核对。",
        "url": "https://dfiles.jiajiaoban.com/ohr/2021/01/19/143015_60067c77302a9.pdf"
      },
      "topic": "expressions"
    },
    {
      "id": "t19",
      "group": "algebra",
      "title": "东湖真题：把小数写成科学记数法",
      "photo": null,
      "status": "原卷第 3 题 · 数字与所求保留",
      "statement": "把 0.0000007 写成科学记数法。",
      "principle": "写成 a×10ⁿ，要求 1≤|a|<10。比 1 小的正数要用负指数。",
      "hints": [
        "首个非零数是 7。",
        "从原来小数点向右移动几位，才能得到 7？",
        "把 7 缩回原来的小数，需要 10 的负整数次幂。"
      ],
      "steps": [
        "令系数为 7，使其位于 [1,10)。",
        "原小数点向右移 7 位到 7 的右边。",
        "因此原数为 7×10⁻⁷。"
      ],
      "traps": [
        "指数的绝对值由小数点移动位数决定，不能只数小数中 7 前的零。"
      ],
      "verify": "7×10⁻⁷=7/10000000=0.0000007。0.7×10⁻⁶ 数值相同，但系数 0.7 不符合要求。",
      "options": [
        "7×10⁻⁷",
        "7×10⁻⁶",
        "0.7×10⁻⁶",
        "0.7×10⁻⁷"
      ],
      "answer": 0,
      "diagram": "algebra",
      "kind": "真题原题",
      "stage": "综合运用",
      "source_type": "原卷题",
      "exam_verified": true,
      "provenance": {
        "label": "东湖高新区 2020–2021 学年度八上期末 · 第 3 题",
        "detail": "原卷条件和所求保留，本站增加选择判断和自绘图。卷首区名和命制单位均已核对。",
        "url": "https://dfiles.jiajiaoban.com/ohr/2021/01/19/143015_60067c77302a9.pdf"
      },
      "topic": "expressions"
    },
    {
      "id": "t20",
      "group": "angle",
      "title": "东湖真题：从一点分割正五边形",
      "photo": null,
      "status": "原卷第 12 题 · 填空转关键判断",
      "statement": "正五边形的每个内角是多少度？",
      "principle": "从一个顶点引对角线，把五边形分成三个三角形，再将内角和平均分。",
      "hints": [
        "从同一顶点能画两条互不交叉的内部对角线。",
        "分出三个三角形，每个内角和都是 180°。",
        "五边形是正五边形，五个内角相等。"
      ],
      "steps": [
        "从 A 向 C、D 作对角线，分出三个三角形。",
        "五边形内角和为 3×180°=540°。",
        "每个内角为 540°÷5=108°。"
      ],
      "traps": [
        "72° 是外角；一般五边形的五个内角无需相等。"
      ],
      "verify": "每个外角等于 360°÷5=72°，内角与相邻外角互补，得到 180°−72°=108°。",
      "options": [
        "72°",
        "90°",
        "108°",
        "120°"
      ],
      "answer": 2,
      "diagram": "custom",
      "kind": "真题原题",
      "figure": {
        "points": {
          "A": [
            0,
            2
          ],
          "B": [
            1.9,
            0.6
          ],
          "C": [
            1.2,
            -1.6
          ],
          "D": [
            -1.2,
            -1.6
          ],
          "E": [
            -1.9,
            0.6
          ]
        },
        "edges": [
          [
            "A",
            "B",
            "C",
            "D",
            "E",
            "A"
          ]
        ],
        "aux": [
          [
            "A",
            "C"
          ],
          [
            "A",
            "D"
          ]
        ]
      },
      "stage": "综合运用",
      "source_type": "原卷题",
      "exam_verified": true,
      "provenance": {
        "label": "东湖高新区 2020–2021 学年度八上期末 · 第 12 题",
        "detail": "原卷条件和所求保留，本站增加选择判断和自绘图。卷首区名和命制单位均已核对。",
        "url": "https://dfiles.jiajiaoban.com/ohr/2021/01/19/143015_60067c77302a9.pdf"
      },
      "topic": "angles"
    },
    {
      "id": "v77a",
      "group": "congruence",
      "title": "交换长短边，重新判断垂足顺序",
      "photo": null,
      "status": "照片 77 的变式 · 交换 AB、AC 的长短",
      "statement": "D 在 ∠BAC 的角平分线与 BC 的垂直平分线上，且 D≠A。E、F 分别是 D 到直线 AB、AC 的垂足。现有 AB=5、AC=11。AE 和 CF 分别是多少？",
      "principle": "两组等距先推出 AE=AF、BE=CF，再用 E、F 的点序判断加减。",
      "hints": [
        "由两个直角三角形全等，可知 AE 与 AF 相等。",
        "AB<AC，因此相同的投影长度应居于 5 与 11 之间。",
        "两段与端点的差相等，所以共同投影长度是 AB、AC 的平均值。"
      ],
      "steps": [
        "角平分线给 DE=DF。用 AD 公共的两个直角三角形得 AE=AF。",
        "由 DB=DC 与 DE=DF 再得 BE=CF。",
        "记 AE=AF=x，两个垂足位于各自射线上，于是 |x−5|=|x−11|。等距点是两数中点，故 x=8、CF=3。"
      ],
      "traps": [
        "这次 E 在 B 的外侧、F 在线段 AC 内。不能原样照搬照片中的点序。"
      ],
      "verify": "取 A=(0,0)、B=(5,0)、C=(0,11)。D=(8,8) 满足角平分线条件，且 DB²=DC²=73；垂足 E=(8,0)、F=(0,8)，核对 8 与 3。",
      "options": [
        "8，3",
        "5，6",
        "11，6",
        "3，8"
      ],
      "answer": 0,
      "diagram": "custom",
      "kind": "扩展验证",
      "figure": {
        "points": {
          "A": [
            0,
            0
          ],
          "B": [
            5,
            0
          ],
          "C": [
            0,
            11
          ],
          "D": [
            8,
            8
          ]
        },
        "edges": [
          [
            "A",
            "B",
            "C",
            "A"
          ],
          [
            "A",
            "D"
          ]
        ],
        "construction": {
          "points": {
            "E": [
              8,
              0
            ],
            "F": [
              0,
              8
            ]
          },
          "aux": [
            [
              "B",
              "E",
              "D",
              "F"
            ]
          ]
        }
      },
      "stage": "变式迁移",
      "source_type": "自主扩展",
      "provenance": {
        "label": "错题对应变式",
        "detail": "照片 77 的变式 · 交换 AB、AC 的长短",
        "url": ""
      },
      "paired_id": "c15",
      "topic": "segments"
    },
    {
      "id": "b1",
      "group": "algebra",
      "title": "根号先判断有没有意义，再求值",
      "photo": null,
      "status": "八下二次根式 · 基础例题",
      "statement": "什么 x 能使 √(x−2) 有意义？在这个范围内，x=11 时根式等于多少？",
      "principle": "实数范围内被开方数必须非负。算术平方根只取非负值。",
      "hints": [
        "根号下面的数可以等于零。",
        "把 x−2≥0 解出来。",
        "代 x=11 后求哪个非负数的平方等于 9。"
      ],
      "steps": [
        "先写 x−2≥0。",
        "解得 x≥2，这也包括 √0。",
        "代 x=11，得到 √9=3。"
      ],
      "traps": [
        "9 的平方根有两个，√9 表示其中非负的一个。"
      ],
      "verify": "代入边界 x=2 得 0，向边界左侧取 x=1 则为 √(−1)，在实数范围无意义；x=11 时 3²=9。",
      "options": [
        "x≥2，3",
        "x>2，3",
        "x≥2，±3",
        "x≤2，3"
      ],
      "answer": 0,
      "diagram": "algebra",
      "kind": "核心例题",
      "flow": [
        "圈出被开方数",
        "先写取值范围",
        "代回并取非负根"
      ],
      "stage": "方法例题",
      "source_type": "自主扩展",
      "provenance": {
        "label": "八下入门例题",
        "detail": "八下二次根式 · 基础例题",
        "url": ""
      },
      "paired_id": "vb1",
      "topic": "roots"
    },
    {
      "id": "vb1",
      "group": "algebra",
      "title": "先把根号化简再合并",
      "photo": null,
      "status": "八下二次根式 · 化简变式",
      "statement": "化简 √12+√27−√3。",
      "principle": "提出被开方数里的平方因子，把三项化为同类二次根式。",
      "hints": [
        "12=4×3。",
        "27=9×3。",
        "现在各项都有同一个 √3，合并系数。"
      ],
      "steps": [
        "√12=2√3。",
        "√27=3√3。",
        "相加相减得 (2+3−1)√3=4√3。"
      ],
      "traps": [
        "根式加减时，不能把根号下的数直接相加减。"
      ],
      "verify": "代近似值核对：3.464+5.196−1.732≈6.928，与 4×1.732 一致。",
      "options": [
        "√36",
        "4√3",
        "3√3",
        "5√3"
      ],
      "answer": 1,
      "diagram": "algebra",
      "kind": "扩展验证",
      "stage": "变式迁移",
      "source_type": "自主扩展",
      "provenance": {
        "label": "错题对应变式",
        "detail": "八下二次根式 · 化简变式",
        "url": ""
      },
      "paired_id": "b1",
      "topic": "roots"
    },
    {
      "id": "b2",
      "group": "motion",
      "title": "一次函数：看懂起点和每次增加",
      "photo": null,
      "status": "八下函数 · 情境入门例题",
      "statement": "卡里原有 10 元，每周存入 3 元。记存了 x 周后的金额为 y 元。写出 y 与 x 的关系，并求第 4 周存入后余额。",
      "principle": "起点给常数项，每周增加的量给 x 的系数。用表格与公式相互核对。",
      "hints": [
        "第 0 周就有 10 元。",
        "x 周共新存了多少钱？",
        "把 x=4 代入。"
      ],
      "steps": [
        "y 的开始值是 10。",
        "每完整多一周增加 3 元，所以 y=10+3x，x 为非负整数。",
        "x=4 时，y=10+12=22。"
      ],
      "traps": [
        "每周存钱是离散的，这道题的 x 按完整周数计。"
      ],
      "verify": "按周列金额 10、13、16、19、22，和公式在 x=4 处的计算一致。",
      "options": [
        "y=10+3x，22 元",
        "y=3+10x，43 元",
        "y=3x，12 元",
        "y=10−3x，2 元"
      ],
      "answer": 0,
      "diagram": "algebra",
      "kind": "核心例题",
      "flow": [
        "读 x=0 的起点",
        "找每次增加量",
        "作表与公式核对"
      ],
      "stage": "方法例题",
      "source_type": "自主扩展",
      "provenance": {
        "label": "八下入门例题",
        "detail": "八下函数 · 情境入门例题",
        "url": ""
      },
      "paired_id": "vb2",
      "topic": "functions"
    },
    {
      "id": "vb2",
      "group": "motion",
      "title": "比较两种方案，先找交点",
      "photo": null,
      "status": "八下函数 · 两种收费方案",
      "statement": "租车方案 A 收 10 元基础费，另收每小时 3 元；方案 B 无基础费，每小时 5 元。按连续时间计费，租多久开始由 A 更便宜？",
      "principle": "先写两个费用式，找费用相等的时间，再分别检查交点左右。",
      "hints": [
        "A 的费用式有固定的 10 元。",
        "当 10+3x=5x 时，两种方案价格相同。",
        "“更便宜”要求严格小于。"
      ],
      "steps": [
        "设 x 为租车小时数，x≥0。两种费用分别是 10+3x、5x。",
        "解 10+3x=5x 得 x=5。",
        "两方案的价差 A−B=10−2x，小于零时 x>5，所以超过 5 小时 A 更便宜。"
      ],
      "traps": [
        "正好 5 小时两方案都需 25 元，不属于 A 更便宜。"
      ],
      "verify": "取 x=4，A 需 22 元、B 需 20 元；取 x=6，A 需 28 元、B 需 30 元，两个区间的比较方向正确。",
      "options": [
        "超过 5 小时",
        "至少 5 小时",
        "少于 5 小时",
        "任意时长"
      ],
      "answer": 0,
      "diagram": "algebra",
      "kind": "扩展验证",
      "stage": "变式迁移",
      "source_type": "自主扩展",
      "provenance": {
        "label": "错题对应变式",
        "detail": "八下函数 · 两种收费方案",
        "url": ""
      },
      "paired_id": "b2",
      "topic": "functions"
    },
    {
      "id": "b3",
      "group": "algebra",
      "title": "平均数会被极端值拉动",
      "photo": null,
      "status": "八下数据分析 · 读数据入门例题",
      "statement": "五次投篮投中的个数为 3、4、4、5、9。这组数据的中位数与平均数各是多少？",
      "principle": "中位数是排序后的中间位置，平均数把总量均分给每次。",
      "hints": [
        "五个数据已从小到大排列。",
        "中间是第几个数据？",
        "平均数用总数 25 除以次数。"
      ],
      "steps": [
        "排序后中间是第 3 个数，所以中位数为 4。",
        "五个数之和为 25，平均数为 5。",
        "9 把平均数拉到 5，而中间位置仍是 4。"
      ],
      "traps": [
        "求中位数要先排序。平均数也不要求等于某一次的成绩。"
      ],
      "verify": "以平均数 5 为基准的偏差为 −2、−1、−1、0、4，和为 0，核对平均数。",
      "options": [
        "4，5",
        "5，4",
        "4，4",
        "5，5"
      ],
      "answer": 0,
      "diagram": "algebra",
      "kind": "核心例题",
      "flow": [
        "排序找中点",
        "总数除以个数",
        "看极端值的影响"
      ],
      "stage": "方法例题",
      "source_type": "自主扩展",
      "provenance": {
        "label": "八下入门例题",
        "detail": "八下数据分析 · 读数据入门例题",
        "url": ""
      },
      "paired_id": "vb3",
      "topic": "data"
    },
    {
      "id": "vb3",
      "group": "algebra",
      "title": "平均一样，怎样比较谁更稳定",
      "photo": null,
      "status": "八下数据分析 · 波动性变式",
      "statement": "甲做三次跳绳，成绩为 7、8、9；乙的成绩为 5、8、11。两人的平均数都是 8。按方差衡量，谁的成绩更稳定？",
      "principle": "比较围绕平均数的偏差平方的平均值。相同平均数可以有不同波动。",
      "hints": [
        "分别减去 8。",
        "偏差需平方，不能直接相加。",
        "方差越小，成绩越稳定。"
      ],
      "steps": [
        "甲的偏差为 −1、0、1，方差是 2/3。",
        "乙的偏差为 −3、0、3，方差是 6。",
        "2/3<6，所以甲更稳定。"
      ],
      "traps": [
        "平均数相同只说明水平一样，稳定程度仍可不同。"
      ],
      "verify": "把两组成绩画在同一数轴上，甲的每个成绩离 8 至多 1，乙的两边各离 3，与方差结论一致。",
      "options": [
        "甲",
        "乙",
        "一样",
        "无法比较"
      ],
      "answer": 0,
      "diagram": "algebra",
      "kind": "扩展验证",
      "stage": "变式迁移",
      "source_type": "自主扩展",
      "provenance": {
        "label": "错题对应变式",
        "detail": "八下数据分析 · 波动性变式",
        "url": ""
      },
      "paired_id": "b3",
      "topic": "data"
    },
    {
      "id": "v22",
      "group": "algebra",
      "title": "买东西先找等量，再用不等式选方案",
      "photo": null,
      "status": "自主训练 · 分式方程和费用最值",
      "statement": "甲物品每千克 a 元，乙每千克比甲贵 5 元，丙每千克是甲的 3 倍。270 元购买丙的重量等于 60 元购买乙的重量的 3 倍。共购 400 千克，乙重是丙的 2 倍，甲和丙的总重不超过乙重的 3 倍。最少花多少元？",
      "principle": "先用金额除以单价列重量方程，再用总重与比例把费用写成一个量的式子。",
      "hints": [
        "比较的是重量。乙和丙分别用多少钱除以各自单价？",
        "设丙重为 x，乙重 2x，甲重 400−3x。",
        "由不等式得到 x 的下界，代入费用式。"
      ],
      "steps": [
        "单价为正，270/(3a)=3×60/(a+5)，解得 a=5。代回，甲、乙、丙单价分别为 5、10、15 元。",
        "设丙重 x，则 400−3x+x≤3×2x，得 x≥50；甲重非负又要求 x≤400/3。",
        "费用为 5(400−3x)+10·2x+15x=2000+20x。随着 x 增大费用增加，所以最少花 3000 元。"
      ],
      "traps": [
        "单价要求为正，分式方程要回代。检查最低费用对应的三种重量是否满足限制。"
      ],
      "verify": "取甲 250、乙 100、丙 50 千克，共 400；甲加丙为 300，恰是乙的 3 倍，实付 1250+1000+750=3000 元。",
      "options": [
        "2000 元",
        "2500 元",
        "3000 元",
        "3200 元"
      ],
      "answer": 2,
      "diagram": "algebra",
      "kind": "扩展验证",
      "flow": [
        "根据重量列等式",
        "用总量和限制筛范围",
        "把费用写成一个量"
      ],
      "stage": "变式迁移",
      "source_type": "自主扩展",
      "provenance": {
        "label": "错题对应变式",
        "detail": "自主训练 · 分式方程和费用最值",
        "url": ""
      },
      "paired_id": "n49b",
      "topic": "ranges"
    },
    {
      "id": "v16",
      "group": "rotation",
      "title": "折纸之后，重叠区域怎样找",
      "photo": null,
      "status": "自主训练 · 折纸面积",
      "statement": "长方形 ABCD 中 AB=6、AD=4，在线段 AB 上取 E 使 AE=4。把纸片左侧沿折痕向右折，使 A 落到 E。折过去的部分与右侧纸片重叠的面积是多少？",
      "principle": "折痕是原点位与落点连线的垂直平分线。折叠前后的图形大小不变。",
      "hints": [
        "A、E 互为对称点，折痕和 AE 在哪个位置相交？",
        "折痕垂直于 AE，左侧原来有多宽？",
        "比较折过去的宽度与右侧纸片宽度。"
      ],
      "steps": [
        "AE 的中点 M 满足 AM=ME=2。折痕过 M 且与 AB 垂直。",
        "左侧折过去的是宽 2、高 4 的长方形。折痕右侧宽 4，足以容纳全部折过去的部分。",
        "重叠面积是 2×4=8。"
      ],
      "traps": [
        "求的是两层纸都覆盖的面积，不能扣掉或加上右侧整块。"
      ],
      "verify": "设 AB 的横坐标范围为 [0,6]，折痕为 x=2。左侧 [0,2] 对称后落在 [2,4]，与右侧 [2,6] 的交集宽为 2，高为 4。",
      "options": [
        "4",
        "8",
        "12",
        "16"
      ],
      "answer": 1,
      "diagram": "custom",
      "kind": "扩展验证",
      "figure": {
        "points": {
          "A": [
            0,
            0
          ],
          "B": [
            6,
            0
          ],
          "C": [
            6,
            4
          ],
          "D": [
            0,
            4
          ],
          "E": [
            4,
            0
          ]
        },
        "edges": [
          [
            "A",
            "E",
            "B",
            "C",
            "D",
            "A"
          ]
        ],
        "construction": {
          "points": {
            "M": [
              2,
              0
            ],
            "N": [
              2,
              4
            ],
            "F": [
              4,
              4
            ]
          },
          "aux": [
            [
              "M",
              "N"
            ],
            [
              "E",
              "F"
            ]
          ]
        }
      },
      "stage": "变式迁移",
      "source_type": "自主扩展",
      "provenance": {
        "label": "错题对应变式",
        "detail": "自主训练 · 折纸面积",
        "url": ""
      },
      "paired_id": "c4",
      "topic": "regions"
    },
    {
      "id": "m-angles-relations-p",
      "topic": "angles",
      "group": "angle",
      "status": "自主命题",
      "title": "内角、外角与多边形 · 独立练习",
      "statement": "△ABC 中 ∠A=52°、∠B=47°。延长 BC 至 D，求 ∠ACD。",
      "principle": "先标同一直线的平角，再找三角形内角和或外角等量。",
      "hints": [
        "先标同一直线的平角，再找三角形内角和或外角等量。",
        "∠C=180°−52°−47°=81°。",
        "∠ACD 与内角 C 互补。"
      ],
      "steps": [
        "∠C=180°−52°−47°=81°。",
        "∠ACD 与内角 C 互补。",
        "∠ACD=99°。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "按三角形外角等于两个不相邻内角和，52°+47°=99°。",
      "options": [
        "81°",
        "105°",
        "133°",
        "99°"
      ],
      "answer": 3,
      "diagram": "custom",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "relations",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对内角、外角与多边形设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展",
      "figure": {
        "points": {
          "A": [
            1,
            3
          ],
          "B": [
            0,
            0
          ],
          "C": [
            4,
            0
          ],
          "D": [
            6,
            0
          ]
        },
        "edges": [
          [
            "A",
            "B",
            "C",
            "A"
          ],
          [
            "C",
            "D"
          ]
        ]
      }
    },
    {
      "id": "m-angles-relations-t",
      "topic": "angles",
      "group": "angle",
      "status": "自主命题",
      "title": "内角、外角与多边形 · 变式迁移",
      "statement": "三角形三个内角的度数比为 2:3:4。最大角的一个外角是多少度？",
      "principle": "先标同一直线的平角，再找三角形内角和或外角等量。",
      "hints": [
        "先标同一直线的平角，再找三角形内角和或外角等量。",
        "总份数是 9，每份 20°。",
        "最大内角为 80°。"
      ],
      "steps": [
        "总份数是 9，每份 20°。",
        "最大内角为 80°。",
        "与它相邻的外角为 100°。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "两个较小内角为 40°、60°，相加也得到 100°。",
      "options": [
        "100°",
        "80°",
        "120°",
        "140°"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "relations",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对内角、外角与多边形设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-angles-equal-p",
      "topic": "angles",
      "group": "angle",
      "status": "自主命题",
      "title": "角平分线与等距 · 独立练习",
      "statement": "P 在 ∠AOB 的平分线上，到 OA 的垂直距离是 3。它到 OB 的距离是多少？",
      "principle": "点到角边的距离要作垂线；逆用时先确认点在角内。",
      "hints": [
        "点到角边的距离要作垂线；逆用时先确认点在角内。",
        "分别作到两边的垂线。",
        "平分线上的点到角两边等距。"
      ],
      "steps": [
        "分别作到两边的垂线。",
        "平分线上的点到角两边等距。",
        "所以第二条垂线段长为 3。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "由公共斜边 OP 和相等锐角，两个直角三角形全等。",
      "options": [
        "6",
        "√3",
        "不能确定",
        "3"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "equal",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对角平分线与等距设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-angles-equal-t",
      "topic": "angles",
      "group": "angle",
      "status": "自主命题",
      "title": "角平分线与等距 · 变式迁移",
      "statement": "P 在 ∠AOB 内部，到 OA、OB 的垂直距离均为 4。若 ∠AOP=26°，则 ∠AOB 是多少？",
      "principle": "点到角边的距离要作垂线；逆用时先确认点在角内。",
      "hints": [
        "点到角边的距离要作垂线；逆用时先确认点在角内。",
        "核对 P 在角内部。",
        "角内等距点在内角平分线上。"
      ],
      "steps": [
        "核对 P 在角内部。",
        "角内等距点在内角平分线上。",
        "两半均为 26°，故整个角为 52°。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "用公共斜边与等长直角边作 HL，直接得到两半角相等。",
      "options": [
        "52°",
        "26°",
        "64°",
        "104°"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "equal",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对角平分线与等距设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-angles-triangle-p",
      "topic": "angles",
      "group": "angle",
      "status": "自主命题",
      "title": "等腰、平行与角度综合 · 独立练习",
      "statement": "等腰 △ABC 中 AB=AC，∠A=38°，求 ∠B。",
      "principle": "先将等边看成等角，再结合平行线、外角或角平分线。",
      "hints": [
        "先将等边看成等角，再结合平行线、外角或角平分线。",
        "AB=AC，B、C 两个底角相等。",
        "两底角和为 180°−38°=142°。"
      ],
      "steps": [
        "AB=AC，B、C 两个底角相等。",
        "两底角和为 180°−38°=142°。",
        "∠B=71°。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "把 38°、71°、71° 相加，刚好 180°。",
      "options": [
        "38°",
        "76°",
        "71°",
        "142°"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "triangle",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对等腰、平行与角度综合设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-angles-triangle-t",
      "topic": "angles",
      "group": "angle",
      "status": "自主命题",
      "title": "等腰、平行与角度综合 · 变式迁移",
      "statement": "AB=AC，延长 BC 至 D，若 ∠ACD=128°，求顶角 ∠BAC。",
      "principle": "先将等边看成等角，再结合平行线、外角或角平分线。",
      "hints": [
        "先将等边看成等角，再结合平行线、外角或角平分线。",
        "C 的内角为 180°−128°=52°。",
        "B 与 C 两底角相等。"
      ],
      "steps": [
        "C 的内角为 180°−128°=52°。",
        "B 与 C 两底角相等。",
        "A 为 180°−2×52°=76°。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "外角应为 A+B=76°+52°=128°。",
      "options": [
        "52°",
        "64°",
        "104°",
        "76°"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "triangle",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对等腰、平行与角度综合设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-segments-match-p",
      "topic": "segments",
      "group": "congruence",
      "status": "自主命题",
      "title": "全等对应边与判定 · 独立练习",
      "statement": "△ABC≌△FDE，AB=7、BC=5、AC=8。求 DE。",
      "principle": "先把顶点顺序写成对应表，再核对夹角和直角。",
      "hints": [
        "先把顶点顺序写成对应表，再核对夹角和直角。",
        "按顺序 A↔F、B↔D、C↔E。",
        "DE 对应 BC。"
      ],
      "steps": [
        "按顺序 A↔F、B↔D、C↔E。",
        "DE 对应 BC。",
        "故 DE=5。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "写出对应三边 FD、DE、FE，应分别等于 7、5、8。",
      "options": [
        "7",
        "5",
        "8",
        "13"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "match",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对全等对应边与判定设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-segments-match-t",
      "topic": "segments",
      "group": "congruence",
      "status": "自主命题",
      "title": "全等对应边与判定 · 变式迁移",
      "statement": "已知 AB=DE、AC=DF。补充哪项能直接用 SAS 证明 △ABC≌△DEF？",
      "principle": "先把顶点顺序写成对应表，再核对夹角和直角。",
      "hints": [
        "先把顶点顺序写成对应表，再核对夹角和直角。",
        "AB、AC 交于 A。",
        "DE、DF 交于 D。"
      ],
      "steps": [
        "AB、AC 交于 A。",
        "DE、DF 交于 D。",
        "夹角相等才直接对应 SAS。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "如果补 BC=EF，可以用 SSS，但题目问的是 SAS。",
      "options": [
        "∠B=∠E",
        "∠C=∠F",
        "∠A=∠D",
        "BC=EF"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "match",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对全等对应边与判定设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-segments-order-p",
      "topic": "segments",
      "group": "congruence",
      "status": "自主命题",
      "title": "中点、延长线和线段差 · 独立练习",
      "statement": "A、B、C 依次共线，M 是 AC 中点。AC=14、AB=4，求 BM。",
      "principle": "写出点的先后顺序，再选线段的长度相加或相减。",
      "hints": [
        "写出点的先后顺序，再选线段的长度相加或相减。",
        "AM=7。",
        "AB=4<AM，故 B 在 A、M 之间。"
      ],
      "steps": [
        "AM=7。",
        "AB=4<AM，故 B 在 A、M 之间。",
        "BM=AM−AB=3。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "以 A 为 0、C 为 14，B=4、M=7，位置差为 3。",
      "options": [
        "7",
        "3",
        "11",
        "10"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "order",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对中点、延长线和线段差设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-segments-order-t",
      "topic": "segments",
      "group": "congruence",
      "status": "自主命题",
      "title": "中点、延长线和线段差 · 变式迁移",
      "statement": "A、B、C 共线，AC=10，M 是 AC 中点，B 在 C 的外侧且 BC=3，求 BM。",
      "principle": "写出点的先后顺序，再选线段的长度相加或相减。",
      "hints": [
        "写出点的先后顺序，再选线段的长度相加或相减。",
        "AM=MC=5。",
        "点序是 A、M、C、B。"
      ],
      "steps": [
        "AM=MC=5。",
        "点序是 A、M、C、B。",
        "BM=MC+CB=8。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "线上位置可取 A=0、M=5、C=10、B=13，位置差为 8。",
      "options": [
        "2",
        "5",
        "8",
        "13"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "order",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对中点、延长线和线段差设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-segments-bisect-p",
      "topic": "segments",
      "group": "congruence",
      "status": "自主命题",
      "title": "双等距转出线段和差 · 独立练习",
      "statement": "D 在 ∠BAC 的内部角平分线上，且 DB=DC。E、F 是 D 在射线 AB、AC 上的垂足。BE 与 CF 有何关系？",
      "principle": "用角平分线等距、垂直平分线等距，两次 HL 后检查垂足。",
      "hints": [
        "用角平分线等距、垂直平分线等距，两次 HL 后检查垂足。",
        "由角平分线得到 DE=DF。",
        "两个直角三角形的斜边 DB、DC 等长。"
      ],
      "steps": [
        "由角平分线得到 DE=DF。",
        "两个直角三角形的斜边 DB、DC 等长。",
        "HL 得 BE=CF。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "分别用 DB²−DE² 和 DC²−DF² 求平方，得到 BE²=CF²。",
      "options": [
        "BE=2CF",
        "BE=DE",
        "BE=CF",
        "无法比较"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "bisect",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对双等距转出线段和差设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-segments-bisect-t",
      "topic": "segments",
      "group": "congruence",
      "status": "自主命题",
      "title": "双等距转出线段和差 · 变式迁移",
      "statement": "B、C 在从 A 出发的两条射线上。E、F 位于对应射线上，AE=AF 且 BE=CF。若 AB=14、AC=8，且 E 在 A 与 B 之间、F 在 C 外侧，求 BE。",
      "principle": "用角平分线等距、垂直平分线等距，两次 HL 后检查垂足。",
      "hints": [
        "用角平分线等距、垂直平分线等距，两次 HL 后检查垂足。",
        "设 AE=AF=x。",
        "由点序得 BE=14−x、CF=x−8。"
      ],
      "steps": [
        "设 AE=AF=x。",
        "由点序得 BE=14−x、CF=x−8。",
        "相等解得 x=11、BE=3。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "BE=CF=3，把 AE=AF=11 代回两个端点位置。",
      "options": [
        "6",
        "11",
        "22",
        "3"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "bisect",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对双等距转出线段和差设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-transforms-turn-p",
      "topic": "transforms",
      "group": "rotation",
      "status": "自主命题",
      "title": "识别旋转中心与方向 · 独立练习",
      "statement": "P(4,1) 绕 O(0,0) 逆时针旋转 90°，求新点。",
      "principle": "用相对中心的位移作 90° 旋转，再加回中心坐标。",
      "hints": [
        "用相对中心的位移作 90° 旋转，再加回中心坐标。",
        "OP 向右 4、向上 1。",
        "逆时针后变为向上 4、向左 1。"
      ],
      "steps": [
        "OP 向右 4、向上 1。",
        "逆时针后变为向上 4、向左 1。",
        "新点为 (−1,4)。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "新旧点分别距 O 的平方都为 17，且两方向垂直。",
      "options": [
        "(1,−4)",
        "(4,−1)",
        "(−1,4)",
        "(−4,1)"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "turn",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对识别旋转中心与方向设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-transforms-turn-t",
      "topic": "transforms",
      "group": "rotation",
      "status": "自主命题",
      "title": "识别旋转中心与方向 · 变式迁移",
      "statement": "A(2,1)，P(5,3)。P 绕 A 顺时针旋转 90°，求新点。",
      "principle": "用相对中心的位移作 90° 旋转，再加回中心坐标。",
      "hints": [
        "用相对中心的位移作 90° 旋转，再加回中心坐标。",
        "AP 的相对位移为 (3,2)。",
        "顺时针变为 (2,−3)。"
      ],
      "steps": [
        "AP 的相对位移为 (3,2)。",
        "顺时针变为 (2,−3)。",
        "加回 A，得到 (4,−2)。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "AP²=13，新位移平方也为 13，夹角是 90°，方向从右上转到右下。",
      "options": [
        "(0,4)",
        "(2,−3)",
        "(3,−5)",
        "(4,−2)"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "turn",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对识别旋转中心与方向设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-transforms-fold-p",
      "topic": "transforms",
      "group": "rotation",
      "status": "自主命题",
      "title": "折痕、落点与平分 · 独立练习",
      "statement": "沿直线把 A(1,2) 折到 A′(5,2)。折痕的方程是什么？",
      "principle": "折痕是点与像连线的垂直平分线，折过去的线段保持原长度。",
      "hints": [
        "折痕是点与像连线的垂直平分线，折过去的线段保持原长度。",
        "AA′ 是水平线段。",
        "折痕过中点 (3,2) 且垂直 AA′。"
      ],
      "steps": [
        "AA′ 是水平线段。",
        "折痕过中点 (3,2) 且垂直 AA′。",
        "折痕是 x=3。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "A、A′ 到直线 x=3 的距离均为 2，且在两侧。",
      "options": [
        "y=2",
        "x=2",
        "x=3",
        "y=3"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "fold",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对折痕、落点与平分设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-transforms-fold-t",
      "topic": "transforms",
      "group": "rotation",
      "status": "自主命题",
      "title": "折痕、落点与平分 · 变式迁移",
      "statement": "矩形底边 AB=10，将 A 沿垂直于 AB 的折痕折到 AB 上的 E，若 BE=4，折痕与 AB 的交点 M 离 A 多远？",
      "principle": "折痕是点与像连线的垂直平分线，折过去的线段保持原长度。",
      "hints": [
        "折痕是点与像连线的垂直平分线，折过去的线段保持原长度。",
        "AE=AB−BE=6。",
        "M 是 AE 中点。"
      ],
      "steps": [
        "AE=AB−BE=6。",
        "M 是 AE 中点。",
        "AM=3。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "取坐标 A=0、M=3，折后到 6，与 B=10 差 4。",
      "options": [
        "2",
        "4",
        "6",
        "3"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "fold",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对折痕、落点与平分设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-transforms-equilateral-p",
      "topic": "transforms",
      "group": "rotation",
      "status": "自主命题",
      "title": "等边三角形与 60° 全等 · 独立练习",
      "statement": "等边 △ABC 中 AB=5。将线段 AB 绕 A 旋转到与 AC 重合，最小旋转角及新线段长度为？",
      "principle": "等边的 “一组相等的边与 60°” 可用来转移线段、对齐夹角。",
      "hints": [
        "等边的 “一组相等的边与 60°” 可用来转移线段、对齐夹角。",
        "等边三角形的每个内角为 60°。",
        "到 AC 的最小旋转为 ∠BAC。"
      ],
      "steps": [
        "等边三角形的每个内角为 60°。",
        "到 AC 的最小旋转为 ∠BAC。",
        "旋转保长度，仍为 5。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "等边又给 AC=AB=5，刚好落在 C。",
      "options": [
        "30°，5",
        "60°，5",
        "60°，10",
        "120°，5"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "equilateral",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对等边三角形与 60° 全等设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-transforms-equilateral-t",
      "topic": "transforms",
      "group": "rotation",
      "status": "自主命题",
      "title": "等边三角形与 60° 全等 · 变式迁移",
      "statement": "A、B、C 从左到右共线，在直线上方作等边 △ABD 与 △BCE。哪条线段与 AE 总相等？",
      "principle": "等边的 “一组相等的边与 60°” 可用来转移线段、对齐夹角。",
      "hints": [
        "等边的 “一组相等的边与 60°” 可用来转移线段、对齐夹角。",
        "绕 B 经过 60° 的同向转动把射线 BA 送至 BD，也把 BE 送至 BC。",
        "等边给 BA=BD、BE=BC。"
      ],
      "steps": [
        "绕 B 经过 60° 的同向转动把射线 BA 送至 BD，也把 BE 送至 BC。",
        "等边给 BA=BD、BE=BC。",
        "线段 AE 的像为 DC。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "用 BA=BD、BE=BC、∠ABE=∠DBC=120° 做 SAS，同样得到 AE=DC。",
      "options": [
        "AD",
        "CE",
        "CD",
        "AC"
      ],
      "answer": 2,
      "diagram": "custom",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "equilateral",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对等边三角形与 60° 全等设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展",
      "figure": {
        "points": {
          "A": [
            -3,
            0
          ],
          "B": [
            0,
            0
          ],
          "C": [
            4,
            0
          ],
          "D": [
            -1.5,
            2.59808
          ],
          "E": [
            2,
            3.4641
          ]
        },
        "edges": [
          [
            "A",
            "D",
            "B",
            "A"
          ],
          [
            "B",
            "E",
            "C",
            "B"
          ],
          [
            "A",
            "E"
          ],
          [
            "D",
            "C"
          ]
        ]
      }
    },
    {
      "id": "m-regions-bounds-p",
      "topic": "regions",
      "group": "area",
      "status": "自主命题",
      "title": "等高、换底与面积比 · 独立练习",
      "statement": "D 在 BC 上，BD=3、DC=5。求 △ABD 与 △ADC 的面积比。",
      "principle": "先找共用的高或底，再把面积比换成线段比。",
      "hints": [
        "先找共用的高或底，再把面积比换成线段比。",
        "两个底边在直线 BC 上。",
        "共用 A 到直线 BC 的高。"
      ],
      "steps": [
        "两个底边在直线 BC 上。",
        "共用 A 到直线 BC 的高。",
        "面积比为 BD:DC=3:5。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "假设共同高为 2，面积分别为 3、5。",
      "options": [
        "5:3",
        "3:5",
        "3:8",
        "9:25"
      ],
      "answer": 1,
      "diagram": "custom",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "bounds",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对等高、换底与面积比设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展",
      "figure": {
        "points": {
          "A": [
            2,
            4
          ],
          "B": [
            0,
            0
          ],
          "D": [
            3,
            0
          ],
          "C": [
            8,
            0
          ]
        },
        "edges": [
          [
            "A",
            "B",
            "D",
            "C",
            "A"
          ],
          [
            "A",
            "D"
          ]
        ]
      }
    },
    {
      "id": "m-regions-bounds-t",
      "topic": "regions",
      "group": "area",
      "status": "自主命题",
      "title": "等高、换底与面积比 · 变式迁移",
      "statement": "D 在 BC 上，△ABD 面积为 12、△ADC 面积为 18，BC=10。求 DC。",
      "principle": "先找共用的高或底，再把面积比换成线段比。",
      "hints": [
        "先找共用的高或底，再把面积比换成线段比。",
        "同高给 BD:DC=12:18=2:3。",
        "BC 的 10 个单位分作 5 份。"
      ],
      "steps": [
        "同高给 BD:DC=12:18=2:3。",
        "BC 的 10 个单位分作 5 份。",
        "DC 占 3 份，共 6。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "BD=4 时，两块三角形可用共同高 6 算出 12、18。",
      "options": [
        "4",
        "5",
        "6",
        "7.5"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "bounds",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对等高、换底与面积比设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-regions-overlap-p",
      "topic": "regions",
      "group": "area",
      "status": "自主命题",
      "title": "重叠、补形和折叠 · 独立练习",
      "statement": "两个面积分别为 24、18 的图形重叠部分为 6。它们所覆盖的总面积是多少？",
      "principle": "画出真正重叠的边界。整体扣除空白，或算两区域的交集。",
      "hints": [
        "画出真正重叠的边界。整体扣除空白，或算两区域的交集。",
        "直接加 24+18 会把重叠算两遍。",
        "覆盖的总面积只计一次。"
      ],
      "steps": [
        "直接加 24+18 会把重叠算两遍。",
        "覆盖的总面积只计一次。",
        "总面积是 24+18−6=36。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "把图形拆成不重叠的 18、12、6 三块，和为 36。",
      "options": [
        "42",
        "30",
        "36",
        "48"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "overlap",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对重叠、补形和折叠设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-regions-overlap-t",
      "topic": "regions",
      "group": "area",
      "status": "自主命题",
      "title": "重叠、补形和折叠 · 变式迁移",
      "statement": "宽为 9、高为 4 的矩形，把左侧宽 2 的纸条沿竖折痕向右折。重叠面积是多少？",
      "principle": "画出真正重叠的边界。整体扣除空白，或算两区域的交集。",
      "hints": [
        "画出真正重叠的边界。整体扣除空白，或算两区域的交集。",
        "纸条折后宽仍为 2。",
        "折痕右边剩 7，容得下整条。"
      ],
      "steps": [
        "纸条折后宽仍为 2。",
        "折痕右边剩 7，容得下整条。",
        "重叠宽 2、高 4，面积为 8。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "以左边为 x=0，折后纸条覆盖 [2,4]，右边覆盖 [2,9]，交集长度为 2。",
      "options": [
        "16",
        "28",
        "36",
        "8"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "overlap",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对重叠、补形和折叠设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-regions-scale-p",
      "topic": "regions",
      "group": "area",
      "status": "自主命题",
      "title": "面积倍率与正方形 · 独立练习",
      "statement": "一个正方形边长从 a 改为 2a，其面积变为原来的几倍？",
      "principle": "长度乘 k 时，共同缩放的面积乘 k²，先判断是否两方向都缩放。",
      "hints": [
        "长度乘 k 时，共同缩放的面积乘 k²，先判断是否两方向都缩放。",
        "原面积 a²。",
        "新面积 (2a)²。"
      ],
      "steps": [
        "原面积 a²。",
        "新面积 (2a)²。",
        "比值为 4。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "把新正方形按边长 a 分割，正好四块。",
      "options": [
        "4",
        "2",
        "8",
        "1/4"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "scale",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对面积倍率与正方形设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-regions-scale-t",
      "topic": "regions",
      "group": "area",
      "status": "自主命题",
      "title": "面积倍率与正方形 · 变式迁移",
      "statement": "一个矩形只有长加倍，宽保持原值。其面积变为原来的几倍？",
      "principle": "长度乘 k 时，共同缩放的面积乘 k²，先判断是否两方向都缩放。",
      "hints": [
        "长度乘 k 时，共同缩放的面积乘 k²，先判断是否两方向都缩放。",
        "面积是长乘宽。",
        "只有一个因子乘 2。"
      ],
      "steps": [
        "面积是长乘宽。",
        "只有一个因子乘 2。",
        "新面积是原来的 2 倍。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "取 3×4 和 6×4，两面积分别为 12、24。",
      "options": [
        "4",
        "2",
        "1/2",
        "1"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "scale",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对面积倍率与正方形设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-locations-axis-p",
      "topic": "locations",
      "group": "coordinate",
      "status": "自主命题",
      "title": "坐标对称、象限与距离 · 独立练习",
      "statement": "点 P(−3,5) 关于 y 轴的对称点是？",
      "principle": "对称轴上所对应的坐标不变；距离用非负值。",
      "hints": [
        "对称轴上所对应的坐标不变；距离用非负值。",
        "y 轴是竖直线。",
        "对称保留纵坐标 5，横坐标变号。"
      ],
      "steps": [
        "y 轴是竖直线。",
        "对称保留纵坐标 5，横坐标变号。",
        "得到 (3,5)。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "两个点的中点 (0,5) 在 y 轴上，连线水平。",
      "options": [
        "(−3,−5)",
        "(3,5)",
        "(3,−5)",
        "(5,−3)"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "axis",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对坐标对称、象限与距离设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-locations-axis-t",
      "topic": "locations",
      "group": "coordinate",
      "status": "自主命题",
      "title": "坐标对称、象限与距离 · 变式迁移",
      "statement": "P(a−2,3) 关于 y 轴的对称点位于第二象限，求 a 的范围。",
      "principle": "对称轴上所对应的坐标不变；距离用非负值。",
      "hints": [
        "对称轴上所对应的坐标不变；距离用非负值。",
        "新横坐标为 2−a，纵坐标为 3。",
        "第二象限横负纵正。"
      ],
      "steps": [
        "新横坐标为 2−a，纵坐标为 3。",
        "第二象限横负纵正。",
        "2−a<0，故 a>2。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "取 a=3，新点 (−1,3)；a=2 时在轴上，故排除等号。",
      "options": [
        "a<2",
        "a≥2",
        "a>2",
        "a≠2"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "axis",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对坐标对称、象限与距离设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-locations-cases-p",
      "topic": "locations",
      "group": "coordinate",
      "status": "自主命题",
      "title": "点位存在性与分类 · 独立练习",
      "statement": "A(0,0)、B(6,0)。点 P 到 A、B 等距且距 x 轴 2，所有 P 的坐标是？",
      "principle": "根据距离与图形约束写出所有候选，再代回象限或线段范围。",
      "hints": [
        "根据距离与图形约束写出所有候选，再代回象限或线段范围。",
        "到 A、B 等距，P 在垂直平分线上，x=3。",
        "到 x 轴距离为 2，故 |y|=2。"
      ],
      "steps": [
        "到 A、B 等距，P 在垂直平分线上，x=3。",
        "到 x 轴距离为 2，故 |y|=2。",
        "有两个交点。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "代入两个点，两边距离的平方都为 13。",
      "options": [
        "(2,3)、(−2,3)",
        "仅 (3,2)",
        "(3,2)、(3,−2)",
        "(6,2)、(6,−2)"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "cases",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对点位存在性与分类设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-locations-cases-t",
      "topic": "locations",
      "group": "coordinate",
      "status": "自主命题",
      "title": "点位存在性与分类 · 变式迁移",
      "statement": "A(0,0)、B(4,0)。x 轴上的 P 到 B 的距离是 3，且 P 不在 AB 上。求 P。",
      "principle": "根据距离与图形约束写出所有候选，再代回象限或线段范围。",
      "hints": [
        "根据距离与图形约束写出所有候选，再代回象限或线段范围。",
        "|x−4|=3，候选 x=1 或 7。",
        "x=1 在线段 AB 内。"
      ],
      "steps": [
        "|x−4|=3，候选 x=1 或 7。",
        "x=1 在线段 AB 内。",
        "只保留 (7,0)。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "从 B 向左 3 得 1，向右 3 得 7，只有右侧越过 B。",
      "options": [
        "(1,0)",
        "(1,0) 或 (7,0)",
        "(−3,0)",
        "(7,0)"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "cases",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对点位存在性与分类设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-locations-right-p",
      "topic": "locations",
      "group": "coordinate",
      "status": "自主命题",
      "title": "直角位置与长度核验 · 独立练习",
      "statement": "A(0,0)、B(4,0)、P(0,3)。△ABP 的直角在哪里？",
      "principle": "给定点和移动点先确定候选，再用三边平方核实直角所在顶点。",
      "hints": [
        "给定点和移动点先确定候选，再用三边平方核实直角所在顶点。",
        "AB 水平。",
        "AP 竖直。"
      ],
      "steps": [
        "AB 水平。",
        "AP 竖直。",
        "两条边在 A 垂直。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "AB²+AP²=16+9=25=BP²，斜边为 BP。",
      "options": [
        "B",
        "P",
        "A",
        "没有直角"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "right",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对直角位置与长度核验设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-locations-right-t",
      "topic": "locations",
      "group": "coordinate",
      "status": "自主命题",
      "title": "直角位置与长度核验 · 变式迁移",
      "statement": "A(−1,0)、B(3,0)，令 P 位于直线 x=1。若以 P 为直角顶点且 PA=PB，求所有 P。",
      "principle": "给定点和移动点先确定候选，再用三边平方核实直角所在顶点。",
      "hints": [
        "给定点和移动点先确定候选，再用三边平方核实直角所在顶点。",
        "AB=4，且 P 在 AB 的垂直平分线上。",
        "由勾股，2(4+y²)=16。"
      ],
      "steps": [
        "AB=4，且 P 在 AB 的垂直平分线上。",
        "由勾股，2(4+y²)=16。",
        "所以 y=±2。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "两个候选均有 PA²=PB²=8，和等于 AB²=16。",
      "options": [
        "(1,4)、(1,−4)",
        "仅 (1,2)",
        "不存在",
        "(1,2)、(1,−2)"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "right",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对直角位置与长度核验设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-trips-turn-p",
      "topic": "trips",
      "group": "motion",
      "status": "自主命题",
      "title": "折返时刻和分段位置 · 独立练习",
      "statement": "点 P 以每秒 3 米从 0 出发，到 18 米处立即原速返回。第 8 秒所处的位置是？",
      "principle": "到达折返点前位置增加，折返后位置减少，每段分别算。",
      "hints": [
        "到达折返点前位置增加，折返后位置减少，每段分别算。",
        "到折返点用 6 秒。",
        "第 8 秒已经在返程，返程用时 2 秒。"
      ],
      "steps": [
        "到折返点用 6 秒。",
        "第 8 秒已经在返程，返程用时 2 秒。",
        "用终点距离减去已返回的 6 米，得 12 米。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "返程位置为 36−3t，代 t=8 得 12 米。",
      "options": [
        "18 米",
        "12 米",
        "24 米",
        "0 米"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "turn",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对折返时刻和分段位置设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-trips-turn-t",
      "topic": "trips",
      "group": "motion",
      "status": "自主命题",
      "title": "折返时刻和分段位置 · 变式迁移",
      "statement": "点 P 从 0 出发，以每秒 4 米走至 20 米处并立即原速返回。到终点折返以后，P 在第几秒位于 8 米处？",
      "principle": "到达折返点前位置增加，折返后位置减少，每段分别算。",
      "hints": [
        "到达折返点前位置增加，折返后位置减少，每段分别算。",
        "走完全程的一半用 5 秒。",
        "返程已走 12 米，用 3 秒。"
      ],
      "steps": [
        "走完全程的一半用 5 秒。",
        "返程已走 12 米，用 3 秒。",
        "从出发到此刻共 8 秒。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "返程位置为 40−4t，把 t=8 代入恰为 8 米。",
      "options": [
        "2",
        "5",
        "8",
        "10"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "turn",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对折返时刻和分段位置设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-trips-meet-p",
      "topic": "trips",
      "group": "motion",
      "status": "自主命题",
      "title": "相遇、追及和同段检查 · 独立练习",
      "statement": "甲、乙同时从相距 30 米的两端相向而行，速度分别是 2、3 米/秒。几秒相遇？",
      "principle": "先看方向，迎面用速度和，同向追及用速度差。",
      "hints": [
        "先看方向，迎面用速度和，同向追及用速度差。",
        "相向速度和为 5。",
        "消去的总间距为 30。"
      ],
      "steps": [
        "相向速度和为 5。",
        "消去的总间距为 30。",
        "所需 30÷5=6 秒。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "相遇时两人分别走 12 和 18 米，总和是 30。",
      "options": [
        "10",
        "6",
        "12",
        "15"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "meet",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对相遇、追及和同段检查设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-trips-meet-t",
      "topic": "trips",
      "group": "motion",
      "status": "自主命题",
      "title": "相遇、追及和同段检查 · 变式迁移",
      "statement": "同向行走时乙在甲前面 12 米，甲、乙速度分别为 5、3 米/秒。甲何时追上？",
      "principle": "先看方向，迎面用速度和，同向追及用速度差。",
      "hints": [
        "先看方向，迎面用速度和，同向追及用速度差。",
        "甲每秒多走 2 米。",
        "要缩短的间距为 12 米。"
      ],
      "steps": [
        "甲每秒多走 2 米。",
        "要缩短的间距为 12 米。",
        "12÷2=6 秒。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "取甲初始位置 0，t=6 时甲 30 米，乙 12+18=30 米。",
      "options": [
        "1.5 秒",
        "4 秒",
        "6 秒",
        "2.4 秒"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "meet",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对相遇、追及和同段检查设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-trips-edges-p",
      "topic": "trips",
      "group": "motion",
      "status": "自主命题",
      "title": "端点与同一位置出现多次 · 独立练习",
      "statement": "P 从 0 出发以 2 米/秒走到 12 后原速返回。它在哪些时刻位于 8 米处？",
      "principle": "先列去程与回程候选，同一个折返点按同一时刻计。",
      "hints": [
        "先列去程与回程候选，同一个折返点按同一时刻计。",
        "去程 t=8÷2=4。",
        "第 6 秒折返，回到 8 用 2 秒。"
      ],
      "steps": [
        "去程 t=8÷2=4。",
        "第 6 秒折返，回到 8 用 2 秒。",
        "因此回程是第 8 秒。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "去程位置 2t=8，回程位置 24−2t=8。",
      "options": [
        "只有第 4 秒",
        "第 4、6 秒",
        "第 4、8 秒",
        "第 6、8 秒"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "edges",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对端点与同一位置出现多次设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-trips-edges-t",
      "topic": "trips",
      "group": "motion",
      "status": "自主命题",
      "title": "端点与同一位置出现多次 · 变式迁移",
      "statement": "P 以 4 米/秒从 0 走到 20 后原速返到 0。全程中 P 在折返点 20 处多少次？",
      "principle": "先列去程与回程候选，同一个折返点按同一时刻计。",
      "hints": [
        "先列去程与回程候选，同一个折返点按同一时刻计。",
        "第 5 秒到达 20。",
        "去程末端和回程开始是同一时刻。"
      ],
      "steps": [
        "第 5 秒到达 20。",
        "去程末端和回程开始是同一时刻。",
        "全程只计一次。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "位置 4t 与 40−4t 分别等于 20 时，均只得 t=5。",
      "options": [
        "2 次",
        "0 次",
        "4 次",
        "1 次"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "edges",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对端点与同一位置出现多次设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-drawings-reflect-p",
      "topic": "drawings",
      "group": "grid",
      "status": "自主命题",
      "title": "方格上的轴对称和中点 · 独立练习",
      "statement": "方格中点 B(5,2) 关于直线 x=3 的对称点 D 是？",
      "principle": "用连线垂直及其中点在对称轴上双重核验镜像。",
      "hints": [
        "用连线垂直及其中点在对称轴上双重核验镜像。",
        "B 离竖轴向右 2 格。",
        "对称后在轴左 2 格，同一高度。"
      ],
      "steps": [
        "B 离竖轴向右 2 格。",
        "对称后在轴左 2 格，同一高度。",
        "D=(1,2)。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "BD 的中点为 (3,2)，且 BD 水平。",
      "options": [
        "(3,2)",
        "(5,4)",
        "(−1,2)",
        "(1,2)"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "reflect",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对方格上的轴对称和中点设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-drawings-reflect-t",
      "topic": "drawings",
      "group": "grid",
      "status": "自主命题",
      "title": "方格上的轴对称和中点 · 变式迁移",
      "statement": "A(1,1)、B(5,3)。在方格中只用无刻度直尺找 AB 的中点。用什么连线？",
      "principle": "用连线垂直及其中点在对称轴上双重核验镜像。",
      "hints": [
        "用连线垂直及其中点在对称轴上双重核验镜像。",
        "把 A、B 作成同一矩形的对角。",
        "另两个格点是 (1,3)、(5,1)。"
      ],
      "steps": [
        "把 A、B 作成同一矩形的对角。",
        "另两个格点是 (1,3)、(5,1)。",
        "两条对角线的交点就是 AB 中点。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "直接把两个端点坐标分别平均，得中点 (3,2)，也在另一条对角线上。",
      "options": [
        "画以 AB 为对角线的矩形，再连另一条对角线",
        "连原点和 B",
        "只画过 A 的水平线",
        "从 B 随意画一条斜线"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "reflect",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对方格上的轴对称和中点设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-drawings-perp-p",
      "topic": "drawings",
      "group": "grid",
      "status": "自主命题",
      "title": "用格点连平行线或垂线 · 独立练习",
      "statement": "A(1,1)、B(4,3)。从格点 C(1,4) 出发，哪个格点 D 使 CD 是 AB 的平行线方向？",
      "principle": "平行取成比例的步长，垂直把横纵步长交换并改变一个方向。",
      "hints": [
        "平行取成比例的步长，垂直把横纵步长交换并改变一个方向。",
        "AB 向右 3、向上 2。",
        "从 C 走相同步长。"
      ],
      "steps": [
        "AB 向右 3、向上 2。",
        "从 C 走相同步长。",
        "因此 D=(4,6)。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "两个位移同为 (3,2)，且两条直线经过不同点。",
      "options": [
        "(4,6)",
        "(3,7)",
        "(4,2)",
        "(2,6)"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "perp",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对用格点连平行线或垂线设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-drawings-perp-t",
      "topic": "drawings",
      "group": "grid",
      "status": "自主命题",
      "title": "用格点连平行线或垂线 · 变式迁移",
      "statement": "A(1,2)、B(5,1)，在 0≤x,y≤6 的方格内找另一个格点 F 使 BF⊥AB。",
      "principle": "平行取成比例的步长，垂直把横纵步长交换并改变一个方向。",
      "hints": [
        "平行取成比例的步长，垂直把横纵步长交换并改变一个方向。",
        "AB 位移为 (4,−1)。",
        "垂直方向可取 (1,4)。"
      ],
      "steps": [
        "AB 位移为 (4,−1)。",
        "垂直方向可取 (1,4)。",
        "从 B 移动后得到 (6,5)。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "AB²=BF²=17，AF²=34，因此直角在 B。",
      "options": [
        "(4,5)",
        "(6,5)",
        "(6,4)",
        "(5,5)"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "perp",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对用格点连平行线或垂线设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-drawings-short-p",
      "topic": "drawings",
      "group": "grid",
      "status": "自主命题",
      "title": "反射、平移与最短路边界 · 独立练习",
      "statement": "A(2,4)、B(2,0)，P 在 y 轴上。使 PA+PB 最小的 P 是？",
      "principle": "把折线展开为线段；检查交点是否在允许的线段或射线上。",
      "hints": [
        "把折线展开为线段；检查交点是否在允许的线段或射线上。",
        "反射 A 得 A′(−2,4)。",
        "连 A′B，和 y 轴交于中点 (0,2)。"
      ],
      "steps": [
        "反射 A 得 A′(−2,4)。",
        "连 A′B，和 y 轴交于中点 (0,2)。",
        "此时 PA′+PB=A′B 最短。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "PA、PB 均为 √8，总和为 √32，正等于 A′B。",
      "options": [
        "(0,4)",
        "(0,2)",
        "(0,0)",
        "(2,2)"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "short",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对反射、平移与最短路边界设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-drawings-short-t",
      "topic": "drawings",
      "group": "grid",
      "status": "自主命题",
      "title": "反射、平移与最短路边界 · 变式迁移",
      "statement": "A(2,5)、B(4,4)，P 只允许在 y 轴上 0≤y≤2。使 PA+PB 最小的是哪点？",
      "principle": "把折线展开为线段；检查交点是否在允许的线段或射线上。",
      "hints": [
        "把折线展开为线段；检查交点是否在允许的线段或射线上。",
        "A、B 都比允许范围最高处更高。",
        "P 往上时两条线段竖向差都减小，横向差不变。"
      ],
      "steps": [
        "A、B 都比允许范围最高处更高。",
        "P 往上时两条线段竖向差都减小，横向差不变。",
        "因此取最高端点 (0,2)。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "勾股验证两段距离的平方为 4+(5−y)² 和 16+(4−y)²，均随该区间的 y 增大而减小。",
      "options": [
        "(0,0)",
        "(0,1)",
        "(0,2)",
        "(0,9/2)"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "short",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对反射、平移与最短路边界设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-expressions-powers-p",
      "topic": "expressions",
      "group": "algebra",
      "status": "自主命题",
      "title": "幂的运算与系数 · 独立练习",
      "statement": "化简 (−2x³)²。",
      "principle": "分别处理系数、字母指数和负号，辨别积的乘方与幂的乘法。",
      "hints": [
        "分别处理系数、字母指数和负号，辨别积的乘方与幂的乘法。",
        "(−2)²=4。",
        "(x³)²=x⁶。"
      ],
      "steps": [
        "(−2)²=4。",
        "(x³)²=x⁶。",
        "乘起来为 4x⁶。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "取 x=2，原式 (−16)²=256，新式 4×64=256。",
      "options": [
        "−4x⁶",
        "4x⁶",
        "2x⁶",
        "4x⁵"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "powers",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对幂的运算与系数设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-expressions-powers-t",
      "topic": "expressions",
      "group": "algebra",
      "status": "自主命题",
      "title": "幂的运算与系数 · 变式迁移",
      "statement": "化简 (−3a²b)²·2ab。",
      "principle": "分别处理系数、字母指数和负号，辨别积的乘方与幂的乘法。",
      "hints": [
        "分别处理系数、字母指数和负号，辨别积的乘方与幂的乘法。",
        "先平方，得 9a⁴b²。",
        "同底数幂相乘，指数相加。"
      ],
      "steps": [
        "先平方，得 9a⁴b²。",
        "同底数幂相乘，指数相加。",
        "得 18a⁵b³。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "a=1、b=2 时，两式均为 144。",
      "options": [
        "−18a⁵b³",
        "18a⁴b²",
        "18a⁵b³",
        "12a⁵b³"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "powers",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对幂的运算与系数设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-expressions-identity-p",
      "topic": "expressions",
      "group": "algebra",
      "status": "自主命题",
      "title": "平方差、完全平方与整体代入 · 独立练习",
      "statement": "计算 99×101。",
      "principle": "根据结构决定展开、因式分解还是直接使用整体关系。",
      "hints": [
        "根据结构决定展开、因式分解还是直接使用整体关系。",
        "写成 (100−1)(100+1)。",
        "用平方差得 100²−1²。"
      ],
      "steps": [
        "写成 (100−1)(100+1)。",
        "用平方差得 100²−1²。",
        "结果 9999。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "101×(100−1)=10100−101=9999。",
      "options": [
        "10001",
        "9900",
        "10100",
        "9999"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "identity",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对平方差、完全平方与整体代入设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-expressions-identity-t",
      "topic": "expressions",
      "group": "algebra",
      "status": "自主命题",
      "title": "平方差、完全平方与整体代入 · 变式迁移",
      "statement": "已知 a+b=8、ab=11。求 a²+b²。",
      "principle": "根据结构决定展开、因式分解还是直接使用整体关系。",
      "hints": [
        "根据结构决定展开、因式分解还是直接使用整体关系。",
        "(a+b)²=a²+2ab+b²。",
        "移项得到 a²+b²=(a+b)²−2ab。"
      ],
      "steps": [
        "(a+b)²=a²+2ab+b²。",
        "移项得到 a²+b²=(a+b)²−2ab。",
        "代入得 64−22=42。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "(a−b)²=64−44=20，再用 20+2ab=42。",
      "options": [
        "42",
        "53",
        "64",
        "86"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "identity",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对平方差、完全平方与整体代入设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-expressions-fraction-p",
      "topic": "expressions",
      "group": "algebra",
      "status": "自主命题",
      "title": "分式定义域、约分与通分 · 独立练习",
      "statement": "化简 (x²−16)/(x−4)，并写出原式限制。",
      "principle": "先列原分母限制，通分按整体乘因子，约分只约公因式。",
      "hints": [
        "先列原分母限制，通分按整体乘因子，约分只约公因式。",
        "原分母要求 x≠4。",
        "分子分解成 (x−4)(x+4)。"
      ],
      "steps": [
        "原分母要求 x≠4。",
        "分子分解成 (x−4)(x+4)。",
        "约去非零公因式后得 x+4，限制保留。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "取 x=6 原式=20/2=10；在 x=4 处原式无定义。",
      "options": [
        "x+4，任意实数",
        "x−4，x≠4",
        "x+4，x≠−4",
        "x+4，x≠4"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "fraction",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对分式定义域、约分与通分设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-expressions-fraction-t",
      "topic": "expressions",
      "group": "algebra",
      "status": "自主命题",
      "title": "分式定义域、约分与通分 · 变式迁移",
      "statement": "化简 1/(x−1)+1/(x+1)。",
      "principle": "先列原分母限制，通分按整体乘因子，约分只约公因式。",
      "hints": [
        "先列原分母限制，通分按整体乘因子，约分只约公因式。",
        "原分母限制是 x≠±1。",
        "通分后分子 (x+1)+(x−1)=2x。"
      ],
      "steps": [
        "原分母限制是 x≠±1。",
        "通分后分子 (x+1)+(x−1)=2x。",
        "分母为 x²−1。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "x=2 时原式 1+1/3=4/3，新式也为 4/3。",
      "options": [
        "2x/(x²−1)，x≠±1",
        "2/(x²−1)，x≠±1",
        "2x/(x²−1)，x≠1",
        "1/x，x≠0"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "fraction",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对分式定义域、约分与通分设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-ranges-integer-p",
      "topic": "ranges",
      "group": "algebra",
      "status": "自主命题",
      "title": "开闭端点、整数解及参数 · 独立练习",
      "statement": "不等式组 x>1、x≤5 有几个整数解？",
      "principle": "先确定可取的最小或最大整数，再倒推参数端点能否取等。",
      "hints": [
        "先确定可取的最小或最大整数，再倒推参数端点能否取等。",
        "x=1 被排除。",
        "x=5 可以取。"
      ],
      "steps": [
        "x=1 被排除。",
        "x=5 可以取。",
        "解为 2、3、4、5，共 4 个。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "逐个检查边界 x=1 不合、x=5 合、x=6 不合。",
      "options": [
        "3",
        "4",
        "5",
        "6"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "integer",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对开闭端点、整数解及参数设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-ranges-integer-t",
      "topic": "ranges",
      "group": "algebra",
      "status": "自主命题",
      "title": "开闭端点、整数解及参数 · 变式迁移",
      "statement": "不等式组 a<x≤6 恰有三个整数解。求 a 的范围。",
      "principle": "先确定可取的最小或最大整数，再倒推参数端点能否取等。",
      "hints": [
        "先确定可取的最小或最大整数，再倒推参数端点能否取等。",
        "最小整数解须为 4。",
        "排除 3 要 a≥3。"
      ],
      "steps": [
        "最小整数解须为 4。",
        "排除 3 要 a≥3。",
        "保留 4 要 a<4。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "a=3 得 4、5、6；a=4 只有 5、6；在两者之间不变。",
      "options": [
        "3<a≤4",
        "4≤a<5",
        "3≤a<4",
        "a=3"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "integer",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对开闭端点、整数解及参数设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-ranges-equation-p",
      "topic": "ranges",
      "group": "algebra",
      "status": "自主命题",
      "title": "分式方程验根与参数筛选 · 独立练习",
      "statement": "解 3/(x−1)=1。",
      "principle": "去分母前记住限制，变形后把候选代回原式。",
      "hints": [
        "去分母前记住限制，变形后把候选代回原式。",
        "原式要求 x≠1。",
        "去分母得 3=x−1。"
      ],
      "steps": [
        "原式要求 x≠1。",
        "去分母得 3=x−1。",
        "x=4 合条件。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "3/(4−1)=1。",
      "options": [
        "x=2",
        "x=1",
        "x=4",
        "无解"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "equation",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对分式方程验根与参数筛选设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-ranges-equation-t",
      "topic": "ranges",
      "group": "algebra",
      "status": "自主命题",
      "title": "分式方程验根与参数筛选 · 变式迁移",
      "statement": "解 (x−2)/(x−2)=3/(x−2)。",
      "principle": "去分母前记住限制，变形后把候选代回原式。",
      "hints": [
        "去分母前记住限制，变形后把候选代回原式。",
        "先列 x≠2。",
        "去分母得 x−2=3。"
      ],
      "steps": [
        "先列 x≠2。",
        "去分母得 x−2=3。",
        "x=5 合作原分母限制。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "代 x=5，两边均为 1。",
      "options": [
        "x=3",
        "x=2",
        "无解",
        "x=5"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "equation",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对分式方程验根与参数筛选设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-ranges-minimum-p",
      "topic": "ranges",
      "group": "algebra",
      "status": "自主命题",
      "title": "最值与能否取到 · 独立练习",
      "statement": "实数 x 任取，(x−3)²+2 的最小值是多少？",
      "principle": "先找理论边界，再把取等值代回约束检验。",
      "hints": [
        "先找理论边界，再把取等值代回约束检验。",
        "平方项非负。",
        "下界是 2。"
      ],
      "steps": [
        "平方项非负。",
        "下界是 2。",
        "取 x=3 能达到 2。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "代入 x=3，得到 0+2=2。",
      "options": [
        "0",
        "2",
        "3",
        "5"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "minimum",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对最值与能否取到设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-ranges-minimum-t",
      "topic": "ranges",
      "group": "algebra",
      "status": "自主命题",
      "title": "最值与能否取到 · 变式迁移",
      "statement": "若 x>3，(x−3)²+2 有最小值吗？",
      "principle": "先找理论边界，再把取等值代回约束检验。",
      "hints": [
        "先找理论边界，再把取等值代回约束检验。",
        "算式始终大于 2。",
        "取 x=3 才等于 2，但该点被排除。"
      ],
      "steps": [
        "算式始终大于 2。",
        "取 x=3 才等于 2，但该点被排除。",
        "对任何允许值，令 x 到 3 的距离减半，结果都会更小。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "如 x=4 得 3、x=3.5 得 2.25，能逼近 2，却不能取到 2。",
      "options": [
        "最小值是 2",
        "最小值是 3",
        "没有最小值",
        "最小值是 0"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "minimum",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对最值与能否取到设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-roots-domain-p",
      "topic": "roots",
      "group": "algebra",
      "status": "自主命题",
      "title": "二次根式的取值范围 · 独立练习",
      "statement": "√(x+3) 在实数范围内有意义，求 x 的范围。",
      "principle": "普通根号要求被开方数非负；根号作为分母时被开方数必须为正。",
      "hints": [
        "普通根号要求被开方数非负；根号作为分母时被开方数必须为正。",
        "要求 x+3≥0。",
        "移项得到 x≥−3。"
      ],
      "steps": [
        "要求 x+3≥0。",
        "移项得到 x≥−3。",
        "边界 x=−3 可取，根式等于 0。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "x=−4 时被开方数为 −1，排除；x=−3 时为 √0。",
      "options": [
        "x>−3",
        "x≤−3",
        "x≥3",
        "x≥−3"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "domain",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对二次根式的取值范围设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-roots-domain-t",
      "topic": "roots",
      "group": "algebra",
      "status": "自主命题",
      "title": "二次根式的取值范围 · 变式迁移",
      "statement": "1/√(2x−6) 有意义，求 x 的范围。",
      "principle": "普通根号要求被开方数非负；根号作为分母时被开方数必须为正。",
      "hints": [
        "普通根号要求被开方数非负；根号作为分母时被开方数必须为正。",
        "根号有意义要求 2x−6≥0。",
        "根号在分母上，还不能为 0。"
      ],
      "steps": [
        "根号有意义要求 2x−6≥0。",
        "根号在分母上，还不能为 0。",
        "合并得 2x−6>0，即 x>3。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "x=3 分母为 0；x=4 时为 1/√2，可以取。",
      "options": [
        "x>3",
        "x≥3",
        "x<3",
        "x≠3"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "domain",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对二次根式的取值范围设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-roots-simplify-p",
      "topic": "roots",
      "group": "algebra",
      "status": "自主命题",
      "title": "最简根式与同类根式 · 独立练习",
      "statement": "化简 √50。",
      "principle": "提取平方因子后再合并，√(u²)=|u|。",
      "hints": [
        "提取平方因子后再合并，√(u²)=|u|。",
        "50=25×2。",
        "√25=5。"
      ],
      "steps": [
        "50=25×2。",
        "√25=5。",
        "所以结果为 5√2。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "(5√2)²=50，且 5√2 非负。",
      "options": [
        "25√2",
        "5√2",
        "10√5",
        "2√5"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "simplify",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对最简根式与同类根式设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-roots-simplify-t",
      "topic": "roots",
      "group": "algebra",
      "status": "自主命题",
      "title": "最简根式与同类根式 · 变式迁移",
      "statement": "化简 √18+√8−√2。",
      "principle": "提取平方因子后再合并，√(u²)=|u|。",
      "hints": [
        "提取平方因子后再合并，√(u²)=|u|。",
        "√18=3√2、√8=2√2。",
        "三项是同类根式。"
      ],
      "steps": [
        "√18=3√2、√8=2√2。",
        "三项是同类根式。",
        "合并为 (3+2−1)√2=4√2。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "用 √2≈1.414 核对原式约为 5.656。",
      "options": [
        "3√2",
        "5√2",
        "4√2",
        "√24"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "simplify",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对最简根式与同类根式设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-roots-product-p",
      "topic": "roots",
      "group": "algebra",
      "status": "自主命题",
      "title": "根式乘除、比较与距离 · 独立练习",
      "statement": "计算 √6×√24。",
      "principle": "乘除时先查根号范围，再用平方或勾股核验。",
      "hints": [
        "乘除时先查根号范围，再用平方或勾股核验。",
        "两个被开方数均非负。",
        "乘积是 √(6×24)=√144。"
      ],
      "steps": [
        "两个被开方数均非负。",
        "乘积是 √(6×24)=√144。",
        "结果 12。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "√24=2√6，所以乘积也可写为 2×6。",
      "options": [
        "12",
        "6",
        "√30",
        "24"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "product",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对根式乘除、比较与距离设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-roots-product-t",
      "topic": "roots",
      "group": "algebra",
      "status": "自主命题",
      "title": "根式乘除、比较与距离 · 变式迁移",
      "statement": "比较 3√2 与 √19 的大小。",
      "principle": "乘除时先查根号范围，再用平方或勾股核验。",
      "hints": [
        "乘除时先查根号范围，再用平方或勾股核验。",
        "两者都为正，平方可以保留大小方向。",
        "(3√2)²=18，另一个平方为 19。"
      ],
      "steps": [
        "两者都为正，平方可以保留大小方向。",
        "(3√2)²=18，另一个平方为 19。",
        "所以 3√2 较小。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "把 3√2 写成 √18，直接比较被开方数。",
      "options": [
        "3√2=√19",
        "3√2<√19",
        "3√2>√19",
        "无法比较"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "product",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对根式乘除、比较与距离设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-functions-read-p",
      "topic": "functions",
      "group": "motion",
      "status": "自主命题",
      "title": "读图表、看起点和变化量 · 独立练习",
      "statement": "某水箱开始有 12 升水，每分钟匀速流入 4 升。经过 3 分钟，求水量。",
      "principle": "把 x=0 的值与每增加一个单位的变化分开。",
      "hints": [
        "把 x=0 的值与每增加一个单位的变化分开。",
        "开始水量为 12 升。",
        "经过 3 分钟增加 12 升，每分钟增加 4 升。"
      ],
      "steps": [
        "开始水量为 12 升。",
        "经过 3 分钟增加 12 升，每分钟增加 4 升。",
        "公式为 y=12+4t，3 分钟后有 24 升。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "检查 t=0 得 12，t=3 得 24，差 12 除以 3 得 4。",
      "options": [
        "15 升",
        "24 升",
        "12 升",
        "16 升"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "read",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对读图表、看起点和变化量设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-functions-read-t",
      "topic": "functions",
      "group": "motion",
      "status": "自主命题",
      "title": "读图表、看起点和变化量 · 变式迁移",
      "statement": "水箱开始有 8 升水。5 分钟后有 23 升，期间匀速进水。求 t 分钟后的水量 y。",
      "principle": "把 x=0 的值与每增加一个单位的变化分开。",
      "hints": [
        "把 x=0 的值与每增加一个单位的变化分开。",
        "开始水量为 8 升。",
        "经过 5 分钟增加 15 升，每分钟增加 3 升。"
      ],
      "steps": [
        "开始水量为 8 升。",
        "经过 5 分钟增加 15 升，每分钟增加 3 升。",
        "公式为 y=8+3t，5 分钟后有 23 升。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "检查 t=0 得 8，t=5 得 23，差 15 除以 5 得 3。",
      "options": [
        "y=3+8t",
        "y=3t",
        "y=8+3t",
        "y=8+5t"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "read",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对读图表、看起点和变化量设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-functions-fit-p",
      "topic": "functions",
      "group": "motion",
      "status": "自主命题",
      "title": "用两点求一次函数 · 独立练习",
      "statement": "某一次函数图像经过 (0,3)、(2,7)，求解析式。",
      "principle": "先用两点的纵向变化除以横向变化，再代点求常数项。",
      "hints": [
        "先用两点的纵向变化除以横向变化，再代点求常数项。",
        "经过 (0,3)，所以 b=3。",
        "横向增 2，纵向增 4，斜率为 2。"
      ],
      "steps": [
        "经过 (0,3)，所以 b=3。",
        "横向增 2，纵向增 4，斜率为 2。",
        "得到 y=2x+3。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "x=0、2 时，函数值分别为 3、7。",
      "options": [
        "y=2x+3",
        "y=3x+2",
        "y=2x+7",
        "y=4x+3"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "fit",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对用两点求一次函数设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-functions-fit-t",
      "topic": "functions",
      "group": "motion",
      "status": "自主命题",
      "title": "用两点求一次函数 · 变式迁移",
      "statement": "一次函数经过 (1,5)、(3,9)，求解析式。",
      "principle": "先用两点的纵向变化除以横向变化，再代点求常数项。",
      "hints": [
        "先用两点的纵向变化除以横向变化，再代点求常数项。",
        "两点纵差 4、横差 2，因此 k=2。",
        "代入 5=2×1+b，得 b=3。"
      ],
      "steps": [
        "两点纵差 4、横差 2，因此 k=2。",
        "代入 5=2×1+b，得 b=3。",
        "解析式为 y=2x+3。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "直接代入两点，得到的纵坐标分别为 5、9。",
      "options": [
        "y=2x+5",
        "y=2x+3",
        "y=4x+1",
        "y=3x+2"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "fit",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对用两点求一次函数设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-functions-compare-p",
      "topic": "functions",
      "group": "motion",
      "status": "自主命题",
      "title": "比较方案、交点及分段 · 独立练习",
      "statement": "收费 A 为 8+3x 元，B 为 5x 元，x≥0。费用相等时 x 是多少？",
      "principle": "分别写出各段式子，比较相等点后检查端点归属。",
      "hints": [
        "分别写出各段式子，比较相等点后检查端点归属。",
        "令 8+3x=5x。",
        "移项得 2x=8。"
      ],
      "steps": [
        "令 8+3x=5x。",
        "移项得 2x=8。",
        "解得 x=4。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "代入 x=4，两种收费都是 20。",
      "options": [
        "4",
        "2",
        "5",
        "8"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "compare",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对比较方案、交点及分段设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-functions-compare-t",
      "topic": "functions",
      "group": "motion",
      "status": "自主命题",
      "title": "比较方案、交点及分段 · 变式迁移",
      "statement": "方案 A 为 12+2x，B 为 5x，按连续时长计费。何时 A 更便宜？",
      "principle": "分别写出各段式子，比较相等点后检查端点归属。",
      "hints": [
        "分别写出各段式子，比较相等点后检查端点归属。",
        "两方案相等时 12=3x，得 x=4。",
        "A−B=12−3x。"
      ],
      "steps": [
        "两方案相等时 12=3x，得 x=4。",
        "A−B=12−3x。",
        "要 A 便宜，差严格小于 0，故 x>4。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "代 x=5，A=22、B=25，代 x=4 刚好相等。",
      "options": [
        "x≥4",
        "x>4",
        "0≤x<4",
        "x=4"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "compare",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对比较方案、交点及分段设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-data-center-p",
      "topic": "data",
      "group": "algebra",
      "status": "自主命题",
      "title": "平均数、中位数和众数 · 独立练习",
      "statement": "数据 8、2、4、4、7 的中位数、众数依次是多少？",
      "principle": "中位数看排序位置，众数看出现次数，平均数看总量。",
      "hints": [
        "中位数看排序位置，众数看出现次数，平均数看总量。",
        "排序为 2、4、4、7、8。",
        "中间第 3 个是 4。"
      ],
      "steps": [
        "排序为 2、4、4、7、8。",
        "中间第 3 个是 4。",
        "4 出现两次，频数最多。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "其余各数各出现一次；平均数是 5，与中位数不同。",
      "options": [
        "4，7",
        "7，4",
        "4，4",
        "5，4"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "center",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对平均数、中位数和众数设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-data-center-t",
      "topic": "data",
      "group": "algebra",
      "status": "自主命题",
      "title": "平均数、中位数和众数 · 变式迁移",
      "statement": "成绩为 4、8、2、10。中位数是多少？",
      "principle": "中位数看排序位置，众数看出现次数，平均数看总量。",
      "hints": [
        "中位数看排序位置，众数看出现次数，平均数看总量。",
        "先排序为 2、4、8、10。",
        "个数是偶数。"
      ],
      "steps": [
        "先排序为 2、4、8、10。",
        "个数是偶数。",
        "取中间两个的平均值 (4+8)/2=6。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "6 左右各有两个数据，符合中间位置的要求。",
      "options": [
        "4",
        "8",
        "5",
        "6"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "center",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对平均数、中位数和众数设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-data-weights-p",
      "topic": "data",
      "group": "algebra",
      "status": "自主命题",
      "title": "频数与加权平均 · 独立练习",
      "statement": "有 2 人得 7 分、3 人得 9 分，平均分是多少？",
      "principle": "每种取值乘其频数，最后除以总频数。",
      "hints": [
        "每种取值乘其频数，最后除以总频数。",
        "分别求两组的总分：14 和 27。",
        "总分 41、总人数 5。"
      ],
      "steps": [
        "分别求两组的总分：14 和 27。",
        "总分 41、总人数 5。",
        "平均分为 8.2。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "展开为 7、7、9、9、9，得到同一结果。",
      "options": [
        "8",
        "8.5",
        "9",
        "8.2"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "weights",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对频数与加权平均设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-data-weights-t",
      "topic": "data",
      "group": "algebra",
      "status": "自主命题",
      "title": "频数与加权平均 · 变式迁移",
      "statement": "小组 A 有 4 人，平均 80；小组 B 有 6 人，平均 90。两组合并后的平均分是多少？",
      "principle": "每种取值乘其频数，最后除以总频数。",
      "hints": [
        "每种取值乘其频数，最后除以总频数。",
        "A 组总分为 320，B 组总分为 540。",
        "总分 860，总人数 10。"
      ],
      "steps": [
        "A 组总分为 320，B 组总分为 540。",
        "总分 860，总人数 10。",
        "平均分 86。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "以 90 为基准，A 组共少 40 分，平均少 4 分。",
      "options": [
        "86",
        "85",
        "170",
        "88"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "weights",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对频数与加权平均设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-data-variation-p",
      "topic": "data",
      "group": "algebra",
      "status": "自主命题",
      "title": "方差、稳定性与样本代表性 · 独立练习",
      "statement": "甲三次得分 7、8、9，乙三次得分 6、8、10，两组平均都为 8。按方差，谁更稳定？",
      "principle": "比较稳定性看波动。平均值作同一基准，样本还要看代表性。",
      "hints": [
        "比较稳定性看波动。平均值作同一基准，样本还要看代表性。",
        "甲偏差为 −1、0、1。",
        "乙偏差为 −2、0、2。"
      ],
      "steps": [
        "甲偏差为 −1、0、1。",
        "乙偏差为 −2、0、2。",
        "甲方差 2/3 小于乙的 8/3。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "两组面对同一个平均值，乙两端偏差是甲的两倍，方差是四倍。",
      "options": [
        "乙",
        "甲",
        "一样",
        "无法比较"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "variation",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对方差、稳定性与样本代表性设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-data-variation-t",
      "topic": "data",
      "group": "algebra",
      "status": "自主命题",
      "title": "方差、稳定性与样本代表性 · 变式迁移",
      "statement": "要估计全年级平均每天阅读时间，下列哪种抽样更有代表性？",
      "principle": "比较稳定性看波动。平均值作同一基准，样本还要看代表性。",
      "hints": [
        "比较稳定性看波动。平均值作同一基准，样本还要看代表性。",
        "目标总体是全年级学生。",
        "后三种只抽到特定群体。"
      ],
      "steps": [
        "目标总体是全年级学生。",
        "后三种只抽到特定群体。",
        "在全年级随机抽取较能覆盖不同学生。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "想想几乎不去图书馆的学生能否被选到，就能看出后三种方法的偏向。",
      "options": [
        "只问读书社同学",
        "只问老师推荐的读书积极者",
        "在全年级随机抽取学生",
        "只问图书馆正在阅读的人"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "variation",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对方差、稳定性与样本代表性设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-dynamic-angles-spin-p",
      "topic": "dynamic-angles",
      "group": "dynamic-angle",
      "status": "自主命题",
      "title": "单射线旋转与角度表达式 · 独立练习",
      "statement": "∠AOB=80°。OC 从 OA 出发，以每秒 5° 的速度向 OB 旋转。第 10 秒时 ∠AOC 是多少？",
      "principle": "先确定初始角度和速率，再写出 θ(t)，注意方向与单位。",
      "hints": [
        "先确定初始角度和速率，再写出 θ(t)，注意方向与单位。",
        "初始 ∠AOC=0°。",
        "每秒增加 5°，10 秒后 ∠AOC=5°×10=50°。"
      ],
      "steps": [
        "初始 ∠AOC=0°。",
        "每秒增加 5°，10 秒后 ∠AOC=5°×10=50°。",
        "50°<80°，尚未到达 OB。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "独立验证：t=16 时 ∠AOC=80°，恰到达 OB；t=10 在范围内。",
      "options": [
        "80°",
        "40°",
        "50°",
        "30°"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "spin",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对单射线旋转与角度表达式设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-dynamic-angles-spin-t",
      "topic": "dynamic-angles",
      "group": "dynamic-angle",
      "status": "自主命题",
      "title": "单射线旋转与角度表达式 · 变式迁移",
      "statement": "∠AOB=90°。OC 从 OA 出发，以每秒 6° 向 OB 旋转；OD 始终平分 ∠AOC。第 5 秒时 ∠AOD 是多少？",
      "principle": "先确定初始角度和速率，再写出 θ(t)，注意方向与单位。",
      "hints": [
        "先确定初始角度和速率，再写出 θ(t)，注意方向与单位。",
        "t=5 时 ∠AOC=6°×5=30°。",
        "OD 平分 ∠AOC。"
      ],
      "steps": [
        "t=5 时 ∠AOC=6°×5=30°。",
        "OD 平分 ∠AOC。",
        "∠AOD=30°/2=15°。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "取 t=10，∠AOC=60°，∠AOD=30°；速率与平分关系一致。",
      "options": [
        "30°",
        "60°",
        "10°",
        "15°"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "spin",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对单射线旋转与角度表达式设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-dynamic-angles-meet-p",
      "topic": "dynamic-angles",
      "group": "dynamic-angle",
      "status": "自主命题",
      "title": "两射线相向旋转与相遇 · 独立练习",
      "statement": "∠AOB=90°。OC 从 OA 出发以每秒 3° 向 OB 旋转，OD 从 OB 出发以每秒 2° 向 OA 旋转。第几秒时两射线第一次重合？",
      "principle": "令两射线角度表达式相等，解出 t 后必须检查是否在有效范围内。",
      "hints": [
        "令两射线角度表达式相等，解出 t 后必须检查是否在有效范围内。",
        "OC 角度=3t，OD 角度=90°−2t。",
        "令 3t=90°−2t。"
      ],
      "steps": [
        "OC 角度=3t，OD 角度=90°−2t。",
        "令 3t=90°−2t。",
        "5t=90°，t=18。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "t=18 时两者都在 54° 处；OC 到 OB 需 30 秒，OD 到 OA 需 45 秒，均在范围内。",
      "options": [
        "15",
        "30",
        "18",
        "20"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "meet",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对两射线相向旋转与相遇设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-dynamic-angles-meet-t",
      "topic": "dynamic-angles",
      "group": "dynamic-angle",
      "status": "自主命题",
      "title": "两射线相向旋转与相遇 · 变式迁移",
      "statement": "∠AOB=60°。OC 从 OA 出发以每秒 7° 向 OB 旋转，OD 从 OB 出发以每秒 3° 向 OA 旋转。OC 到达 OB 后停止。两射线何时第一次成 10° 角？",
      "principle": "令两射线角度表达式相等，解出 t 后必须检查是否在有效范围内。",
      "hints": [
        "令两射线角度表达式相等，解出 t 后必须检查是否在有效范围内。",
        "相遇前 ∠COD=60°−10t。令 60°−10t=10°，t=5。",
        "相遇后 OC 在 OD 前面，∠COD=10t−60°。令 10t−60°=10°，t=7。"
      ],
      "steps": [
        "相遇前 ∠COD=60°−10t。令 60°−10t=10°，t=5。",
        "相遇后 OC 在 OD 前面，∠COD=10t−60°。令 10t−60°=10°，t=7。",
        "两次都未停止。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "t=5 时 OC=35°、OD=45°，差 10°；t=7 时 OC=49°、OD=39°，差 10°。",
      "options": [
        "7",
        "10",
        "5 或 7",
        "5"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "meet",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对两射线相向旋转与相遇设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-dynamic-angles-bounce-p",
      "topic": "dynamic-angles",
      "group": "dynamic-angle",
      "status": "自主命题",
      "title": "折返运动与分段角度 · 独立练习",
      "statement": "∠AOB=60°。OC 从 OA 出发以每秒 5° 向 OB 旋转，到达 OB 后立即原速返回。第 18 秒时 ∠AOC 是多少？",
      "principle": "先算到达边界的时刻，再分段写表达式；返回阶段速率变号。",
      "hints": [
        "先算到达边界的时刻，再分段写表达式；返回阶段速率变号。",
        "到 OB 需 60°÷5°=12 秒。",
        "第 18 秒已返回 18−12=6 秒。"
      ],
      "steps": [
        "到 OB 需 60°÷5°=12 秒。",
        "第 18 秒已返回 18−12=6 秒。",
        "∠AOC=60°−5°×6=30°。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "t=24 时应回到 OA（∠AOC=0°）；t=18 在中间，30° 合理。",
      "options": [
        "30°",
        "60°",
        "0°",
        "45°"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "独立练习",
      "exam_verified": false,
      "photo": null,
      "skill": "bounce",
      "kind": "专项训练",
      "role": "p",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对折返运动与分段角度设计的独立练习。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    {
      "id": "m-dynamic-angles-bounce-t",
      "topic": "dynamic-angles",
      "group": "dynamic-angle",
      "status": "自主命题",
      "title": "折返运动与分段角度 · 变式迁移",
      "statement": "∠AOB=90°。OC 从 OA 以每秒 6° 向 OB 旋转，到达 OB 后原速返回。第几秒时 ∠AOC 第一次为 30°（返回阶段）？",
      "principle": "先算到达边界的时刻，再分段写表达式；返回阶段速率变号。",
      "hints": [
        "先算到达边界的时刻，再分段写表达式；返回阶段速率变号。",
        "到 OB 需 90°÷6°=15 秒。",
        "返回阶段 ∠AOC=90°−6(t−15)。"
      ],
      "steps": [
        "到 OB 需 90°÷6°=15 秒。",
        "返回阶段 ∠AOC=90°−6(t−15)。",
        "令 90°−6(t−15)=30°，t=25。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "t=25 时已返回 10 秒，走了 60°，∠AOC=90°−60°=30°。",
      "options": [
        "10",
        "20",
        "15",
        "25"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "变式迁移",
      "exam_verified": false,
      "photo": null,
      "skill": "bounce",
      "kind": "专项训练",
      "role": "t",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对折返运动与分段角度设计的变式迁移。",
        "url": ""
      },
      "source_type": "自主扩展"
    }
  ],
  "sources": [
    [
      23,
      "可辨",
      "上：Rt△角倍分与全等（第 16 题）；下：坐标非负性、等腰三角形与旋转全等证中点（第 23 题）。c22 选用上题，c23、c24 选用下题。"
    ],
    [
      24,
      "可辨",
      "上：等边三角形套等边，60°旋转全等与分类讨论（第 23 题）；下：矩形折叠、平行四边形与动点最值（第 24 题）。c25 选用上题，c26 选用下题。"
    ],
    [
      25,
      "部分缺失",
      "原印刷题干被裁剪；手写补录 AB=8、DE=2、∠BDE=45° 等条件，点位以图为主，暂不当作完整原题自动判分。"
    ],
    [
      26,
      "手写整理",
      "上题手写 AB=5、AD=2 及角关系用于 c1；下题只有简图与零散数值，未作完整题干还原。"
    ],
    [
      27,
      "手写整理",
      "内、外角平分线相交及 AB=OC−BC；有手写推导，原印刷题缺失。本版留作素材，不强行还原。"
    ],
    [
      28,
      "部分缺失",
      "上下均为手抄条件与示意图，部分点定义不全，面积关系暂不录入自动题库。"
    ],
    [
      29,
      "条件缺失",
      "仅第(3)问与手写坐标计算；A 的定义、P 的完整轨迹及前文缺失。c7 明确补设后作同类训练。"
    ],
    [
      30,
      "部分完整",
      "上题仅第(3)问，缺前两问设定；下题坐标对称、垂直题可辨。c6 改取 n=−2，并纠正横坐标通式。"
    ],
    [
      31,
      "图可辨",
      "6×6 网格三问；c10 按图1格点重绘，e10 为图2同类中点重构。图3角相等作图暂留素材。"
    ],
    [
      32,
      "可辨",
      "上：直角三角形角平分线、AI=3ID；下：内部一点两段和。c9 选用下题。"
    ],
    [
      33,
      "可辨",
      "角平分线逆定理、四边形应用与等边拓展。c2 选用图1，图2、图3保留素材。"
    ],
    [
      34,
      "可辨并复核",
      "上题答案钝角，选 C；下题重叠面积 4a²/9，选 D，照片中的手写 C 已纠正。"
    ],
    [
      35,
      "题干缺失",
      "仅辅助线与全等的解题笔记，无题目与原图，无法唯一还原；不编造题干。"
    ],
    [
      36,
      "配图缺失",
      "动点往返文字可辨，MN 原配图缺失；c8 明示非退化假设，求全部 3 个时刻。"
    ],
    [
      41,
      "部分缺失",
      "10×6 网格作图三小问；第(3)条件被截断、第(2)② 点 D 来源被手写遮挡，格点坐标未读出，暂不编入可判分题库，留作素材。"
    ],
    [
      42,
      "三问已核对",
      "按图确定旋转方向、对称射线角相等、动点两个旋转方向。第 (3) 问的垂距需要分方向，手写的 OP=DE 不是通式。"
    ],
    [
      43,
      "可辨·取正方形情形",
      "四边形半角旋转（AD∥BC、∠BAD+∠BCD=180°、AB=BC）；(2) 的“∠PBQ=∠ABP+∠QBC ⇒ PQ=AP+CQ”用满足全部条件的正方形情形编为 c12（一般四边形结论以原图为准）；(1) DC=5、(3) ∠PBQ=90°+½∠ADC 留作素材。"
    ],
    [
      44,
      "题干缺失",
      "等腰三角形相关，印刷字严重模糊且与手写重叠，题干与问题均不可辨，不强行还原。"
    ],
    [
      45,
      "上题可辨",
      "上题是四个因式配成平方差。下题的思路是先平移再反射，另设明确坐标与范围作变式。"
    ],
    [
      46,
      "题干缺失",
      "坐标/角度题，仅辨“∠OBQ”“QB”片段，无法还原。"
    ],
    [
      47,
      "上下题可辨",
      "上题配方后验证最小值能取到。下题将平方差转化为三边关系。"
    ],
    [
      48,
      "部分缺失",
      "等腰△ABC、∠ACB=2∠BAC、K 为 AC 中点、BH=3CH；第(1)问“若 AI=…”条件被遮挡，答案 BK=3 依赖手写订正，条件与图线不全，留作素材。"
    ],
    [
      49,
      "上下题可辨",
      "上题常数为 9，xy=−8。下题结合五个整数解与分式的非负整数解，求得 a=6、8，和为 14。"
    ],
    [
      50,
      "题干缺失",
      "角平分线与角度计算，题干大半模糊（∠ACB=2∠BAD 等存疑），最终答案不可确认，未编入。"
    ],
    [
      51,
      "部分缺失",
      "等边△BCD+垂足求 AB/AC（7/5 推断自手写设元）；网格作图“∠EMC=∠ADN”，垂足字母与印刷部分模糊，未编入。"
    ],
    [
      52,
      "部分缺失",
      "坐标系求 BE：A(0,4)、B(−4,0)，OA=OC、垂直关系与 30° 等条件多来自推断，答案 BE=4 依赖手写，未编入。"
    ],
    [
      53,
      "部分缺失",
      "①等腰△ABC（∠A=20°、∠BDC=30° 模糊）求证 AD=BC；②∠BAC=90°、DF 垂直平分（对象模糊）、AD/AF=√3 求面积比=3；角度与比值多来自手写推断，未编入。"
    ],
    [
      54,
      "部分缺失",
      "坐标系垂线求 BC/OC：E(1/3m,1/3m)、n=2m 等条件来自图注与手写，手写答案 5 与坐标直算（√37）不符，存疑，未编入。"
    ],
    [
      55,
      "题干缺失",
      "全等证明题，印刷与手写重叠，仅辨 △ABD、SAS、“25”等片段，无可靠题干与答案，未编入；需人工核对原图。"
    ],
    [
      56,
      "题干缺失",
      "含平行线的几何题，仅辨 △ADH、DH∥EF 等片段（“等边三角形”存疑），未编入；需人工核对原图。"
    ],
    [
      57,
      "部分缺失",
      "Rt△ABC（∠C=90°、AC=BC）等腰直角，D 在 AB 延长线、DE⊥AB 交 AC/BC；关键量名与数值（?=2CF、AD、BD）模糊，答案不可确信，未编入。"
    ],
    [
      58,
      "题干缺失",
      "角度关系题，仅辨 ∠PBD、75° 等片段，无法确认 75° 是已知角还是答案，未编入。"
    ],
    [
      59,
      "题干缺失",
      "几何证明题（上下两张卡），仅辨 BD、DH、∠HD… 等片段，未编入。"
    ],
    [
      60,
      "题干缺失",
      "“请利用小明探究的结论解决下列问题”型综合题，探究结论与问题被遮挡，仅辨 S△OFD 等，未编入。"
    ],
    [
      61,
      "题干缺失",
      "等腰三角形作图/证明（上下两张卡），仅辨“等腰三角形”“作…BD”等片段，未编入。"
    ],
    [
      62,
      "待核对",
      "OCR 转写未交付（PaddleOCR 后台任务未产出 JSON）；未能可靠还原题干，留待人工核对原图后补录。"
    ],
    [
      63,
      "待核对",
      "OCR 转写未交付；未能可靠还原题干，留待人工核对原图后补录。"
    ],
    [
      64,
      "待核对",
      "OCR 转写未交付；未能可靠还原题干，留待人工核对原图后补录。"
    ],
    [
      65,
      "待核对",
      "OCR 转写未交付；未能可靠还原题干，留待人工核对原图后补录。"
    ],
    [
      66,
      "待核对",
      "OCR 转写未交付；未能可靠还原题干，留待人工核对原图后补录。"
    ],
    [
      67,
      "上题可辨",
      "上题的最大值为 28，已补取等例。下题是折线周长最小问题，动点范围有待核对。"
    ],
    [
      68,
      "手抄题可辨",
      "T20(4) 的非常数项系数和为 2，另有奇次项系数和变式。试卷来源未确认。"
    ],
    [
      69,
      "部分缺失",
      "坐标系最值题；(1)(2) 被手写批注遮挡，仅(3)可辨片段（GI⊥CG、GI=GD 等），无法唯一还原，留作素材。"
    ],
    [
      70,
      "题干缺失",
      "仅含解题笔记，无完整题干与原图，不强行还原。"
    ],
    [
      71,
      "原题可辨",
      "幂运算选择题：2^a·3^b·4^c=3456，a+b+c 不可能为 10；已编为 c13。选项 A 在原图被遮挡，按可能值 7 补全选项集。"
    ],
    [
      72,
      "部分缺失",
      "坐标系旋转求三角形周长；(1)(2) 不可辨，第(3) 轴名与第三顶点字母模糊，未编入。"
    ],
    [
      73,
      "题干缺失",
      "两张错题卡：印刷题干均不可辨（仅“图2”“ABP”“DB”等片段），无法归类与还原。"
    ],
    [
      74,
      "题干缺失",
      "仅手写解题（含“⊥BC”等片段），题目本体不可辨认。"
    ],
    [
      75,
      "题干缺失",
      "两张错题卡：仅手写痕迹（“AH⊥BC”“DH”等疑片段），题干不可辨。"
    ],
    [
      76,
      "题面与格点可辨",
      "第 (1)、(3) 问按 A(1,2)、B(5,1)、C(4,5) 重绘。第 (2)、(4) 问保留原图。"
    ],
    [
      77,
      "原题可辨",
      "∠BAC 角平分线与 BC 垂直平分线交于 D，DE⊥AB、DF⊥AC；(1) BE=CF 编为 c14、(2) AB−AC=2BE 编为 c15；同页“探究 ∠D 与 ∠E、证 BD=CE”一题保留素材。"
    ],
    [
      78,
      "题干缺失",
      "以手写为主，题干仅残片（“设 BD=a”等），未编入。"
    ],
    [
      79,
      "题干缺失",
      "题干基本不可辨，仅记录可识别片段，未编入。"
    ],
    [
      80,
      "部分缺失",
      "坐标题手写整理（OF=OC、∠OEC=45°），印刷题干不可恢复，留作素材。"
    ],
    [
      81,
      "部分可辨",
      "旋转+坐标综合：①∠BAE=∠BDA 可辨，②候选 P(−5,0) 存疑，(2) 缺图未定，暂不编入。"
    ],
    [
      82,
      "第 (1)、(3) 问已核对",
      "第 (1) 问面积为 2。第 (3) 问需按 E 的位置分类，E 在 OA 内用加法，在负半轴用减法。第 (2) 问保留原图。"
    ]
  ],
  "methods": {
    "angle": {
      "headline": "把角的平分，翻译成两条垂距相等",
      "plain": "角平分线题的核心就一句话：从线上一点向两边作垂线，两条垂线一样长。题目常把这个条件藏在倍角、互补或外角里，你要先识别出哪个角被平分，再用等距把角关系转成边长关系。",
      "example": {
        "title": "例题：角平分线求线段比",
        "statement": "在 △ABC 中，D 在线段 BC 上，AB=5，AD=2，且 ½∠BAD+∠CAD=90°。求 CD/BD。",
        "steps": [
          "先把条件乘 2：∠BAD+2∠CAD=180°。",
          "延长 BA 到 E，则 ∠DAE=180°−∠BAD=2∠CAD。",
          "这说明 AC 平分 ∠DAE（外角平分线）。",
          "从 C 向 AB、AD 作垂线，垂足为 H、K。由角平分线性质，CH=CK。",
          "S△ABC/S△ADC = (½·AB·CH)/(½·AD·CK) = AB/AD = 5/2。",
          "再以 BC、DC 为底，两三角形共用 A 到 BC 的高，所以 BC/DC = 5/2。",
          "BC=BD+DC，故 BD/DC=3/2，CD/BD=2/3。"
        ],
        "answer": "CD/BD = 2/3"
      },
      "practice": {
        "title": "练习：换一组数试试",
        "statement": "保持上题结构，改为 AB=7、AD=3。求 CD/BD。",
        "answer": "CD/BD = 3/4（提示：BC/CD = AB/AD = 7/3，BD = BC−CD）"
      },
      "explanation": "角平分线题常把角条件藏在倍角、互补或外角里。先识别哪一个角被平分，再从线上一点向两边所在直线作垂线。得到等距后，可以比较三角形面积，把角关系转成边长关系。反过来，用等距证明角平分时，必须先确认两段确实是垂线段，且点位于所讨论角的内部。",
      "signals": [
        "出现 ½∠α+∠β=90° 或一倍、两倍角关系",
        "角平分线上的点与两条角边相连",
        "需要把长度比与面积比联系起来"
      ],
      "steps": [
        "整理角关系，标清内角还是外角，必要时延长一条边。",
        "从关键点向两边所在直线作垂线，写出等距依据。",
        "用等高或等底的面积比，转成所求线段比。",
        "用点序拆分整段与部分，检查结果是否为正、方向是否合理。"
      ],
      "template": "角关系 → 确认角平分 → 作垂线得到等距 → 换底比较面积 → 用点序整理线段。",
      "boundaries": [
        "角的内、外角不能混用；题中交点可能位于边的延长线上。",
        "到直线的距离是垂线段长，任意斜线段相等不能替代等距。"
      ],
      "check": "不看图上的角标，能否说出被平分的是哪个角、两条等距对应哪两条直线？"
    },
    "congruence": {
      "headline": "从要证明的结论，倒推缺少的全等条件",
      "plain": "全等题就一句话：要证什么相等，就找哪两个三角形，再看还缺什么条件。辅助线不是随便连，是为了补上那个缺的条件。记住：HL 只用于直角三角形，SSA 不是全等判定。",
      "example": {
        "title": "例题：证明角平分线",
        "statement": "如图，CB⊥AB，CD⊥AD，垂足分别为 B、D，且 CB=CD。证明 AC 平分 ∠BAD。",
        "steps": [
          "目标：∠BAC=∠CAD。找两个三角形：△ABC 和 △ADC。",
          "已知：∠ABC=∠ADC=90°（垂直），CB=CD（已知），AC=AC（公共边）。",
          "这是直角三角形，斜边 AC 相等，直角边 CB=CD。",
          "由 HL（斜边、直角边）判定：△ABC≌△ADC。",
          "对应角相等：∠BAC=∠CAD，即 AC 平分 ∠BAD。"
        ],
        "answer": "证明完成"
      },
      "practice": {
        "title": "练习：去掉垂直条件",
        "statement": "A=(0,0)、B=(4,0)、D=(0,4)、C=(5,5)。已知 CB=CD，能否仅凭这一个条件，按 HL 证明 AC 平分 ∠BAD？",
        "answer": "不能。CB 不垂直 AB，CD 不垂直 AD，不能当作到角边的距离。但可用 SSS：AB=AD=4，BC=DC=√26，AC 公共。"
      },
      "explanation": "全等的作用，是把一个位置的边或角搬到另一个位置。先问结论希望哪两个三角形对应，再找公共边、已知等边、直角和对应角。辅助线应补足一个明确条件，而不是随意连线。写证明时保持顶点顺序一致，最后把全等推出的关系接回原目标。",
      "signals": [
        "要证两角相等、两段相等或某条线平分一个角",
        "已知若干等边，但还差一个可用的夹角",
        "有垂直、公共斜边或对称结构"
      ],
      "steps": [
        "从目标选出两个候选三角形，列出顶点对应关系。",
        "把已知的边、角、直角分别写进条件清单。",
        "按缺少的条件选择作垂线、延长、截取等长或连接公共边。",
        "写明 SAS、ASA、AAS、SSS 或 HL 的依据，再推出目标关系。"
      ],
      "template": "结论倒推 → 列对应关系 → 查缺条件 → 作一条有目的的辅助线 → 全等 → 回到结论。",
      "boundaries": [
        "HL 只用于直角三角形；SSA 不是一般全等判定。",
        "结论恰好正确，不代表所用判定正确；要逐条检查前提。"
      ],
      "check": "能否解释这条辅助线补足了什么条件，并按同一个顶点顺序写出全等式？"
    },
    "rotation": {
      "headline": "利用 60° 旋转，把分散的线段搬到同一图形",
      "plain": "看到等边三角形+30°/60°/120°，就想到旋转。绕一个顶点转 60°，把一段线搬到另一段线旁边，让它们组成一个三角形。旋转不改变长度，所以搬过来的线段和原来一样长。",
      "example": {
        "title": "例题：等边三角形里的 30°",
        "statement": "在等边 △ABC 中，A、M、N、C 依次位于 AC 上，∠MBN=30°。记 AM=m、MN=x、CN=n。以 m、n、x 为边的三角形是什么形状？",
        "steps": [
          "绕 B 逆时针旋转 60°，使 A 落到 C。",
          "令 M 的对应点为 D，则 CD=AM=m、BM=BD。",
          "∠MBD=60°，BN 把这个角分成两个 30°（因为 ∠MBN=30°）。",
          "BM=BD，BN 公共，夹角相等，故 △BMN≌△BDN（SAS），DN=MN=x。",
          "于是 △NCD 的三边恰为 n、m、x。",
          "旋转后 CD 与 AC 正向夹 60°，而 CN 指向 A，故 ∠NCD=120°。",
          "因此所求三角形是钝角三角形。"
        ],
        "answer": "钝角三角形"
      },
      "practice": {
        "title": "练习：用坐标验证 120°",
        "statement": "在 c3 旋转所得的 △NCD 中，CD=m=3、CN=n=2、∠NCD=120°。求对应 x²=ND²。",
        "answer": "x²=19（提示：设 C=(0,0)、N=(−2,0)，D=(3/2,3√3/2)，用距离公式）"
      },
      "explanation": "等边三角形自带等边和 60°，适合围绕顶点旋转。旋转保持长度和角度，能把一段线放到另一个位置；与 30° 配合时，常能构造两个夹角相等的三角形。最后应找出一个三角形，它的三条边正好对应原题的三段，而不是凭原图猜形状。",
      "signals": [
        "等边三角形中出现 30°、60°、120°",
        "要求三段线能组成的三角形形状",
        "几条长度分散在不同边或不同三角形上"
      ],
      "steps": [
        "选择旋转中心和方向，使一个已知顶点恰好落到另一顶点。",
        "标出旋转前后的等长线段及对应角。",
        "利用 30° 或公共边证明新三角形全等，搬出第三条长度。",
        "在新三角形中求夹角或比较边的平方，判断目标结论。"
      ],
      "template": "等边给 60° → 旋转确定对应点 → 配角做全等 → 三段落入同一三角形 → 判断。",
      "boundaries": [
        "旋转方向与点序必须说明；不能只画出新点而省略其定义。",
        "勾股定理仅在直角三角形中直接适用，不能对 120° 三角形照搬。"
      ],
      "check": "能否指出旋转前后的每一条对应线段，并解释 120° 从何而来？"
    },
    "area": {
      "headline": "面积难直接算，先找能替换的等积部分",
      "plain": "重叠面积题的核心：图形在动，但面积可能不变。找两块小三角形，证明它们面积相等，就能把不规则部分拼成规则图形。口诀：同底等高面积等，全等三角形面积等。",
      "example": {
        "title": "例题：旋转直角，重叠面积不变",
        "statement": "正方形 ABCD 边长为 a。E 在对角线 AC 上，EC=2AE。直角三角形 FEG 的直角在 E，射线 EF、EG 分别交 BC、DC 于 M、N。求重叠四边形 EMCN 的面积。",
        "steps": [
          "AE:EC=1:2，且 AC 与两边成 45°，所以 E 到 BC、CD 的距离都是 2a/3。",
          "即 EP=EQ=2a/3（P、Q 是 E 到 CD、BC 的垂足）。",
          "若 M=Q、N=P，重叠部分本身就是正方形 EPCQ。",
          "其余情形中，EP⊥EQ，EN⊥EM，两组边分别垂直所成的锐角相等，即 ∠PEN=∠QEM。",
          "在 Rt△EPN 与 Rt△EQM 中，EP=EQ，∠EPN=∠EQM=90°，∠PEN=∠QEM，所以两三角形全等（ASA）。",
          "由两三角形等积，S四边形EMCN = S正方形EPCQ = (2a/3)² = 4a²/9。"
        ],
        "answer": "4a²/9"
      },
      "practice": {
        "title": "练习：改比例",
        "statement": "保持上题结构，改为 EC=3AE，边长 a=8。求重叠四边形 EMCN 面积。",
        "answer": "36（提示：E 到两边距离为 3a/4=6，面积=6²=36）"
      },
      "explanation": "重叠图形会随着位置改变，但面积未必改变。优先寻找同底等高、同高比底、全等三角形等积等关系。把不规则部分拆成共同部分与增减部分，若增加和减少的面积相等，就能转成矩形或正方形。比例先用于求长度，最后才把长度相乘得到面积。",
      "signals": [
        "正方形、对角线比例、垂直旋转与重叠面积",
        "图形在运动，但条件中存在对称或等距",
        "直接求交点复杂，而两块小三角形结构相同"
      ],
      "steps": [
        "先把对角线上的比例转成横向与纵向距离。",
        "作垂线补出矩形或正方形，识别多出和缺少的两块。",
        "用全等或同底等高证明两块等积，写清加减关系。",
        "计算规则图形面积，并用不同位置的坐标面积检查不变量。"
      ],
      "template": "比例求距离 → 作垂线补规则图形 → 证明增减两块等积 → 割补求面积。",
      "boundaries": [
        "斜线段比例不等于直接按正方形边长分段，必须利用几何关系转换。",
        "线段和射线的有效范围要检查；碰到退化位置时单独说明。"
      ],
      "check": "转动图形后，能否重新指出增加与减少的是哪两块，并证明面积仍相等？"
    },
    "coordinate": {
      "headline": "让每一个几何条件，都对应一条可检验的约束",
      "plain": "坐标题就一句话：把几何条件翻译成坐标方程。非负数之和为零→各项为零；等腰→距离相等；垂直→斜率乘积为−1。存在性问题要先列全情况（直角可能在三个顶点），每个解都要代回检查。",
      "example": {
        "title": "例题：非负性求坐标",
        "statement": "A(a,0)、B(0,b)，a、b>0，且 |a−3|+(b−4)²=0。求 A、B 坐标。",
        "steps": [
          "|a−3|≥0，(b−4)²≥0，两者之和为 0。",
          "必须同时为 0：|a−3|=0 且 (b−4)²=0。",
          "得 a=3，b=4。",
          "所以 A(3,0)，B(0,4)。"
        ],
        "answer": "A(3,0)，B(0,4)"
      },
      "practice": {
        "title": "练习：根式定义域",
        "statement": "x、y 满足 y=√(x−4)+√(4−x)+6。求 x 的值。",
        "answer": "x=4（提示：√(x−4) 要求 x≥4，√(4−x) 要求 x≤4，只能 x=4）"
      },
      "explanation": "坐标题不应只求出一组数字。先把轨迹、轴对称、等长、垂直和点序分别翻译成约束。存在性问题要先列全情况，尤其等腰直角三角形的直角可能在三个顶点。每个候选解都要代回原题，检查所在射线、非退化、排列方向和全部长度条件。",
      "signals": [
        "点在坐标轴、某条直线或某条射线上运动",
        "出现对称点、等腰、直角或存在性问题",
        "计算有解，但图中点的位置看起来不合理"
      ],
      "steps": [
        "写出每个点的已知坐标或参数坐标，先整理非负量等于零的条件。",
        "列出全部几何分支：直角位置、对称方向、线段与延长线等。",
        "每一分支独立求解，不把坐标方向变化与长度混为一谈。",
        "代回等长、垂直、轨迹及点序；剔除重合点与位置不符的解。"
      ],
      "template": "设点 → 列全分支 → 翻译约束 → 求候选解 → 回代位置与非退化条件。",
      "boundaries": [
        "换一组数后，所要求的点可能根本不存在；不能只替换旧公式中的数字。",
        "照片缺前文时，补设条件必须明示；重构题答案不等于原题答案。"
      ],
      "check": "得到一个坐标后，能否至少用轨迹、等长或垂直、点序三方面独立核对？"
    },
    "motion": {
      "headline": "先把运动画成时间轴，再把几何写成分段距离",
      "plain": "动点往返题的核心：路程一直累计，但距离可能先减后增。先算出每个转向时刻，排序成时间轴；每一段单独写距离表达式。解出时刻后必须检查它是否属于本段。",
      "example": {
        "title": "例题：往返动点求全等时刻",
        "statement": "Rt△ABC 中，∠C=90°，AC=6cm、BC=8cm。P 以 3cm/s 沿 A→C→B 运动；Q 同时从 B 出发，以 5cm/s 在 BC 上按 B→C→B→…往返。P 到 B 时同时停止。求两个直角三角形 PCD、QCE 全等的全部时刻。",
        "steps": [
          "P 到 C 用 2s，总时长为 14/3s。Q 每 8/5s 折返。",
          "分点排序：0、8/5、2、16/5、14/3。",
          "PC 前段=6−3t，后段=3t−6；QC 三段依次为 8−5t、5t−8、24−5t。",
          "0<t<8/5：6−3t=8−5t，得 t=1，在本段内。",
          "8/5<t<2：6−3t=5t−8，得 t=7/4，在本段内。",
          "2<t<16/5：3t−6=5t−8，得 t=1，不在本段，舍去。",
          "16/5<t≤14/3：3t−6=24−5t，得 t=15/4，在本段内。",
          "全部时刻为 1s、7/4s、15/4s。"
        ],
        "answer": "1s、7/4s、15/4s"
      },
      "practice": {
        "title": "练习：改速度",
        "statement": "保持上题结构，Q 改为 3cm/s 从 B 开始往返。求全等时刻。",
        "answer": "只有 t=7/3s（提示：Q 首次到 C 的时刻是 8/3，分段检查）"
      },
      "explanation": "动点往返的难点通常是距离表达式随转向改变。路程一直累计，到固定点的距离却可能先减后增。先列出所有转向、过顶点和停止时刻，排序成共同时间轴；每一段只用本段表达式。解出时刻后必须检查它是否属于本段，并回到原图判断全等是否非退化。",
      "signals": [
        "沿折线运动、到端点折返、同时开始或同时停止",
        "求全等、相遇、等距或面积相同的时刻",
        "同一个方程的解跑到别的运动阶段"
      ],
      "steps": [
        "算出每个动点的转向与停止时刻，合并排序。",
        "在每一小段写出到关键点的距离，区分距离与累计路程。",
        "先用几何必要且充分条件简化目标，再逐段解方程。",
        "检查时间区间、分点、退化情形和是否需要排除两点重合。"
      ],
      "template": "列事件时刻 → 合并时间轴 → 分段写距离 → 逐段求解 → 回代与边界检查。",
      "boundaries": [
        "改速度后，折返时刻也要重算。",
        "斜边相等一般不足以保证两个任意直角三角形全等，还需本题中的角组条件。"
      ],
      "check": "能否不看答案画出完整时间轴，并说明为什么舍去某个方程解？"
    },
    "grid": {
      "headline": "范围要证明能取到，作图要说明为什么这样连",
      "plain": "范围题三步走：下界、上界、中间值可达。作图题口诀：格点提供方向，对角线找中点，无刻度直尺不能量长度。",
      "example": {
        "title": "例题：内部点的两段和范围",
        "statement": "O 是 △ABC 严格内部一点，AB=7、AC=6、BC=8。求 OB+OC 的取值范围。",
        "steps": [
          "在 △BOC 中，OB+OC>BC=8（O 不在 BC 上）。",
          "延长 BO 交 AC 于 D，B、O、D 依次排列。",
          "由 △ABD，有 AB+AD>BD=BO+OD。",
          "由 △DOC，有 OD+DC>OC。",
          "两式相加并消去 OD，得 AB+AD+DC>BO+OC。",
          "AD+DC=AC，所以 OB+OC<AB+AC=13。",
          "O 趋近 BC 内点时和趋近 8；趋近 A 时和趋近 13；沿内部连续路径可取中间值。",
          "范围为 8<OB+OC<13。"
        ],
        "answer": "8<OB+OC<13"
      },
      "practice": {
        "title": "练习：改成闭区域",
        "statement": "AB=7、AC=6、BC=8。若 O 可以取 △ABC 内部及其边界（包括顶点），求 OB+OC 的范围。",
        "answer": "8≤OB+OC≤13（提示：O 在 BC 上时和为 8，O=A 时和为 13）"
      },
      "explanation": "这类题的共同要求是把直觉变成可核对的依据。不等式题要分别证明上界、下界和中间值可达，再看边界能否取到。网格作图题要利用格点、平行垂直关系以及矩形对角线的性质，确定辅助点和交点；无刻度直尺不能靠量长度找中点。",
      "signals": [
        "点在严格内部、闭区域、边上或延长线上",
        "求两段和的范围，容易混淆 < 与 ≤",
        "只允许无刻度直尺，目标点却不是格点"
      ],
      "steps": [
        "范围题先列下界和上界，再分别找对应的极限或边界位置。",
        "说明中间值为何可达，明确端点是否在定义域内。",
        "作图题把所需方向或中点性质转成格点连接与对角线交点。",
        "保留辅助线，写出平行、垂直或对称的依据，最后核对坐标。"
      ],
      "template": "范围：上下界 → 可达性 → 端点；作图：目标性质 → 格点构造 → 交点 → 几何依据。",
      "boundaries": [
        "严格内部不含边界；允许边界是否包含顶点也须看清。",
        "数值试验支持查错，不能代替一般证明；图上看起来垂直也不是作图依据。"
      ],
      "check": "能否说明每个不等号的严格性，或说明每一条辅助连线为何合法？"
    },
    "dynamic-angle": {
      "headline": "把旋转写成时间的函数，再列方程",
      "plain": "动角题就一句话：每条射线的角度 = 初始角度 ± 速率×时间。求夹角就是求两个角度之差的绝对值。折返时先算到达边界的时刻，再分段写表达式。角平分线 = 两角平均值。",
      "example": {
        "title": "例题：角平分线随动射线旋转",
        "statement": "∠AOB=120°。OC 从 OA 出发，以每秒 6° 的速度向 OB 旋转（0≤t≤20）。OD 始终平分 ∠AOC，OE 始终平分 ∠BOC。∠DOE 是多少？",
        "steps": [
          "t 秒后 ∠AOC = 6t°，∠BOC = 120° − 6t°。",
          "OD 平分 ∠AOC，故 ∠AOD = 3t°。",
          "OE 平分 ∠BOC，故 ∠BOE = (120° − 6t°)/2 = 60° − 3t°。",
          "∠DOE = ∠AOB − ∠AOD − ∠BOE = 120° − 3t° − (60° − 3t°) = 60°。",
          "t 被消去，说明无论 OC 转到哪里，∠DOE 恒为 60°。"
        ],
        "answer": "恒为 60°"
      },
      "practice": {
        "title": "练习：折返问题",
        "statement": "∠AOB=90°。OC 从 OA 出发，以每秒 5° 的速度向 OB 旋转，到达 OB 后立即以相同速度返回 OA。第 25 秒时 ∠AOC 是多少？",
        "answer": "55°（提示：到 OB 需 18 秒，已返回 7 秒，∠AOC = 90° − 5°×7 = 55°）"
      },
      "explanation": "动角问题的核心是把每条射线的位置写成关于时间 t 的表达式。先确定初始角度和旋转速率（度/秒），再按方向写出每条射线在 t 秒时的角度。求夹角就是求两条射线角度之差的绝对值。遇到折返时，先算到达边界的时刻，再分段写表达式。角平分线的位置等于两条角边角度的平均值。",
      "signals": [
        "射线绕顶点旋转，给出每秒转多少度",
        "两条射线同时旋转，求何时重合或成某角",
        "射线到达边界后折返，求某时刻的角度"
      ],
      "steps": [
        "确定每条射线的初始角度和旋转速率（注意方向：向目标旋转为正，反之为负）。",
        "写出每条射线在 t 秒时的角度表达式：θ(t) = θ₀ ± vt。",
        "求夹角：|θ₁(t) − θ₂(t)|；求平分线：(θ₁ + θ₂)/2。",
        "遇到折返时，先算到达边界的时刻，分段写表达式。"
      ],
      "template": "初始角度 + 速率 → 写 θ(t) → 夹角 = |θ₁ − θ₂| → 折返时分段。",
      "boundaries": [
        "旋转方向必须明确：顺时针和逆时针不能混用。",
        "折返后速率变号，不能继续用原表达式。",
        "角平分线的位置是两角平均值，不是两角之和的一半再取模。"
      ],
      "check": "能否不看答案，画出每条射线的角度-时间图像，并标出折返点？"
    },
    "algebra": {
      "headline": "先认表达式结构，再选择合法的恒等变形",
      "explanation": "已核对的东湖高新区八上期末公开预览包含整式运算、因式分解与分式变形。代数题先把运算顺序和分母限制写清，再决定展开还是提取公因式、运用平方差与完全平方公式。化简不是把符号随意消掉；约分必须约去整体因子，原式的取值限制也要保留。最后可用代入检验快速排查符号或指数错误。",
      "signals": [
        "同底数幂相乘、积的乘方或负系数偶次幂",
        "多项式中出现平方差、完全平方或共同因子",
        "分式约分、分母限制与先化简后求值"
      ],
      "steps": [
        "先列定义域和运算顺序，区分加法、乘法、乘方。",
        "选择展开或因式分解，逐项检查系数、指数与符号。",
        "约分时只消去整体因子，原式的分母限制继续保留。",
        "先整体化简再代入，用简单数值独立检验原式与结果。"
      ],
      "template": "定义域与顺序 → 识别结构 → 合法恒等变形 → 保留限制 → 代入检验。",
      "boundaries": [
        "(a+b)² 中间项为 2ab，不能只平方两端。",
        "分子、分母是和时不能逐项约分；化简后形式简单，也不代表原式在被排除点有意义。"
      ],
      "check": "能否说明每次变形用了哪条运算法则，并指出原式不允许的取值？"
    }
  },
  "exam_sources": [
    {
      "id": "dh-2026-preview",
      "title": "资源索引标注：东湖高新区2025–2026学年八上期末",
      "url": "https://www.wh111.com/shuxue/jingxuanshiti/chuzhongshuxue/chuershuxue/bashangshuxueqimo/2026-01-26/84264.html",
      "checked": "2026-12-05",
      "scope": "已核对公开预览第1页，第2–7题；未取得全卷，不能据此声称覆盖整份试卷。区名依据资源索引，预览卷面未单列区名。",
      "question_ids": [
        "t1",
        "t2",
        "t3",
        "t4",
        "t5",
        "t6"
      ]
    },
    {
      "title": "东湖高新区 2020–2021 学年度八上期末数学卷",
      "scope": "已查阅公开存档的四页卷面文字，卷首署名东湖高新区教育发展研究院。部分浏览网络可能无法直开原 PDF。",
      "url": "https://dfiles.jiajiaoban.com/ohr/2021/01/19/143015_60067c77302a9.pdf",
      "checked": "2026-12-05"
    }
  ],
  "topics": [
    {
      "id": "angles",
      "title": "求角度、证明等距",
      "cue": "遇到角度关系、点到两边距离，先在图上画出角和垂线。",
      "examples": [
        "c1",
        "c2",
        "c22"
      ],
      "practice": [
        "e1",
        "e2",
        "e11"
      ],
      "methods": [
        "angle",
        "area"
      ],
      "photos": [
        23,
        24,
        26,
        27,
        32,
        33,
        50,
        79
      ],
      "demo": {
        "text": "∠BAC=60°，AD 平分这个角。D 到 AB、AC 的垂足分别为 E、F。已知 DE=2，DF 是多少？",
        "ways": [
          [
            "先用定理",
            "D 在角平分线上，所以点 D 到两边的垂直距离相等。DF=2。"
          ],
          [
            "用全等说明原因",
            "Rt△ADE 和 Rt△ADF 的斜边 AD 相同，在 A 处的锐角都是 30°，对应直角边 DE、DF 相等。"
          ]
        ],
        "figure": {
          "points": {
            "A": [
              0,
              0
            ],
            "B": [
              5,
              0
            ],
            "C": [
              2.5,
              4.3301
            ],
            "D": [
              3.4641,
              2
            ],
            "E": [
              3.4641,
              0
            ],
            "F": [
              1.7321,
              3
            ]
          },
          "edges": [
            [
              "B",
              "A",
              "C"
            ],
            [
              "A",
              "D"
            ]
          ],
          "aux": [
            [
              "D",
              "E"
            ],
            [
              "D",
              "F"
            ]
          ]
        }
      },
      "skills": [
        {
          "id": "relations",
          "label": "内角、外角与多边形",
          "method": "先标同一直线的平角，再找三角形内角和或外角等量。",
          "p": "m-angles-relations-p",
          "t": "m-angles-relations-t",
          "c": "m-angles-relations-c",
          "r": "m-angles-relations-r"
        },
        {
          "id": "equal",
          "label": "角平分线与等距",
          "method": "点到角边的距离要作垂线；逆用时先确认点在角内。",
          "p": "m-angles-equal-p",
          "t": "m-angles-equal-t",
          "c": "m-angles-equal-c",
          "r": "m-angles-equal-r"
        },
        {
          "id": "triangle",
          "label": "等腰、平行与角度综合",
          "method": "先将等边看成等角，再结合平行线、外角或角平分线。",
          "p": "m-angles-triangle-p",
          "t": "m-angles-triangle-t",
          "c": "m-angles-triangle-c",
          "r": "m-angles-triangle-r"
        }
      ]
    },
    {
      "id": "segments",
      "title": "证明线段相等、求线段和差",
      "cue": "目标是线段关系，常从全等、垂直平分线或截长补短入手。",
      "examples": [
        "c5",
        "c14",
        "c15",
        "c23",
        "c24"
      ],
      "practice": [
        "e5",
        "v77a"
      ],
      "methods": [
        "congruence",
        "angle"
      ],
      "photos": [
        23,
        24,
        25,
        28,
        35,
        43,
        48,
        51,
        53,
        55,
        56,
        57,
        59,
        65,
        77
      ],
      "demo": {
        "text": "M 是 BC 中点，AM 垂直 BC。已知 AB=5，AC 是多少？",
        "ways": [
          [
            "用垂直平分线",
            "AM 是 BC 的垂直平分线，A 到 B、C 同样远，AC=5。"
          ],
          [
            "用两边及夹角",
            "BM=CM、AM 公用，夹角同为 90°，用 SAS 得 △AMB≌△AMC。"
          ]
        ],
        "figure": {
          "points": {
            "A": [
              0,
              4
            ],
            "B": [
              -3,
              0
            ],
            "M": [
              0,
              0
            ],
            "C": [
              3,
              0
            ]
          },
          "edges": [
            [
              "A",
              "B",
              "M",
              "C",
              "A"
            ]
          ],
          "aux": [
            [
              "A",
              "M"
            ]
          ]
        }
      },
      "skills": [
        {
          "id": "match",
          "label": "全等对应边与判定",
          "method": "先把顶点顺序写成对应表，再核对夹角和直角。",
          "p": "m-segments-match-p",
          "t": "m-segments-match-t",
          "c": "m-segments-match-c",
          "r": "m-segments-match-r"
        },
        {
          "id": "order",
          "label": "中点、延长线和线段差",
          "method": "写出点的先后顺序，再选线段的长度相加或相减。",
          "p": "m-segments-order-p",
          "t": "m-segments-order-t",
          "c": "m-segments-order-c",
          "r": "m-segments-order-r"
        },
        {
          "id": "bisect",
          "label": "双等距转出线段和差",
          "method": "用角平分线等距、垂直平分线等距，两次 HL 后检查垂足。",
          "p": "m-segments-bisect-p",
          "t": "m-segments-bisect-t",
          "c": "m-segments-bisect-c",
          "r": "m-segments-bisect-r"
        }
      ]
    },
    {
      "id": "transforms",
      "title": "旋转、折叠后求角或求点",
      "cue": "先找旋转中心、方向和不变长度，再选全等或坐标。",
      "examples": [
        "c3",
        "n42a",
        "c25"
      ],
      "practice": [
        "e3",
        "n42c",
        "t10",
        "e12"
      ],
      "methods": [
        "rotation",
        "coordinate",
        "congruence"
      ],
      "photos": [
        24,
        34,
        42,
        44,
        46,
        52,
        58,
        66,
        72,
        73,
        74,
        80,
        81
      ],
      "demo": {
        "text": "P(3,1) 绕原点 O 逆时针转 90°。先在方格上判断新点在哪，再看坐标。",
        "ways": [
          [
            "转两段路",
            "原来向右 3、向上 1。两段都逆时针转，变成向上 3、向左 1，新点 P′=(−1,3)。"
          ],
          [
            "画两个直角三角形",
            "转前后的两条直角边依然是 3 与 1，只是水平边和竖直边交换。转向决定新点在第二象限。"
          ]
        ],
        "figure": {
          "points": {
            "O": [
              0,
              0
            ],
            "P": [
              3,
              1
            ],
            "P′": [
              -1,
              3
            ],
            "X": [
              3.7,
              0,
              null
            ],
            "Y": [
              0,
              3.8,
              null
            ]
          },
          "edges": [
            [
              "O",
              "X"
            ],
            [
              "O",
              "Y"
            ],
            [
              "P",
              "O",
              "P′"
            ]
          ]
        }
      },
      "skills": [
        {
          "id": "turn",
          "label": "识别旋转中心与方向",
          "method": "用相对中心的位移作 90° 旋转，再加回中心坐标。",
          "p": "m-transforms-turn-p",
          "t": "m-transforms-turn-t",
          "c": "m-transforms-turn-c",
          "r": "m-transforms-turn-r"
        },
        {
          "id": "fold",
          "label": "折痕、落点与平分",
          "method": "折痕是点与像连线的垂直平分线，折过去的线段保持原长度。",
          "p": "m-transforms-fold-p",
          "t": "m-transforms-fold-t",
          "c": "m-transforms-fold-c",
          "r": "m-transforms-fold-r"
        },
        {
          "id": "equilateral",
          "label": "等边三角形与 60° 全等",
          "method": "等边的 “一组相等的边与 60°” 可用来转移线段、对齐夹角。",
          "p": "m-transforms-equilateral-p",
          "t": "m-transforms-equilateral-t",
          "c": "m-transforms-equilateral-c",
          "r": "m-transforms-equilateral-r"
        }
      ]
    },
    {
      "id": "regions",
      "title": "求面积、面积比或重叠部分",
      "cue": "优先寻找等高、全等补偿和边长比例。",
      "examples": [
        "c4",
        "c16"
      ],
      "practice": [
        "e4",
        "v16",
        "t15"
      ],
      "methods": [
        "area",
        "congruence"
      ],
      "photos": [
        28,
        34,
        43,
        48,
        53,
        60,
        65,
        70,
        82
      ],
      "demo": {
        "text": "两个三角形共用顶点 A，底边在同一直线上，BD=2、DC=4，A 到直线 BC 的高是 3。面积比是多少？",
        "ways": [
          [
            "只看底边比",
            "同高三角形的面积比等于底边比，2:4=1:2。"
          ],
          [
            "计算验证",
            "两个面积分别是 2×3÷2=3 和 4×3÷2=6。"
          ]
        ],
        "figure": {
          "points": {
            "A": [
              2,
              3
            ],
            "B": [
              0,
              0
            ],
            "D": [
              2,
              0
            ],
            "C": [
              6,
              0
            ]
          },
          "edges": [
            [
              "A",
              "B",
              "D",
              "C",
              "A"
            ]
          ],
          "aux": [
            [
              "A",
              "D"
            ]
          ],
          "polygons": [
            [
              "A",
              "B",
              "D"
            ]
          ]
        }
      },
      "skills": [
        {
          "id": "bounds",
          "label": "等高、换底与面积比",
          "method": "先找共用的高或底，再把面积比换成线段比。",
          "p": "m-regions-bounds-p",
          "t": "m-regions-bounds-t",
          "c": "m-regions-bounds-c",
          "r": "m-regions-bounds-r"
        },
        {
          "id": "overlap",
          "label": "重叠、补形和折叠",
          "method": "画出真正重叠的边界。整体扣除空白，或算两区域的交集。",
          "p": "m-regions-overlap-p",
          "t": "m-regions-overlap-t",
          "c": "m-regions-overlap-c",
          "r": "m-regions-overlap-r"
        },
        {
          "id": "scale",
          "label": "面积倍率与正方形",
          "method": "长度乘 k 时，共同缩放的面积乘 k²，先判断是否两方向都缩放。",
          "p": "m-regions-scale-p",
          "t": "m-regions-scale-t",
          "c": "m-regions-scale-c",
          "r": "m-regions-scale-r"
        }
      ]
    },
    {
      "id": "locations",
      "title": "坐标综合与位置是否存在",
      "cue": "按题意列出所有点位，逐个代回条件和允许范围。",
      "examples": [
        "c6",
        "c7",
        "c17",
        "c26"
      ],
      "practice": [
        "e6",
        "e7",
        "t14"
      ],
      "methods": [
        "coordinate",
        "congruence",
        "rotation"
      ],
      "photos": [
        24,
        29,
        30,
        42,
        46,
        52,
        54,
        58,
        66,
        69,
        72,
        73,
        80,
        81,
        82
      ],
      "demo": {
        "text": "A(0,0)、B(4,0)。点 P 到 A、B 等距且离 x 轴 2 个单位，P 有几个？",
        "ways": [
          [
            "找两条轨迹",
            "等距使 P 在 AB 的垂直平分线上，即 x=2。离 x 轴 2 个单位有 y=2 和 y=−2 两条线，交出两点。"
          ],
          [
            "列式检查",
            "P(x,y) 满足 x²+y²=(x−4)²+y²，得 x=2；再由 |y|=2 得 y=±2。"
          ]
        ],
        "figure": {
          "points": {
            "A": [
              0,
              0
            ],
            "B": [
              4,
              0
            ],
            "P₁": [
              2,
              2
            ],
            "P₂": [
              2,
              -2
            ]
          },
          "edges": [
            [
              "A",
              "B"
            ]
          ],
          "aux": [
            [
              "P₁",
              "P₂"
            ]
          ]
        }
      },
      "skills": [
        {
          "id": "axis",
          "label": "坐标对称、象限与距离",
          "method": "对称轴上所对应的坐标不变；距离用非负值。",
          "p": "m-locations-axis-p",
          "t": "m-locations-axis-t",
          "c": "m-locations-axis-c",
          "r": "m-locations-axis-r"
        },
        {
          "id": "cases",
          "label": "点位存在性与分类",
          "method": "根据距离与图形约束写出所有候选，再代回象限或线段范围。",
          "p": "m-locations-cases-p",
          "t": "m-locations-cases-t",
          "c": "m-locations-cases-c",
          "r": "m-locations-cases-r"
        },
        {
          "id": "right",
          "label": "直角位置与长度核验",
          "method": "给定点和移动点先确定候选，再用三边平方核实直角所在顶点。",
          "p": "m-locations-right-p",
          "t": "m-locations-right-t",
          "c": "m-locations-right-c",
          "r": "m-locations-right-r"
        }
      ]
    },
    {
      "id": "trips",
      "title": "动点往返、相遇与分段时间",
      "cue": "先按折返时刻分段，再计算每一段的距离。",
      "examples": [
        "c8"
      ],
      "practice": [
        "e8",
        "t12"
      ],
      "methods": [
        "motion",
        "coordinate"
      ],
      "photos": [
        36,
        78
      ],
      "demo": {
        "text": "小点从 0 出发，以每秒 2 格走到 6 后立即原路返回。第 4 秒在第几格？",
        "ways": [
          [
            "算返程",
            "第 3 秒到 6。第 4 秒已往回 1 秒，走回 2 格，位置是 4。"
          ],
          [
            "画折线",
            "横轴是秒、纵轴是位置，把 (0,0)、(3,6)、(6,0) 依次相连，在 t=4 读到 4。"
          ]
        ],
        "figure": {
          "points": {
            "起点": [
              0,
              0
            ],
            "折返": [
              3,
              6
            ],
            "回到起点": [
              6,
              0
            ],
            "第4秒": [
              4,
              4
            ]
          },
          "edges": [
            [
              "起点",
              "折返",
              "第4秒",
              "回到起点"
            ]
          ]
        }
      },
      "skills": [
        {
          "id": "turn",
          "label": "折返时刻和分段位置",
          "method": "到达折返点前位置增加，折返后位置减少，每段分别算。",
          "p": "m-trips-turn-p",
          "t": "m-trips-turn-t",
          "c": "m-trips-turn-c",
          "r": "m-trips-turn-r"
        },
        {
          "id": "meet",
          "label": "相遇、追及和同段检查",
          "method": "先看方向，迎面用速度和，同向追及用速度差。",
          "p": "m-trips-meet-p",
          "t": "m-trips-meet-t",
          "c": "m-trips-meet-c",
          "r": "m-trips-meet-r"
        },
        {
          "id": "edges",
          "label": "端点与同一位置出现多次",
          "method": "先列去程与回程候选，同一个折返点按同一时刻计。",
          "p": "m-trips-edges-p",
          "t": "m-trips-edges-t",
          "c": "m-trips-edges-c",
          "r": "m-trips-edges-r"
        }
      ]
    },
    {
      "id": "drawings",
      "title": "网格作图、对称与最短路",
      "cue": "作图说清从哪两个格点连线。最短路还要检查交点范围。",
      "examples": [
        "c10",
        "n76a"
      ],
      "practice": [
        "e10",
        "v76a",
        "v45b"
      ],
      "methods": [
        "grid",
        "congruence",
        "rotation"
      ],
      "photos": [
        31,
        41,
        45,
        48,
        51,
        61,
        62,
        63,
        64,
        75,
        76
      ],
      "demo": {
        "text": "A(2,3)、B(2,1) 都在 y 轴右侧。P 只能在 y 轴上，怎样画出 PA+PB 最小的位置？",
        "ways": [
          [
            "反射再拉直",
            "把 A 镜像到 A′(−2,3)。P 到 A、A′ 等距，连 A′B，与 y 轴交于 (0,2)。"
          ],
          [
            "用线段验证",
            "A′P+PB 至少等于 A′B，交点在线段上时刚好取等，所以路径最短。"
          ]
        ],
        "figure": {
          "points": {
            "A": [
              2,
              3
            ],
            "B": [
              2,
              1
            ],
            "A′": [
              -2,
              3
            ],
            "P": [
              0,
              2
            ],
            "O": [
              0,
              0
            ],
            "Y": [
              0,
              4,
              null
            ]
          },
          "edges": [
            [
              "O",
              "Y"
            ],
            [
              "A",
              "P",
              "B"
            ]
          ],
          "aux": [
            [
              "A′",
              "P"
            ]
          ]
        }
      },
      "skills": [
        {
          "id": "reflect",
          "label": "方格上的轴对称和中点",
          "method": "用连线垂直及其中点在对称轴上双重核验镜像。",
          "p": "m-drawings-reflect-p",
          "t": "m-drawings-reflect-t",
          "c": "m-drawings-reflect-c",
          "r": "m-drawings-reflect-r"
        },
        {
          "id": "perp",
          "label": "用格点连平行线或垂线",
          "method": "平行取成比例的步长，垂直把横纵步长交换并改变一个方向。",
          "p": "m-drawings-perp-p",
          "t": "m-drawings-perp-t",
          "c": "m-drawings-perp-c",
          "r": "m-drawings-perp-r"
        },
        {
          "id": "short",
          "label": "反射、平移与最短路边界",
          "method": "把折线展开为线段；检查交点是否在允许的线段或射线上。",
          "p": "m-drawings-short-p",
          "t": "m-drawings-short-t",
          "c": "m-drawings-short-c",
          "r": "m-drawings-short-r"
        }
      ]
    },
    {
      "id": "expressions",
      "title": "整式、分式与表达式的值",
      "cue": "看到计算与恒等式，先认结构和定义域，再决定展开或分解。",
      "examples": [
        "c13",
        "c18",
        "n45a",
        "n68a"
      ],
      "practice": [
        "t8",
        "v45a",
        "v68a"
      ],
      "methods": [
        "algebra"
      ],
      "photos": [
        45,
        47,
        49,
        67,
        68,
        71
      ],
      "demo": {
        "text": "不展开，求 (2x−1)³ 展开后的全部系数之和。",
        "ways": [
          [
            "整体代入",
            "令 x=1。每个 x 的幂都变成 1，所有系数直接相加，得到 1。"
          ],
          [
            "展开复核",
            "展开为 8x³−12x²+6x−1，系数相加 8−12+6−1=1。"
          ]
        ]
      },
      "skills": [
        {
          "id": "powers",
          "label": "幂的运算与系数",
          "method": "分别处理系数、字母指数和负号，辨别积的乘方与幂的乘法。",
          "p": "m-expressions-powers-p",
          "t": "m-expressions-powers-t",
          "c": "m-expressions-powers-c",
          "r": "m-expressions-powers-r"
        },
        {
          "id": "identity",
          "label": "平方差、完全平方与整体代入",
          "method": "根据结构决定展开、因式分解还是直接使用整体关系。",
          "p": "m-expressions-identity-p",
          "t": "m-expressions-identity-t",
          "c": "m-expressions-identity-c",
          "r": "m-expressions-identity-r"
        },
        {
          "id": "fraction",
          "label": "分式定义域、约分与通分",
          "method": "先列原分母限制，通分按整体乘因子，约分只约公因式。",
          "p": "m-expressions-fraction-p",
          "t": "m-expressions-fraction-t",
          "c": "m-expressions-fraction-c",
          "r": "m-expressions-fraction-r"
        }
      ]
    },
    {
      "id": "ranges",
      "title": "取值范围、整数解与最值",
      "cue": "列出可行范围。得出最大最小的界以后，还要检查能否达到。",
      "examples": [
        "c9",
        "n47a",
        "n49b"
      ],
      "practice": [
        "e9",
        "v47a",
        "v49b",
        "v22"
      ],
      "methods": [
        "algebra",
        "grid",
        "area"
      ],
      "photos": [
        32,
        47,
        49,
        67,
        69
      ],
      "demo": {
        "text": "若 x>1，(x−1)² 的最小值是 0 吗？",
        "ways": [
          [
            "看等号条件",
            "平方总不小于 0，但等于 0 需要 x=1。题目排除了这个端点，因此没有最小值。"
          ],
          [
            "找更小的数",
            "对每一个允许的 x，把 x 到 1 的距离减半，新值仍大于 1，但平方变成原来的四分之一。"
          ]
        ]
      },
      "skills": [
        {
          "id": "integer",
          "label": "开闭端点、整数解及参数",
          "method": "先确定可取的最小或最大整数，再倒推参数端点能否取等。",
          "p": "m-ranges-integer-p",
          "t": "m-ranges-integer-t",
          "c": "m-ranges-integer-c",
          "r": "m-ranges-integer-r"
        },
        {
          "id": "equation",
          "label": "分式方程验根与参数筛选",
          "method": "去分母前记住限制，变形后把候选代回原式。",
          "p": "m-ranges-equation-p",
          "t": "m-ranges-equation-t",
          "c": "m-ranges-equation-c",
          "r": "m-ranges-equation-r"
        },
        {
          "id": "minimum",
          "label": "最值与能否取到",
          "method": "先找理论边界，再把取等值代回约束检验。",
          "p": "m-ranges-minimum-p",
          "t": "m-ranges-minimum-t",
          "c": "m-ranges-minimum-c",
          "r": "m-ranges-minimum-r"
        }
      ]
    },
    {
      "id": "roots",
      "title": "判断根式有意义、化简根式",
      "cue": "先检查根号下面，再找平方因子。可用正方形面积来理解平方根。",
      "examples": [
        "b1"
      ],
      "practice": [
        "vb1"
      ],
      "methods": [
        "algebra"
      ],
      "photos": [],
      "demo": {
        "text": "正方形面积是 18，它的边长如何写成最简根式？",
        "ways": [
          [
            "从面积回到边长",
            "边长非负，边长的平方为 18，所以边长是 √18。"
          ],
          [
            "把能开出来的平方提出去",
            "18=9×2，先取 √9=3，边长为 3√2。画图时可以理解为边长 √2 的小正方形横竖各拼 3 个。"
          ]
        ],
        "figure": {
          "points": {
            "A": [
              0,
              0
            ],
            "B": [
              3,
              0
            ],
            "C": [
              3,
              3
            ],
            "D": [
              0,
              3
            ]
          },
          "edges": [
            [
              "A",
              "B",
              "C",
              "D",
              "A"
            ]
          ],
          "polygons": [
            [
              "A",
              "B",
              "C",
              "D"
            ]
          ]
        }
      },
      "skills": [
        {
          "id": "domain",
          "label": "二次根式的取值范围",
          "method": "普通根号要求被开方数非负；根号作为分母时被开方数必须为正。",
          "p": "m-roots-domain-p",
          "t": "m-roots-domain-t",
          "c": "m-roots-domain-c",
          "r": "m-roots-domain-r"
        },
        {
          "id": "simplify",
          "label": "最简根式与同类根式",
          "method": "提取平方因子后再合并，√(u²)=|u|。",
          "p": "m-roots-simplify-p",
          "t": "m-roots-simplify-t",
          "c": "m-roots-simplify-c",
          "r": "m-roots-simplify-r"
        },
        {
          "id": "product",
          "label": "根式乘除、比较与距离",
          "method": "乘除时先查根号范围，再用平方或勾股核验。",
          "p": "m-roots-product-p",
          "t": "m-roots-product-t",
          "c": "m-roots-product-c",
          "r": "m-roots-product-r"
        }
      ]
    },
    {
      "id": "functions",
      "title": "读一次函数、列式与比较方案",
      "cue": "起点、每单位变化量、交点，分别解决三个不同的问题。",
      "examples": [
        "b2"
      ],
      "practice": [
        "vb2"
      ],
      "methods": [
        "motion",
        "coordinate"
      ],
      "photos": [],
      "demo": {
        "text": "卡里有 10 元。接下来每周存 3 元，连续存两周。你能说出第一周和第二周余额的变化吗？",
        "ways": [
          [
            "从表里看",
            "第 0 周是 10 元，第 1 周是 13 元，第 2 周是 16 元。后一周总比前一周多 3 元。"
          ],
          [
            "用一句式子表示",
            "用 x 表示整周数，余额 y=10+3x。图上三点的变化趋势，和表里的\"每周加 3\"一致。"
          ]
        ],
        "figure": {
          "points": {
            "(0,10)": [
              0,
              10
            ],
            "(1,13)": [
              1,
              13
            ],
            "(2,16)": [
              2,
              16
            ]
          },
          "edges": [],
          "aux": [
            [
              "(0,10)",
              "(1,13)",
              "(2,16)"
            ]
          ]
        }
      },
      "skills": [
        {
          "id": "read",
          "label": "读图表、看起点和变化量",
          "method": "把 x=0 的值与每增加一个单位的变化分开。",
          "p": "m-functions-read-p",
          "t": "m-functions-read-t",
          "c": "m-functions-read-c",
          "r": "m-functions-read-r"
        },
        {
          "id": "fit",
          "label": "用两点求一次函数",
          "method": "先用两点的纵向变化除以横向变化，再代点求常数项。",
          "p": "m-functions-fit-p",
          "t": "m-functions-fit-t",
          "c": "m-functions-fit-c",
          "r": "m-functions-fit-r"
        },
        {
          "id": "compare",
          "label": "比较方案、交点及分段",
          "method": "分别写出各段式子，比较相等点后检查端点归属。",
          "p": "m-functions-compare-p",
          "t": "m-functions-compare-t",
          "c": "m-functions-compare-c",
          "r": "m-functions-compare-r"
        }
      ]
    },
    {
      "id": "data",
      "title": "读数据、说水平与稳定性",
      "cue": "先说自己要比较的是典型水平还是波动，再选统计量。",
      "examples": [
        "b3"
      ],
      "practice": [
        "vb3"
      ],
      "methods": [],
      "photos": [],
      "demo": {
        "text": "三个同学分别读了 2、3、10 本书。用哪个数能代表中间这位同学？平均每人读几本？",
        "ways": [
          [
            "找中间位置",
            "按从少到多排，中间是 3 本，这就是中位数。"
          ],
          [
            "想象把书平均分",
            "三人一共读了 15 本，平均分给三人，每人 5 本。10 让平均数大于中位数。"
          ]
        ],
        "figure": {
          "points": {
            "2": [
              2,
              0
            ],
            "3": [
              3,
              0,
              "3",
              -7,
              20
            ],
            "5 (平均数)": [
              5,
              0
            ],
            "10": [
              10,
              0
            ]
          },
          "edges": [
            [
              "2",
              "3",
              "5 (平均数)",
              "10"
            ]
          ]
        }
      },
      "skills": [
        {
          "id": "center",
          "label": "平均数、中位数和众数",
          "method": "中位数看排序位置，众数看出现次数，平均数看总量。",
          "p": "m-data-center-p",
          "t": "m-data-center-t",
          "c": "m-data-center-c",
          "r": "m-data-center-r"
        },
        {
          "id": "weights",
          "label": "频数与加权平均",
          "method": "每种取值乘其频数，最后除以总频数。",
          "p": "m-data-weights-p",
          "t": "m-data-weights-t",
          "c": "m-data-weights-c",
          "r": "m-data-weights-r"
        },
        {
          "id": "variation",
          "label": "方差、稳定性与样本代表性",
          "method": "比较稳定性看波动。平均值作同一基准，样本还要看代表性。",
          "p": "m-data-variation-p",
          "t": "m-data-variation-t",
          "c": "m-data-variation-c",
          "r": "m-data-variation-r"
        }
      ]
    },
    {
      "id": "dynamic-angles",
      "title": "动角问题：旋转射线与动态夹角",
      "cue": "先画时间轴，再按速率写出每个角的位置，最后列方程。",
      "examples": [
        "c19"
      ],
      "practice": [
        "c20",
        "c21"
      ],
      "methods": [
        "dynamic-angle"
      ],
      "photos": [],
      "demo": {
        "text": "∠AOB=60°。OC 从 OA 出发以每秒 10° 向 OB 旋转，同时 OD 从 OB 出发以每秒 5° 向 OA 旋转。几秒后两射线第一次重合？",
        "ways": [
          [
            "列相遇方程",
            "OC 的角度为 10t，OD 的角度为 60°−5t。令 10t=60°−5t，得 15t=60°，t=4 秒。"
          ],
          [
            "用相对速度",
            "两射线相向旋转，相对速率为 10°+5°=15°/秒。初始夹角 60°，相遇需 60°÷15°=4 秒。"
          ]
        ],
        "figure": {
          "points": {
            "O": [
              0,
              0
            ],
            "A": [
              4,
              0
            ],
            "B": [
              2,
              3.4641
            ],
            "C": [
              3,
              1.7321
            ],
            "D": [
              3,
              1.7321
            ]
          },
          "edges": [
            [
              "O",
              "A"
            ],
            [
              "O",
              "B"
            ],
            [
              "O",
              "C"
            ],
            [
              "O",
              "D"
            ]
          ]
        }
      },
      "skills": [
        {
          "id": "spin",
          "label": "单射线旋转与角度表达式",
          "method": "先确定初始角度和速率，再写出 θ(t)，注意方向与单位。",
          "p": "m-dynamic-angles-spin-p",
          "t": "m-dynamic-angles-spin-t",
          "c": "m-dynamic-angles-spin-c",
          "r": "m-dynamic-angles-spin-r"
        },
        {
          "id": "meet",
          "label": "两射线相向旋转与相遇",
          "method": "令两射线角度表达式相等，解出 t 后必须检查是否在有效范围内。",
          "p": "m-dynamic-angles-meet-p",
          "t": "m-dynamic-angles-meet-t",
          "c": "m-dynamic-angles-meet-c",
          "r": "m-dynamic-angles-meet-r"
        },
        {
          "id": "bounce",
          "label": "折返运动与分段角度",
          "method": "先算到达边界的时刻，再分段写表达式；返回阶段速率变号。",
          "p": "m-dynamic-angles-bounce-p",
          "t": "m-dynamic-angles-bounce-t",
          "c": "m-dynamic-angles-bounce-c",
          "r": "m-dynamic-angles-bounce-r"
        }
      ]
    }
  ],
  "assessment": {
    "m-angles-relations-c": {
      "id": "m-angles-relations-c",
      "topic": "angles",
      "group": "angle",
      "status": "自主命题",
      "title": "内角、外角与多边形 · 限时小测",
      "statement": "一个正多边形的内角比相邻外角大 100°。这个多边形有几条边？",
      "principle": "先标同一直线的平角，再找三角形内角和或外角等量。",
      "hints": [
        "先标同一直线的平角，再找三角形内角和或外角等量。",
        "一组相邻内外角和为 180°。",
        "由差 100° 得外角为 40°。"
      ],
      "steps": [
        "一组相邻内外角和为 180°。",
        "由差 100° 得外角为 40°。",
        "一周外角和 360°，边数为 9。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "九边形内角和 1260°，每个内角 140°，与 40° 恰差 100°。",
      "options": [
        "8",
        "9",
        "10",
        "12"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "relations",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对内角、外角与多边形设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-angles-relations-r": {
      "id": "m-angles-relations-r",
      "topic": "angles",
      "group": "angle",
      "status": "自主命题",
      "title": "内角、外角与多边形 · 隔天复测",
      "statement": "一个正多边形从某一顶点恰能画出 5 条对角线。每个内角是多少度？",
      "principle": "先标同一直线的平角，再找三角形内角和或外角等量。",
      "hints": [
        "先标同一直线的平角，再找三角形内角和或外角等量。",
        "从一个顶点不能连自身和两相邻顶点。",
        "故边数是 5+3=8。"
      ],
      "steps": [
        "从一个顶点不能连自身和两相邻顶点。",
        "故边数是 5+3=8。",
        "单个内角为 (8−2)×180°÷8=135°。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "八边形外角是 45°，内外角相加 180°。",
      "options": [
        "120°",
        "140°",
        "135°",
        "145°"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "relations",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对内角、外角与多边形设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-angles-equal-c": {
      "id": "m-angles-equal-c",
      "topic": "angles",
      "group": "angle",
      "status": "自主命题",
      "title": "角平分线与等距 · 限时小测",
      "statement": "△ABC 中 ∠ACB=90°，AD 平分 ∠BAC，D 在 BC 上。已知 AB:AC=3:2、BD=6。求 D 到直线 AB 的距离。",
      "principle": "点到角边的距离要作垂线；逆用时先确认点在角内。",
      "hints": [
        "点到角边的距离要作垂线；逆用时先确认点在角内。",
        "D 到 AC 的距离是 DC，也等于 D 到 AB 的距离。",
        "△ABD 与 △ACD 用 AB、AC 作底，面积比为 3:2。"
      ],
      "steps": [
        "D 到 AC 的距离是 DC，也等于 D 到 AB 的距离。",
        "△ABD 与 △ACD 用 AB、AC 作底，面积比为 3:2。",
        "换以 BD、DC 作底，两三角形同高，DC=4。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "设距离为 h、AB=3k、AC=2k。分别用两小三角形面积之和和整体面积验算，得 5kh=2k(6+h)，所以 h=4。",
      "options": [
        "3",
        "4",
        "6",
        "9"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "equal",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对角平分线与等距设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-angles-equal-r": {
      "id": "m-angles-equal-r",
      "topic": "angles",
      "group": "angle",
      "status": "自主命题",
      "title": "角平分线与等距 · 隔天复测",
      "statement": "三角形中，P 在线段 AB 内且到 AC 和 BC 等距。若 ∠ACP=32°，求 ∠ACB。",
      "principle": "点到角边的距离要作垂线；逆用时先确认点在角内。",
      "hints": [
        "点到角边的距离要作垂线；逆用时先确认点在角内。",
        "P 在 ∠ACB 内部。",
        "到 AC、BC 等距，故 CP 平分 ∠ACB。"
      ],
      "steps": [
        "P 在 ∠ACB 内部。",
        "到 AC、BC 等距，故 CP 平分 ∠ACB。",
        "整个角为 2×32°=64°。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "分别向 CA、CB 作垂线，两直角三角形用 HL 全等，得到 ∠PCB=32°。",
      "options": [
        "32°",
        "58°",
        "64°",
        "116°"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "equal",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对角平分线与等距设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-angles-triangle-c": {
      "id": "m-angles-triangle-c",
      "topic": "angles",
      "group": "angle",
      "status": "自主命题",
      "title": "等腰、平行与角度综合 · 限时小测",
      "statement": "AB=AC，∠BAC=44°。过 B 作直线与 AC 平行，求此直线与 BC 所成的锐角。",
      "principle": "先将等边看成等角，再结合平行线、外角或角平分线。",
      "hints": [
        "先将等边看成等角，再结合平行线、外角或角平分线。",
        "先算等腰三角形底角：(180°−44°)÷2=68°。",
        "平行直线与 BC 的对应锐角相等。"
      ],
      "steps": [
        "先算等腰三角形底角：(180°−44°)÷2=68°。",
        "平行直线与 BC 的对应锐角相等。",
        "所求锐角为 68°。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "另一夹角为 180°−68°=112°，题目要求取锐角。",
      "options": [
        "68°",
        "44°",
        "22°",
        "112°"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "triangle",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对等腰、平行与角度综合设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-angles-triangle-r": {
      "id": "m-angles-triangle-r",
      "topic": "angles",
      "group": "angle",
      "status": "自主命题",
      "title": "等腰、平行与角度综合 · 隔天复测",
      "statement": "AB=AC，B 的内角平分线 BD 交 AC 于 D，且 ∠ABD=34°。求 ∠A。",
      "principle": "先将等边看成等角，再结合平行线、外角或角平分线。",
      "hints": [
        "先将等边看成等角，再结合平行线、外角或角平分线。",
        "BD 平分 B，得 ∠B=68°。",
        "等腰得 ∠C=68°。"
      ],
      "steps": [
        "BD 平分 B，得 ∠B=68°。",
        "等腰得 ∠C=68°。",
        "顶角为 180°−136°=44°。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "由 △ABD 得 ∠ADB=102°；其邻角 ∠BDC=78°，与 △BCD 的 34°+68° 相加为 180°。",
      "options": [
        "34°",
        "44°",
        "68°",
        "112°"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "triangle",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对等腰、平行与角度综合设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-segments-match-c": {
      "id": "m-segments-match-c",
      "topic": "segments",
      "group": "congruence",
      "status": "自主命题",
      "title": "全等对应边与判定 · 限时小测",
      "statement": "两个直角三角形斜边相等，分别有一条直角边长都是 6。下列判断有把握成立的是？",
      "principle": "先把顶点顺序写成对应表，再核对夹角和直角。",
      "hints": [
        "先把顶点顺序写成对应表，再核对夹角和直角。",
        "先确认两组都是直角三角形。",
        "斜边和一条直角边对应相等。"
      ],
      "steps": [
        "先确认两组都是直角三角形。",
        "斜边和一条直角边对应相等。",
        "满足 HL。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "两条斜边同长且直角边都为 6，用勾股得到另一条直角边也相等。",
      "options": [
        "只能用 SSA",
        "还须知道一个锐角",
        "未必全等",
        "可用 HL 判全等"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "match",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对全等对应边与判定设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-segments-match-r": {
      "id": "m-segments-match-r",
      "topic": "segments",
      "group": "congruence",
      "status": "自主命题",
      "title": "全等对应边与判定 · 隔天复测",
      "statement": "已知 △PQR≌△YZX，QR=6、PR=10、PQ=8。哪条边长为 10？",
      "principle": "先把顶点顺序写成对应表，再核对夹角和直角。",
      "hints": [
        "先把顶点顺序写成对应表，再核对夹角和直角。",
        "P 对应 Y，R 对应 X。",
        "PR 对应 YX。"
      ],
      "steps": [
        "P 对应 Y，R 对应 X。",
        "PR 对应 YX。",
        "所以 YX=10。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "将边按两个端点字母成对读取，不必根据字母的书写顺序猜图。",
      "options": [
        "YX",
        "YZ",
        "ZX",
        "不能确定"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "match",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对全等对应边与判定设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-segments-order-c": {
      "id": "m-segments-order-c",
      "topic": "segments",
      "group": "congruence",
      "status": "自主命题",
      "title": "中点、延长线和线段差 · 限时小测",
      "statement": "E 在直线 AB 上，AB=12、AE=8，求 BE 的全部可能值。",
      "principle": "写出点的先后顺序，再选线段的长度相加或相减。",
      "hints": [
        "写出点的先后顺序，再选线段的长度相加或相减。",
        "以 A 为 0、B 为 12。",
        "E 可在 A 的两侧，位置是 8 或 −8。"
      ],
      "steps": [
        "以 A 为 0、B 为 12。",
        "E 可在 A 的两侧，位置是 8 或 −8。",
        "BE 分别为 4 或 20。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "点序 A-E-B 时相减；E-A-B 时相加，均满足 AE=8。",
      "options": [
        "只有 4",
        "只有 20",
        "8 或 12",
        "4 或 20"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "order",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对中点、延长线和线段差设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-segments-order-r": {
      "id": "m-segments-order-r",
      "topic": "segments",
      "group": "congruence",
      "status": "自主命题",
      "title": "中点、延长线和线段差 · 隔天复测",
      "statement": "M 是 AB 中点，C 在直线 AB 上，AB=16、CM=10。求 AC 的全部可能值。",
      "principle": "写出点的先后顺序，再选线段的长度相加或相减。",
      "hints": [
        "写出点的先后顺序，再选线段的长度相加或相减。",
        "以 A 为 0，M=8。",
        "C 在 M 两侧，位置为 8±10。"
      ],
      "steps": [
        "以 A 为 0，M=8。",
        "C 在 M 两侧，位置为 8±10。",
        "到 A 的距离为 2 或 18。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "取 C=−2、18，二者与 M=8 的距离都为 10。",
      "options": [
        "2 或 18",
        "只有 2",
        "只有 18",
        "6 或 26"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "order",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对中点、延长线和线段差设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-segments-bisect-c": {
      "id": "m-segments-bisect-c",
      "topic": "segments",
      "group": "congruence",
      "status": "自主命题",
      "title": "双等距转出线段和差 · 限时小测",
      "statement": "D 在 ∠BAC 内角平分线和 BC 的垂直平分线上。两垂足为 E、F。AB=7、AC=15。问 AE 及 E 的位置。",
      "principle": "用角平分线等距、垂直平分线等距，两次 HL 后检查垂足。",
      "hints": [
        "用角平分线等距、垂直平分线等距，两次 HL 后检查垂足。",
        "两组 HL 分别给 AE=AF 和 BE=CF。",
        "设共同投影长为 x，得 |x−7|=|x−15|。"
      ],
      "steps": [
        "两组 HL 分别给 AE=AF 和 BE=CF。",
        "设共同投影长为 x，得 |x−7|=|x−15|。",
        "x=11，故 E 越过 B。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "取 A=(0,0)、B=(7,0)、C=(0,15)、D=(11,11)，直接核对到 B、C 等距。",
      "options": [
        "11，在 B 外侧",
        "11，在 A、B 之间",
        "4，在 B 外侧",
        "15，在 A、B 之间"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "bisect",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对双等距转出线段和差设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-segments-bisect-r": {
      "id": "m-segments-bisect-r",
      "topic": "segments",
      "group": "congruence",
      "status": "自主命题",
      "title": "双等距转出线段和差 · 隔天复测",
      "statement": "D 在 ∠BAC 内角平分线和 BC 的垂直平分线上。E、F 是垂足。AB=17、AC=9，求 BE 及 F 的位置。",
      "principle": "用角平分线等距、垂直平分线等距，两次 HL 后检查垂足。",
      "hints": [
        "用角平分线等距、垂直平分线等距，两次 HL 后检查垂足。",
        "由两次 HL，AE=AF 且 BE=CF。",
        "共同投影长度为 (17+9)/2=13。"
      ],
      "steps": [
        "由两次 HL，AE=AF 且 BE=CF。",
        "共同投影长度为 (17+9)/2=13。",
        "所以 BE=4，AF>AC，F 在 C 外侧。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "取 A=(0,0)、B=(17,0)、C=(0,9)、D=(13,13)，验证 DB²=DC²=185。",
      "options": [
        "4，在 A、C 之间",
        "4，在 C 外侧",
        "8，在 C 外侧",
        "13，在 C 外侧"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "bisect",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对双等距转出线段和差设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-transforms-turn-c": {
      "id": "m-transforms-turn-c",
      "topic": "transforms",
      "group": "rotation",
      "status": "自主命题",
      "title": "识别旋转中心与方向 · 限时小测",
      "statement": "A(1,−1)，P 绕 A 逆时针 90° 到 P′(−2,3)。求 P。",
      "principle": "用相对中心的位移作 90° 旋转，再加回中心坐标。",
      "hints": [
        "用相对中心的位移作 90° 旋转，再加回中心坐标。",
        "AP′ 的位移是 (−3,4)。",
        "恢复原点要顺时针转回，位移为 (4,3)。"
      ],
      "steps": [
        "AP′ 的位移是 (−3,4)。",
        "恢复原点要顺时针转回，位移为 (4,3)。",
        "加回 A 得 (5,2)。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "将 (4,3) 逆时针转成 (−3,4)，再加 A，确得 (−2,3)。",
      "options": [
        "(5,2)",
        "(−3,−4)",
        "(4,3)",
        "(2,−5)"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "turn",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对识别旋转中心与方向设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-transforms-turn-r": {
      "id": "m-transforms-turn-r",
      "topic": "transforms",
      "group": "rotation",
      "status": "自主命题",
      "title": "识别旋转中心与方向 · 隔天复测",
      "statement": "A(−1,2)，P(1,5)。若不指定 90° 的旋转方向，新点可能是哪两个？",
      "principle": "用相对中心的位移作 90° 旋转，再加回中心坐标。",
      "hints": [
        "用相对中心的位移作 90° 旋转，再加回中心坐标。",
        "AP 位移是 (2,3)。",
        "两种旋转位移分别为 (−3,2) 和 (3,−2)。"
      ],
      "steps": [
        "AP 位移是 (2,3)。",
        "两种旋转位移分别为 (−3,2) 和 (3,−2)。",
        "加回 A 得 (−4,4)、(2,0)。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "新旧三条半径长都为 √13，两个新点关于 A 中心对称。",
      "options": [
        "(−3,5) 与 (1,0)",
        "(−4,4) 与 (2,0)",
        "(−4,0) 与 (2,4)",
        "(−1,5) 与 (2,2)"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "turn",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对识别旋转中心与方向设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-transforms-fold-c": {
      "id": "m-transforms-fold-c",
      "topic": "transforms",
      "group": "rotation",
      "status": "自主命题",
      "title": "折痕、落点与平分 · 限时小测",
      "statement": "点 A(2,1) 沿直线 y=x 折叠。哪个点是它的落点？",
      "principle": "折痕是点与像连线的垂直平分线，折过去的线段保持原长度。",
      "hints": [
        "折痕是点与像连线的垂直平分线，折过去的线段保持原长度。",
        "镜像位置交换横纵坐标。",
        "得到 A′=(1,2)。"
      ],
      "steps": [
        "镜像位置交换横纵坐标。",
        "得到 A′=(1,2)。",
        "A′ 与 A 分居折痕两侧。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "AA′ 中点 (3/2,3/2) 在折痕，AA′ 与折痕垂直。",
      "options": [
        "(1,2)",
        "(−2,−1)",
        "(2,−1)",
        "(−1,−2)"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "fold",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对折痕、落点与平分设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-transforms-fold-r": {
      "id": "m-transforms-fold-r",
      "topic": "transforms",
      "group": "rotation",
      "status": "自主命题",
      "title": "折痕、落点与平分 · 隔天复测",
      "statement": "A(3,1) 沿 x=1 折到 A′。点 B(1,4) 在折痕上。A′ 的坐标及 BA′ 是？",
      "principle": "折痕是点与像连线的垂直平分线，折过去的线段保持原长度。",
      "hints": [
        "折痕是点与像连线的垂直平分线，折过去的线段保持原长度。",
        "横坐标关于 1 对称得 −1，纵坐标不变。",
        "B 在折痕上，所以 BA′=BA。"
      ],
      "steps": [
        "横坐标关于 1 对称得 −1，纵坐标不变。",
        "B 在折痕上，所以 BA′=BA。",
        "由两坐标差 (2,−3)，距离为 √13。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "用 A′ 坐标直接算，平方距离 (−2)²+(−3)²=13。",
      "options": [
        "(−3,1)，√25",
        "(−1,1)，√13",
        "(−1,−1)，√29",
        "(1,3)，1"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "fold",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对折痕、落点与平分设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-transforms-equilateral-c": {
      "id": "m-transforms-equilateral-c",
      "topic": "transforms",
      "group": "rotation",
      "status": "自主命题",
      "title": "等边三角形与 60° 全等 · 限时小测",
      "statement": "绕同一点 O 顺时针旋转 60°，A 到 A′、B 到 B′，且 OA=7、OB=4、AB=6。求 AA′+A′B′。",
      "principle": "等边的 “一组相等的边与 60°” 可用来转移线段、对齐夹角。",
      "hints": [
        "等边的 “一组相等的边与 60°” 可用来转移线段、对齐夹角。",
        "△AOA′ 两腰等长夹角 60°，是等边三角形。",
        "AA′=7。"
      ],
      "steps": [
        "△AOA′ 两腰等长夹角 60°，是等边三角形。",
        "AA′=7。",
        "旋转保 AB 的长度，A′B′=6，总和 13。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "等边三角形三边都为 7，A′、B′ 之间沿同一个刚体旋转保持 6。",
      "options": [
        "10",
        "17",
        "11",
        "13"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "equilateral",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对等边三角形与 60° 全等设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-transforms-equilateral-r": {
      "id": "m-transforms-equilateral-r",
      "topic": "transforms",
      "group": "rotation",
      "status": "自主命题",
      "title": "等边三角形与 60° 全等 · 隔天复测",
      "statement": "两个等边三角形 OAB、OCD 同向摆放。若将 A 转到 B 的旋转也恰把 C 转到 D，已知 AC=8，求 BD。",
      "principle": "等边的 “一组相等的边与 60°” 可用来转移线段、对齐夹角。",
      "hints": [
        "等边的 “一组相等的边与 60°” 可用来转移线段、对齐夹角。",
        "这两组点由同一次 60° 旋转连接。",
        "旋转把整段 AC 送到 BD。"
      ],
      "steps": [
        "这两组点由同一次 60° 旋转连接。",
        "旋转把整段 AC 送到 BD。",
        "故 BD=8。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "两三角形 OAC、OBD 有两边对应等长且夹角相等，可用 SAS。",
      "options": [
        "8",
        "4",
        "16",
        "取决于边长"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "equilateral",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对等边三角形与 60° 全等设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-regions-bounds-c": {
      "id": "m-regions-bounds-c",
      "topic": "regions",
      "group": "area",
      "status": "自主命题",
      "title": "等高、换底与面积比 · 限时小测",
      "statement": "三角形 ABC 中 D 在 BC 上，BD:DC=2:5。E 是 AD 中点。求 △EBD:△ABC 的面积比。",
      "principle": "先找共用的高或底，再把面积比换成线段比。",
      "hints": [
        "先找共用的高或底，再把面积比换成线段比。",
        "△ABD 占整个三角形的 2/7。",
        "E 到 BC 的高度是 A 到 BC 高度的一半。"
      ],
      "steps": [
        "△ABD 占整个三角形的 2/7。",
        "E 到 BC 的高度是 A 到 BC 高度的一半。",
        "△EBD 占一半的 2/7，即 1/7。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "取 BD=2、DC=5、A 的高为 4，△EBD 面积为 2、整个面积为 14。",
      "options": [
        "2:7",
        "1:5",
        "2:5",
        "1:7"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "bounds",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对等高、换底与面积比设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-regions-bounds-r": {
      "id": "m-regions-bounds-r",
      "topic": "regions",
      "group": "area",
      "status": "自主命题",
      "title": "等高、换底与面积比 · 隔天复测",
      "statement": "△ABC 面积为 60，D 在 BC 上且 BD:DC=1:3。E 在 AD 上且 AE:ED=1:2。求 △EDC 面积。",
      "principle": "先找共用的高或底，再把面积比换成线段比。",
      "hints": [
        "先找共用的高或底，再把面积比换成线段比。",
        "△ADC 占 3/4，面积为 45。",
        "E 到 DC 的高是 A 的 2/3。"
      ],
      "steps": [
        "△ADC 占 3/4，面积为 45。",
        "E 到 DC 的高是 A 的 2/3。",
        "面积为 45×2/3=30。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "取 BC=12，则 DC=9、A 的高为 10、E 的高为 20/3，核对 9×20/3÷2=30。",
      "options": [
        "30",
        "15",
        "20",
        "45"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "bounds",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对等高、换底与面积比设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-regions-overlap-c": {
      "id": "m-regions-overlap-c",
      "topic": "regions",
      "group": "area",
      "status": "自主命题",
      "title": "重叠、补形和折叠 · 限时小测",
      "statement": "宽 7、高 5 的矩形沿距左边 4 的竖线向右折。折后两层重叠的面积是多少？",
      "principle": "画出真正重叠的边界。整体扣除空白，或算两区域的交集。",
      "hints": [
        "画出真正重叠的边界。整体扣除空白，或算两区域的交集。",
        "右侧纸片宽为 7−4=3。",
        "折过来的纸片仍宽 4，其中一条宽 1 的部分伸出。"
      ],
      "steps": [
        "右侧纸片宽为 7−4=3。",
        "折过来的纸片仍宽 4，其中一条宽 1 的部分伸出。",
        "两层交集宽 3，面积 15。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "折后两区间为 [4,8] 与 [4,7]，交集长度 3。",
      "options": [
        "15",
        "20",
        "25",
        "35"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "overlap",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对重叠、补形和折叠设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-regions-overlap-r": {
      "id": "m-regions-overlap-r",
      "topic": "regions",
      "group": "area",
      "status": "自主命题",
      "title": "重叠、补形和折叠 · 隔天复测",
      "statement": "两块相同的宽 6、高 4 的纸完全重合。上面一块水平右移 2、竖直上移 1。现在重叠面积是多少？",
      "principle": "画出真正重叠的边界。整体扣除空白，或算两区域的交集。",
      "hints": [
        "画出真正重叠的边界。整体扣除空白，或算两区域的交集。",
        "水平方向交集宽 6−2=4。",
        "竖直方向交集高 4−1=3。"
      ],
      "steps": [
        "水平方向交集宽 6−2=4。",
        "竖直方向交集高 4−1=3。",
        "重叠面积 4×3=12。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "两张纸的覆盖总面积应为 24+24−12=36。",
      "options": [
        "16",
        "12",
        "18",
        "24"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "overlap",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对重叠、补形和折叠设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-regions-scale-c": {
      "id": "m-regions-scale-c",
      "topic": "regions",
      "group": "area",
      "status": "自主命题",
      "title": "面积倍率与正方形 · 限时小测",
      "statement": "正方形 ABCD 边长为 a。E 在对角线 AC 上，且 EC=3AC/5。从 E 向 BC、CD 作垂线，两垂足与 E、C 围成的小正方形面积是多少？",
      "principle": "长度乘 k 时，共同缩放的面积乘 k²，先判断是否两方向都缩放。",
      "hints": [
        "长度乘 k 时，共同缩放的面积乘 k²，先判断是否两方向都缩放。",
        "AC 平分正方形的直角，E 到两边等距。",
        "C 到 E 的横、纵位移各为 3a/5。"
      ],
      "steps": [
        "AC 平分正方形的直角，E 到两边等距。",
        "C 到 E 的横、纵位移各为 3a/5。",
        "面积为 (3a/5)²=9a²/25。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "取 a=5，把 C 设为 (0,0)，E=(3,3)，两条垂距都是 3。",
      "options": [
        "3a²/5",
        "6a²/25",
        "9a²/25",
        "a²/25"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "scale",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对面积倍率与正方形设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-regions-scale-r": {
      "id": "m-regions-scale-r",
      "topic": "regions",
      "group": "area",
      "status": "自主命题",
      "title": "面积倍率与正方形 · 隔天复测",
      "statement": "两个正方形边长之比为 2:5。大正方形面积比小正方形多 84，求小正方形面积。",
      "principle": "长度乘 k 时，共同缩放的面积乘 k²，先判断是否两方向都缩放。",
      "hints": [
        "长度乘 k 时，共同缩放的面积乘 k²，先判断是否两方向都缩放。",
        "面积比为 4:25。",
        "两者相差 21 份，共 84，每份 4。"
      ],
      "steps": [
        "面积比为 4:25。",
        "两者相差 21 份，共 84，每份 4。",
        "小面积为 4×4=16。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "大面积为 100，大小边长分别是 10、4，满足边长比 2:5。",
      "options": [
        "21",
        "24",
        "36",
        "16"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "scale",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对面积倍率与正方形设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-locations-axis-c": {
      "id": "m-locations-axis-c",
      "topic": "locations",
      "group": "coordinate",
      "status": "自主命题",
      "title": "坐标对称、象限与距离 · 限时小测",
      "statement": "点 A(−2,4) 关于 x 轴对称到 B。求 AB 的中点及 AB 的长度。",
      "principle": "对称轴上所对应的坐标不变；距离用非负值。",
      "hints": [
        "对称轴上所对应的坐标不变；距离用非负值。",
        "B=(−2,−4)。",
        "两者中点纵坐标为 0、横坐标不变。"
      ],
      "steps": [
        "B=(−2,−4)。",
        "两者中点纵坐标为 0、横坐标不变。",
        "纵向距离 |4−(−4)|=8。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "A、B 各距 x 轴 4，且在异侧，长度 4+4=8。",
      "options": [
        "(0,4)，4",
        "(2,0)，8",
        "(−2,0)，4",
        "(−2,0)，8"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "axis",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对坐标对称、象限与距离设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-locations-axis-r": {
      "id": "m-locations-axis-r",
      "topic": "locations",
      "group": "coordinate",
      "status": "自主命题",
      "title": "坐标对称、象限与距离 · 隔天复测",
      "statement": "P(2a−1,5) 关于 x 轴对称的点位于第四象限，求 a 的范围。",
      "principle": "对称轴上所对应的坐标不变；距离用非负值。",
      "hints": [
        "对称轴上所对应的坐标不变；距离用非负值。",
        "对称点纵坐标 −5，横坐标仍为 2a−1。",
        "第四象限要求横坐标严格为正。"
      ],
      "steps": [
        "对称点纵坐标 −5，横坐标仍为 2a−1。",
        "第四象限要求横坐标严格为正。",
        "解得 a>1/2。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "取 a=1 得 (1,−5)，取 a=1/2 时落在轴上。",
      "options": [
        "a>1/2",
        "a<1/2",
        "a≥1/2",
        "a≤1/2"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "axis",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对坐标对称、象限与距离设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-locations-cases-c": {
      "id": "m-locations-cases-c",
      "topic": "locations",
      "group": "coordinate",
      "status": "自主命题",
      "title": "点位存在性与分类 · 限时小测",
      "statement": "A(−2,0)、B(4,0)。P 到 A、B 等距，并在第一象限且到 x 轴的距离为 5。求 P。",
      "principle": "根据距离与图形约束写出所有候选，再代回象限或线段范围。",
      "hints": [
        "根据距离与图形约束写出所有候选，再代回象限或线段范围。",
        "AB 中点横坐标为 1，垂直平分线 x=1。",
        "到 x 轴距离给 y=±5。"
      ],
      "steps": [
        "AB 中点横坐标为 1，垂直平分线 x=1。",
        "到 x 轴距离给 y=±5。",
        "第一象限只取 y=5。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "PA²=PB²=3²+5²=34，两个坐标都为正。",
      "options": [
        "(1,5)",
        "(1,−5)",
        "(−1,5)",
        "(3,5)"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "cases",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对点位存在性与分类设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-locations-cases-r": {
      "id": "m-locations-cases-r",
      "topic": "locations",
      "group": "coordinate",
      "status": "自主命题",
      "title": "点位存在性与分类 · 隔天复测",
      "statement": "A(0,0)、B(8,0)。P 在直线 x=4 上，△ABP 面积为 12。求 P 的全部坐标。",
      "principle": "根据距离与图形约束写出所有候选，再代回象限或线段范围。",
      "hints": [
        "根据距离与图形约束写出所有候选，再代回象限或线段范围。",
        "以 AB 为底，三角形面积为 8|y|/2。",
        "令 4|y|=12，得 |y|=3。"
      ],
      "steps": [
        "以 AB 为底，三角形面积为 8|y|/2。",
        "令 4|y|=12，得 |y|=3。",
        "两侧均可取，横坐标固定为 4。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "分别用高 3 代回，面积都是 12。",
      "options": [
        "只有 (4,3)",
        "(4,3)、(4,−3)",
        "(4,±6)",
        "(±4,3)"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "cases",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对点位存在性与分类设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-locations-right-c": {
      "id": "m-locations-right-c",
      "topic": "locations",
      "group": "coordinate",
      "status": "自主命题",
      "title": "直角位置与长度核验 · 限时小测",
      "statement": "A(0,0)、B(6,0)、P(3,3)。如果要证明直角在 P，哪组平方关系正确？",
      "principle": "给定点和移动点先确定候选，再用三边平方核实直角所在顶点。",
      "hints": [
        "给定点和移动点先确定候选，再用三边平方核实直角所在顶点。",
        "PA²=3²+3²=18。",
        "PB²=18、AB²=36。"
      ],
      "steps": [
        "PA²=3²+3²=18。",
        "PB²=18、AB²=36。",
        "由 18+18=36，直角在 P。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "PA、PB 对应的两个方向一横一纵分量交换，夹角为 90°。",
      "options": [
        "PA²+PB²=AB²",
        "AB²+PA²=PB²",
        "AB²+PB²=PA²",
        "PA²=AB²"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "right",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对直角位置与长度核验设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-locations-right-r": {
      "id": "m-locations-right-r",
      "topic": "locations",
      "group": "coordinate",
      "status": "自主命题",
      "title": "直角位置与长度核验 · 隔天复测",
      "statement": "A(1,0)、B(5,0)。若 P 在 x=3 上，且 △ABP 是以 P 为直角顶点的等腰直角三角形，P 离 x 轴多远？",
      "principle": "给定点和移动点先确定候选，再用三边平方核实直角所在顶点。",
      "hints": [
        "给定点和移动点先确定候选，再用三边平方核实直角所在顶点。",
        "令距离为 h，则 PA²=PB²=2²+h²。",
        "由勾股，2(4+h²)=4²。"
      ],
      "steps": [
        "令距离为 h，则 PA²=PB²=2²+h²。",
        "由勾股，2(4+h²)=4²。",
        "解得 h=2。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "P(3,2) 和 P(3,−2) 都使 8+8=16，距离均为 2。",
      "options": [
        "4",
        "2",
        "√2",
        "8"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "right",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对直角位置与长度核验设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-trips-turn-c": {
      "id": "m-trips-turn-c",
      "topic": "trips",
      "group": "motion",
      "status": "自主命题",
      "title": "折返时刻和分段位置 · 限时小测",
      "statement": "点 P 以每秒 4 米从 0 出发，到 24 米处立即原速返回。第 9 秒所处的位置是？",
      "principle": "到达折返点前位置增加，折返后位置减少，每段分别算。",
      "hints": [
        "到达折返点前位置增加，折返后位置减少，每段分别算。",
        "到折返点用 6 秒。",
        "第 9 秒已经在返程，返程用时 3 秒。"
      ],
      "steps": [
        "到折返点用 6 秒。",
        "第 9 秒已经在返程，返程用时 3 秒。",
        "用终点距离减去已返回的 12 米，得 12 米。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "返程位置为 48−4t，代 t=9 得 12 米。",
      "options": [
        "24 米",
        "36 米",
        "0 米",
        "12 米"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "turn",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对折返时刻和分段位置设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-trips-turn-r": {
      "id": "m-trips-turn-r",
      "topic": "trips",
      "group": "motion",
      "status": "自主命题",
      "title": "折返时刻和分段位置 · 隔天复测",
      "statement": "点 P 从 0 出发，以每秒 5 米走至 30 米处并立即原速返回。到终点折返以后，P 在第几秒位于 10 米处？",
      "principle": "到达折返点前位置增加，折返后位置减少，每段分别算。",
      "hints": [
        "到达折返点前位置增加，折返后位置减少，每段分别算。",
        "走完全程的一半用 6 秒。",
        "返程已走 20 米，用 4 秒。"
      ],
      "steps": [
        "走完全程的一半用 6 秒。",
        "返程已走 20 米，用 4 秒。",
        "从出发到此刻共 10 秒。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "返程位置为 60−5t，把 t=10 代入恰为 10 米。",
      "options": [
        "10",
        "2",
        "6",
        "12"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "turn",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对折返时刻和分段位置设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-trips-meet-c": {
      "id": "m-trips-meet-c",
      "topic": "trips",
      "group": "motion",
      "status": "自主命题",
      "title": "相遇、追及和同段检查 · 限时小测",
      "statement": "甲从 0 米处以 3 米/秒向右，乙同时从 24 米处以 1 米/秒向左。相遇处离甲起点多少米？",
      "principle": "先看方向，迎面用速度和，同向追及用速度差。",
      "hints": [
        "先看方向，迎面用速度和，同向追及用速度差。",
        "每秒间距减小 4 米。",
        "相遇时间为 24÷4=6 秒。"
      ],
      "steps": [
        "每秒间距减小 4 米。",
        "相遇时间为 24÷4=6 秒。",
        "甲走了 3×6=18 米。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "乙向左 6 米后也在 18 米处。",
      "options": [
        "6",
        "12",
        "24",
        "18"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "meet",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对相遇、追及和同段检查设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-trips-meet-r": {
      "id": "m-trips-meet-r",
      "topic": "trips",
      "group": "motion",
      "status": "自主命题",
      "title": "相遇、追及和同段检查 · 隔天复测",
      "statement": "甲在乙后面 15 米，速度分别为 6、3 米/秒，且在同一直线上同向匀速走，不折返。追上时乙已走多少米？",
      "principle": "先看方向，迎面用速度和，同向追及用速度差。",
      "hints": [
        "先看方向，迎面用速度和，同向追及用速度差。",
        "每秒缩小 3 米。",
        "追上用 15÷3=5 秒。"
      ],
      "steps": [
        "每秒缩小 3 米。",
        "追上用 15÷3=5 秒。",
        "乙走 3×5=15 米。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "甲在 5 秒走了 30 米，正好等于起初差距 15 加乙走的 15。",
      "options": [
        "15",
        "5",
        "10",
        "30"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "meet",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对相遇、追及和同段检查设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-trips-edges-c": {
      "id": "m-trips-edges-c",
      "topic": "trips",
      "group": "motion",
      "status": "自主命题",
      "title": "端点与同一位置出现多次 · 限时小测",
      "statement": "P 以 3 米/秒从 0 走到 18，立即原速返回。哪两个时刻 P 距离折返点 6 米？",
      "principle": "先列去程与回程候选，同一个折返点按同一时刻计。",
      "hints": [
        "先列去程与回程候选，同一个折返点按同一时刻计。",
        "P 的位置只能在 [0,18]。",
        "距终点 6 意味着位置是 12。"
      ],
      "steps": [
        "P 的位置只能在 [0,18]。",
        "距终点 6 意味着位置是 12。",
        "去程第 4 秒、回程第 8 秒。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "分别代 4、8 到去程和返程表达式，位置均为 12。",
      "options": [
        "第 4、8 秒",
        "第 2、10 秒",
        "第 6、12 秒",
        "只有第 4 秒"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "edges",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对端点与同一位置出现多次设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-trips-edges-r": {
      "id": "m-trips-edges-r",
      "topic": "trips",
      "group": "motion",
      "status": "自主命题",
      "title": "端点与同一位置出现多次 · 隔天复测",
      "statement": "P 以 2 米/秒从 0 走到 14 并原速返回。全过程中 P 在 x=0 处的时刻是什么？",
      "principle": "先列去程与回程候选，同一个折返点按同一时刻计。",
      "hints": [
        "先列去程与回程候选，同一个折返点按同一时刻计。",
        "出发时 t=0，位置即 0。",
        "第 7 秒到 14，再需 7 秒回来。"
      ],
      "steps": [
        "出发时 t=0，位置即 0。",
        "第 7 秒到 14，再需 7 秒回来。",
        "第 14 秒回到 0。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "轴上去程和返程均单调，只有这两个端点时刻。",
      "options": [
        "只有第 14 秒",
        "第 0、14 秒",
        "第 0、7 秒",
        "第 7、14 秒"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "edges",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对端点与同一位置出现多次设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-drawings-reflect-c": {
      "id": "m-drawings-reflect-c",
      "topic": "drawings",
      "group": "grid",
      "status": "自主命题",
      "title": "方格上的轴对称和中点 · 限时小测",
      "statement": "6×6 方格内 P(4,1) 关于直线 y=x 对称，落点 Q 的坐标是？",
      "principle": "用连线垂直及其中点在对称轴上双重核验镜像。",
      "hints": [
        "用连线垂直及其中点在对称轴上双重核验镜像。",
        "轴上每个点横纵坐标相等。",
        "交换 P 的两个坐标得到 Q=(1,4)。"
      ],
      "steps": [
        "轴上每个点横纵坐标相等。",
        "交换 P 的两个坐标得到 Q=(1,4)。",
        "作图可数格定位后连 P、Q。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "PQ 中点是 (5/2,5/2)，且 PQ 为与轴垂直的方格对角方向。",
      "options": [
        "(2,3)",
        "(1,4)",
        "(4,5)",
        "(5,2)"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "reflect",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对方格上的轴对称和中点设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-drawings-reflect-r": {
      "id": "m-drawings-reflect-r",
      "topic": "drawings",
      "group": "grid",
      "status": "自主命题",
      "title": "方格上的轴对称和中点 · 隔天复测",
      "statement": "P(1,2) 关于水平线 y=4 对称。其对称点及中点坐标分别是什么？",
      "principle": "用连线垂直及其中点在对称轴上双重核验镜像。",
      "hints": [
        "用连线垂直及其中点在对称轴上双重核验镜像。",
        "水平轴保留横坐标。",
        "点在 y=4 下方 2 格，其像在上方 2 格。"
      ],
      "steps": [
        "水平轴保留横坐标。",
        "点在 y=4 下方 2 格，其像在上方 2 格。",
        "中点是 (1,4)。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "原点位与像的连线竖直，垂直于水平对称轴。",
      "options": [
        "(1,−2)，(1,0)",
        "(7,2)，(4,2)",
        "(1,6)，(1,4)",
        "(3,4)，(2,3)"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "reflect",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对方格上的轴对称和中点设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-drawings-perp-c": {
      "id": "m-drawings-perp-c",
      "topic": "drawings",
      "group": "grid",
      "status": "自主命题",
      "title": "用格点连平行线或垂线 · 限时小测",
      "statement": "A(2,1)、B(4,2)，在 0≤x,y≤6 的方格内，从 B 出发沿与 AB 垂直的方向走最短的非零整数步。哪项给出一个可行格点？",
      "principle": "平行取成比例的步长，垂直把横纵步长交换并改变一个方向。",
      "hints": [
        "平行取成比例的步长，垂直把横纵步长交换并改变一个方向。",
        "AB 步长为 (2,1)。",
        "最简垂直步长可为 (−1,2)。"
      ],
      "steps": [
        "AB 步长为 (2,1)。",
        "最简垂直步长可为 (−1,2)。",
        "从 B 到 (3,4) 在网格内。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "AB、BF 的方向乘积分量和为 2×(−1)+1×2=0。",
      "options": [
        "(5,4)",
        "(6,3)",
        "(3,4)",
        "(2,1)"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "perp",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对用格点连平行线或垂线设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-drawings-perp-r": {
      "id": "m-drawings-perp-r",
      "topic": "drawings",
      "group": "grid",
      "status": "自主命题",
      "title": "用格点连平行线或垂线 · 隔天复测",
      "statement": "AB 的横、纵位移为 (3,−2)。从格点 M(1,4) 出发画一条同向平行线，在 0≤x,y≤6 的网格内下个格点 N 是？",
      "principle": "平行取成比例的步长，垂直把横纵步长交换并改变一个方向。",
      "hints": [
        "平行取成比例的步长，垂直把横纵步长交换并改变一个方向。",
        "两分量 3 与 2 互质。",
        "最小同向位移是 (3,−2)。"
      ],
      "steps": [
        "两分量 3 与 2 互质。",
        "最小同向位移是 (3,−2)。",
        "加在 M 上得 N=(4,2)。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "横差 3、纵差 −2 与 AB 相同，且新点严格在给定网格内。",
      "options": [
        "(3,1)",
        "(4,6)",
        "(2,2)",
        "(4,2)"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "perp",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对用格点连平行线或垂线设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-drawings-short-c": {
      "id": "m-drawings-short-c",
      "topic": "drawings",
      "group": "grid",
      "status": "自主命题",
      "title": "反射、平移与最短路边界 · 限时小测",
      "statement": "A(2,5)、B(2,1)，E、F 都在 y 轴上，E 比 F 高 2。为使 AE+BF 最小，F 应在哪？",
      "principle": "把折线展开为线段；检查交点是否在允许的线段或射线上。",
      "hints": [
        "把折线展开为线段；检查交点是否在允许的线段或射线上。",
        "将 A 下移 2，得 A₁(2,3)，有 AE=A₁F。",
        "反射 A₁ 得 (−2,3)，与 B 连线。"
      ],
      "steps": [
        "将 A 下移 2，得 A₁(2,3)，有 AE=A₁F。",
        "反射 A₁ 得 (−2,3)，与 B 连线。",
        "交 y 轴于 (0,2)。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "F=(0,2) 时 E=(0,4)，两段均为 √5，恰达到反射后直线长 √20。",
      "options": [
        "(0,3)",
        "(0,1)",
        "(0,4)",
        "(0,2)"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "short",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对反射、平移与最短路边界设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-drawings-short-r": {
      "id": "m-drawings-short-r",
      "topic": "drawings",
      "group": "grid",
      "status": "自主命题",
      "title": "反射、平移与最短路边界 · 隔天复测",
      "statement": "A(3,6)、B(3,2)，P 在 y 轴上且 −1≤y≤1。PA+PB 最小的位置是？",
      "principle": "把折线展开为线段；检查交点是否在允许的线段或射线上。",
      "hints": [
        "把折线展开为线段；检查交点是否在允许的线段或射线上。",
        "整条轴允许时，反射连线交轴于 y=4。",
        "本题范围内 A、B 都在 P 上方。"
      ],
      "steps": [
        "整条轴允许时，反射连线交轴于 y=4。",
        "本题范围内 A、B 都在 P 上方。",
        "P 向上走使两段距离都缩短，故选上端。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "y=1 时平方距离为 34、10，分别是允许区间内各自的最小值。",
      "options": [
        "(0,1)",
        "(0,−1)",
        "(0,0)",
        "(0,4)"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "short",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对反射、平移与最短路边界设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-expressions-powers-c": {
      "id": "m-expressions-powers-c",
      "topic": "expressions",
      "group": "algebra",
      "status": "自主命题",
      "title": "幂的运算与系数 · 限时小测",
      "statement": "已知 2^a×4^b=2⁹，a、b 都为正整数，且 a=b。求 a。",
      "principle": "分别处理系数、字母指数和负号，辨别积的乘方与幂的乘法。",
      "hints": [
        "分别处理系数、字母指数和负号，辨别积的乘方与幂的乘法。",
        "把 4^b 写成 2^(2b)。",
        "指数相等给 a+2b=9。"
      ],
      "steps": [
        "把 4^b 写成 2^(2b)。",
        "指数相等给 a+2b=9。",
        "代 a=b 得 a=3。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "2³×4³=8×64=512=2⁹。",
      "options": [
        "4",
        "6",
        "9",
        "3"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "powers",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对幂的运算与系数设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-expressions-powers-r": {
      "id": "m-expressions-powers-r",
      "topic": "expressions",
      "group": "algebra",
      "status": "自主命题",
      "title": "幂的运算与系数 · 隔天复测",
      "statement": "化简 (2xy²)³÷(4x²y³)，其中 xy≠0。",
      "principle": "分别处理系数、字母指数和负号，辨别积的乘方与幂的乘法。",
      "hints": [
        "分别处理系数、字母指数和负号，辨别积的乘方与幂的乘法。",
        "分子为 8x³y⁶。",
        "系数 8÷4=2，指数作差。"
      ],
      "steps": [
        "分子为 8x³y⁶。",
        "系数 8÷4=2，指数作差。",
        "得 2xy³。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "取 x=2、y=2，两式均为 32。",
      "options": [
        "2xy³",
        "2x²y",
        "4xy³",
        "2xy²"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "powers",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对幂的运算与系数设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-expressions-identity-c": {
      "id": "m-expressions-identity-c",
      "topic": "expressions",
      "group": "algebra",
      "status": "自主命题",
      "title": "平方差、完全平方与整体代入 · 限时小测",
      "statement": "求展开式 (3x−2)⁴ 中除常数项之外的所有系数之和。",
      "principle": "根据结构决定展开、因式分解还是直接使用整体关系。",
      "hints": [
        "根据结构决定展开、因式分解还是直接使用整体关系。",
        "令 x=1 得全部系数和为 1。",
        "令 x=0 得常数项 16。"
      ],
      "steps": [
        "令 x=1 得全部系数和为 1。",
        "令 x=0 得常数项 16。",
        "两者相减为 −15。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "直接用 (9x²−12x+4)² 展开，系数为 81、−216、216、−96、16，去掉 16 后和为 −15。",
      "options": [
        "15",
        "−15",
        "1",
        "−16"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "identity",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对平方差、完全平方与整体代入设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-expressions-identity-r": {
      "id": "m-expressions-identity-r",
      "topic": "expressions",
      "group": "algebra",
      "status": "自主命题",
      "title": "平方差、完全平方与整体代入 · 隔天复测",
      "statement": "若 x+y=5、x²+y²=17，求 xy。",
      "principle": "根据结构决定展开、因式分解还是直接使用整体关系。",
      "hints": [
        "根据结构决定展开、因式分解还是直接使用整体关系。",
        "平方公式给 25=17+2xy。",
        "移项得 2xy=8。"
      ],
      "steps": [
        "平方公式给 25=17+2xy。",
        "移项得 2xy=8。",
        "故 xy=4。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "x=1、y=4 代回，和为 5，平方和 17，积为 4。",
      "options": [
        "8",
        "−4",
        "4",
        "21"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "identity",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对平方差、完全平方与整体代入设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-expressions-fraction-c": {
      "id": "m-expressions-fraction-c",
      "topic": "expressions",
      "group": "algebra",
      "status": "自主命题",
      "title": "分式定义域、约分与通分 · 限时小测",
      "statement": "化简 (x²−9)/(x²−6x+9)·(x−3)/(x+3)。",
      "principle": "先列原分母限制，通分按整体乘因子，约分只约公因式。",
      "hints": [
        "先列原分母限制，通分按整体乘因子，约分只约公因式。",
        "原分母为 (x−3)² 与 x+3，排除 ±3。",
        "分解 x²−9=(x−3)(x+3)。"
      ],
      "steps": [
        "原分母为 (x−3)² 与 x+3，排除 ±3。",
        "分解 x²−9=(x−3)(x+3)。",
        "约去两组非零公因式，结果为 1。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "在 x=0 原式为 (−9/9)×(−3/3)=1。±3 处至少一项分母为零。",
      "options": [
        "1，x≠3",
        "1，x≠±3",
        "1，任意实数",
        "(x+3)/(x−3)，x≠±3"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "fraction",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对分式定义域、约分与通分设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-expressions-fraction-r": {
      "id": "m-expressions-fraction-r",
      "topic": "expressions",
      "group": "algebra",
      "status": "自主命题",
      "title": "分式定义域、约分与通分 · 隔天复测",
      "statement": "化简 (x+2)/(x−2)−4/(x−2)。",
      "principle": "先列原分母限制，通分按整体乘因子，约分只约公因式。",
      "hints": [
        "先列原分母限制，通分按整体乘因子，约分只约公因式。",
        "共同分母 x−2，先列 x≠2。",
        "分子为 x+2−4=x−2。"
      ],
      "steps": [
        "共同分母 x−2，先列 x≠2。",
        "分子为 x+2−4=x−2。",
        "约分得 1，保留限制。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "取 x=4，原式 3−2=1；取 x=2 时分母为零。",
      "options": [
        "1，任意实数",
        "1，x≠−2",
        "1，x≠2",
        "0，x≠2"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "fraction",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对分式定义域、约分与通分设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-ranges-integer-c": {
      "id": "m-ranges-integer-c",
      "topic": "ranges",
      "group": "algebra",
      "status": "自主命题",
      "title": "开闭端点、整数解及参数 · 限时小测",
      "statement": "不等式组 a≤x<7 恰有四个整数解。求 a 的范围。",
      "principle": "先确定可取的最小或最大整数，再倒推参数端点能否取等。",
      "hints": [
        "先确定可取的最小或最大整数，再倒推参数端点能否取等。",
        "整数解必须为 3、4、5、6。",
        "排除 2 要 a>2。"
      ],
      "steps": [
        "整数解必须为 3、4、5、6。",
        "排除 2 要 a>2。",
        "包含 3 要 a≤3。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "a=2 会多出 2；a=3 正好 4 个。",
      "options": [
        "2≤a<3",
        "3≤a<4",
        "3<a≤4",
        "2<a≤3"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "integer",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对开闭端点、整数解及参数设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-ranges-integer-r": {
      "id": "m-ranges-integer-r",
      "topic": "ranges",
      "group": "algebra",
      "status": "自主命题",
      "title": "开闭端点、整数解及参数 · 隔天复测",
      "statement": "对于整数 x，不等式组 2x>5 且 x<a 只有两解。求 a 的范围。",
      "principle": "先确定可取的最小或最大整数，再倒推参数端点能否取等。",
      "hints": [
        "先确定可取的最小或最大整数，再倒推参数端点能否取等。",
        "第一个条件给最小整数 3。",
        "要保留第二个整数 4，则 a>4。"
      ],
      "steps": [
        "第一个条件给最小整数 3。",
        "要保留第二个整数 4，则 a>4。",
        "要排除 5，则 a≤5。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "a=5 时 3、4 可取；a=4 时 4 被排除。",
      "options": [
        "4<a≤5",
        "4≤a<5",
        "3<a≤4",
        "5<a≤6"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "integer",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对开闭端点、整数解及参数设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-ranges-equation-c": {
      "id": "m-ranges-equation-c",
      "topic": "ranges",
      "group": "algebra",
      "status": "自主命题",
      "title": "分式方程验根与参数筛选 · 限时小测",
      "statement": "解 (x−1)/(x−3)=2/(x−3)。",
      "principle": "去分母前记住限制，变形后把候选代回原式。",
      "hints": [
        "去分母前记住限制，变形后把候选代回原式。",
        "定义域 x≠3。",
        "去分母得 x−1=2。"
      ],
      "steps": [
        "定义域 x≠3。",
        "去分母得 x−1=2。",
        "唯一候选 x=3 使原分母为零，舍去。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "若 x≠3，两边相减为 (x−3)/(x−3)=1，因此不可能相等。",
      "options": [
        "无解",
        "x=3",
        "x=1",
        "x=2"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "equation",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对分式方程验根与参数筛选设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-ranges-equation-r": {
      "id": "m-ranges-equation-r",
      "topic": "ranges",
      "group": "algebra",
      "status": "自主命题",
      "title": "分式方程验根与参数筛选 · 隔天复测",
      "statement": "关于 x 的方程 (x−2)/(x−1)=a。取哪个 a 时原方程无解？",
      "principle": "去分母前记住限制，变形后把候选代回原式。",
      "hints": [
        "去分母前记住限制，变形后把候选代回原式。",
        "x≠1。",
        "整理得 (1−a)x=2−a。"
      ],
      "steps": [
        "x≠1。",
        "整理得 (1−a)x=2−a。",
        "a=1 时变成 0=1，所以无解；其余 a 得有限解且无法等于 1。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "原式可写为 1−1/(x−1)，分式部分无法等于零，所以整体无法为 1。",
      "options": [
        "0",
        "1",
        "2",
        "−1"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "equation",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对分式方程验根与参数筛选设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-ranges-minimum-c": {
      "id": "m-ranges-minimum-c",
      "topic": "ranges",
      "group": "algebra",
      "status": "自主命题",
      "title": "最值与能否取到 · 限时小测",
      "statement": "x 为整数，x≥1，求 (x−3/2)²+1 的最小值。",
      "principle": "先找理论边界，再把取等值代回约束检验。",
      "hints": [
        "先找理论边界，再把取等值代回约束检验。",
        "连续情况下在 3/2 取得最低。",
        "允许的最近整数是 1、2。"
      ],
      "steps": [
        "连续情况下在 3/2 取得最低。",
        "允许的最近整数是 1、2。",
        "各相距 1/2，平方后加 1 得 5/4。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "其他允许整数 x≥3，距离至少为 3/2，得到更大值。",
      "options": [
        "1",
        "2",
        "9/4",
        "5/4"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "minimum",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对最值与能否取到设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-ranges-minimum-r": {
      "id": "m-ranges-minimum-r",
      "topic": "ranges",
      "group": "algebra",
      "status": "自主命题",
      "title": "最值与能否取到 · 隔天复测",
      "statement": "已知 a、b 为正数、a+b=8。求 a²+b² 的最小值。",
      "principle": "先找理论边界，再把取等值代回约束检验。",
      "hints": [
        "先找理论边界，再把取等值代回约束检验。",
        "由平方公式，a²+b²=[(a+b)²+(a−b)²]/2。",
        "因此至少为 64/2=32。"
      ],
      "steps": [
        "由平方公式，a²+b²=[(a+b)²+(a−b)²]/2。",
        "因此至少为 64/2=32。",
        "a=b=4 满足正数条件，可取等。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "代入 a=b=4，二者平方和 16+16=32。",
      "options": [
        "32",
        "16",
        "64",
        "不存在"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "minimum",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对最值与能否取到设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-roots-domain-c": {
      "id": "m-roots-domain-c",
      "topic": "roots",
      "group": "algebra",
      "status": "自主命题",
      "title": "二次根式的取值范围 · 限时小测",
      "statement": "√(x+1)+1/√(5−x) 有意义，x 的范围是？",
      "principle": "普通根号要求被开方数非负；根号作为分母时被开方数必须为正。",
      "hints": [
        "普通根号要求被开方数非负；根号作为分母时被开方数必须为正。",
        "第一个根号要求 x≥−1。",
        "第二个根号在分母，要求 x<5。"
      ],
      "steps": [
        "第一个根号要求 x≥−1。",
        "第二个根号在分母，要求 x<5。",
        "取两个条件的交集。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "x=−1 可代，x=5 使第二个分母为 0。",
      "options": [
        "−1<x≤5",
        "−1≤x<5",
        "−1≤x≤5",
        "x≥5"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "domain",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对二次根式的取值范围设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-roots-domain-r": {
      "id": "m-roots-domain-r",
      "topic": "roots",
      "group": "algebra",
      "status": "自主命题",
      "title": "二次根式的取值范围 · 隔天复测",
      "statement": "√(4−x)/(x−2) 有意义，求 x 的取值范围。",
      "principle": "普通根号要求被开方数非负；根号作为分母时被开方数必须为正。",
      "hints": [
        "普通根号要求被开方数非负；根号作为分母时被开方数必须为正。",
        "分子根号要求 4−x≥0。",
        "分母要求 x−2≠0。"
      ],
      "steps": [
        "分子根号要求 4−x≥0。",
        "分母要求 x−2≠0。",
        "因此 x≤4 且 x≠2。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "x=4 可代并得 0，x=2 使分母为零，x=5 使根号无意义。",
      "options": [
        "x<4 且 x≠2",
        "x≥4 且 x≠2",
        "x≤4 且 x≠2",
        "x≤4"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "domain",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对二次根式的取值范围设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-roots-simplify-c": {
      "id": "m-roots-simplify-c",
      "topic": "roots",
      "group": "algebra",
      "status": "自主命题",
      "title": "最简根式与同类根式 · 限时小测",
      "statement": "若 x<2，化简 √[(x−2)²]+x。",
      "principle": "提取平方因子后再合并，√(u²)=|u|。",
      "hints": [
        "提取平方因子后再合并，√(u²)=|u|。",
        "√[(x−2)²]=|x−2|。",
        "x<2 时，绝对值等于 2−x。"
      ],
      "steps": [
        "√[(x−2)²]=|x−2|。",
        "x<2 时，绝对值等于 2−x。",
        "再加 x 得 2。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "取 x=1 准确得到 1+1=2；取 x=−1 也得到 3−1=2。",
      "options": [
        "2x−2",
        "−2",
        "x+2",
        "2"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "simplify",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对最简根式与同类根式设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-roots-simplify-r": {
      "id": "m-roots-simplify-r",
      "topic": "roots",
      "group": "algebra",
      "status": "自主命题",
      "title": "最简根式与同类根式 · 隔天复测",
      "statement": "化简 2√45−√20+√5。",
      "principle": "提取平方因子后再合并，√(u²)=|u|。",
      "hints": [
        "提取平方因子后再合并，√(u²)=|u|。",
        "√45=3√5、√20=2√5。",
        "代入后为 6√5−2√5+√5。"
      ],
      "steps": [
        "√45=3√5、√20=2√5。",
        "代入后为 6√5−2√5+√5。",
        "结果 5√5。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "把各项写成以 √5 为单位的系数，6−2+1=5。",
      "options": [
        "5√5",
        "4√5",
        "6√5",
        "7√5"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "simplify",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对最简根式与同类根式设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-roots-product-c": {
      "id": "m-roots-product-c",
      "topic": "roots",
      "group": "algebra",
      "status": "自主命题",
      "title": "根式乘除、比较与距离 · 限时小测",
      "statement": "直角三角形两直角边为 2、4。斜边写成最简根式是多少？",
      "principle": "乘除时先查根号范围，再用平方或勾股核验。",
      "hints": [
        "乘除时先查根号范围，再用平方或勾股核验。",
        "由勾股，斜边平方为 2²+4²=20。",
        "边长取正根。"
      ],
      "steps": [
        "由勾股，斜边平方为 2²+4²=20。",
        "边长取正根。",
        "√20=2√5。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "(2√5)²=20，并且 2√5>4，符合斜边最长。",
      "options": [
        "√6",
        "4√2",
        "2√5",
        "5"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "product",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对根式乘除、比较与距离设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-roots-product-r": {
      "id": "m-roots-product-r",
      "topic": "roots",
      "group": "algebra",
      "status": "自主命题",
      "title": "根式乘除、比较与距离 · 隔天复测",
      "statement": "计算 √45/√5，再与 2√2 比较。",
      "principle": "乘除时先查根号范围，再用平方或勾股核验。",
      "hints": [
        "乘除时先查根号范围，再用平方或勾股核验。",
        "√45/√5=√9=3。",
        "两比较数均正，平方为 9、8。"
      ],
      "steps": [
        "√45/√5=√9=3。",
        "两比较数均正，平方为 9、8。",
        "因此商较大。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "反乘验证 3√5=√45，再核对 9>8。",
      "options": [
        "商为 3，且较小",
        "商为 9，且较大",
        "商为 √40，且较小",
        "商为 3，且较大"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "product",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对根式乘除、比较与距离设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-functions-read-c": {
      "id": "m-functions-read-c",
      "topic": "functions",
      "group": "motion",
      "status": "自主命题",
      "title": "读图表、看起点和变化量 · 限时小测",
      "statement": "水箱开始有 15 升水。6 分钟后有 39 升，期间匀速进水。求 t 分钟后的水量 y。",
      "principle": "把 x=0 的值与每增加一个单位的变化分开。",
      "hints": [
        "把 x=0 的值与每增加一个单位的变化分开。",
        "开始水量为 15 升。",
        "经过 6 分钟增加 24 升，每分钟增加 4 升。"
      ],
      "steps": [
        "开始水量为 15 升。",
        "经过 6 分钟增加 24 升，每分钟增加 4 升。",
        "公式为 y=15+4t，6 分钟后有 39 升。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "检查 t=0 得 15，t=6 得 39，差 24 除以 6 得 4。",
      "options": [
        "y=4+15t",
        "y=4t",
        "y=15+6t",
        "y=15+4t"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "read",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对读图表、看起点和变化量设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-functions-read-r": {
      "id": "m-functions-read-r",
      "topic": "functions",
      "group": "motion",
      "status": "自主命题",
      "title": "读图表、看起点和变化量 · 隔天复测",
      "statement": "水箱开始有 6 升水。4 分钟后有 26 升，期间匀速进水。求 t 分钟后的水量 y。",
      "principle": "把 x=0 的值与每增加一个单位的变化分开。",
      "hints": [
        "把 x=0 的值与每增加一个单位的变化分开。",
        "开始水量为 6 升。",
        "经过 4 分钟增加 20 升，每分钟增加 5 升。"
      ],
      "steps": [
        "开始水量为 6 升。",
        "经过 4 分钟增加 20 升，每分钟增加 5 升。",
        "公式为 y=6+5t，4 分钟后有 26 升。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "检查 t=0 得 6，t=4 得 26，差 20 除以 4 得 5。",
      "options": [
        "y=6+5t",
        "y=5+6t",
        "y=5t",
        "y=6+4t"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "read",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对读图表、看起点和变化量设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-functions-fit-c": {
      "id": "m-functions-fit-c",
      "topic": "functions",
      "group": "motion",
      "status": "自主命题",
      "title": "用两点求一次函数 · 限时小测",
      "statement": "一次函数经过 (−1,7)、(2,1)，求解析式。",
      "principle": "先用两点的纵向变化除以横向变化，再代点求常数项。",
      "hints": [
        "先用两点的纵向变化除以横向变化，再代点求常数项。",
        "横向增 3，纵向减 6，k=−2。",
        "把 (2,1) 代入得 b=5。"
      ],
      "steps": [
        "横向增 3，纵向减 6，k=−2。",
        "把 (2,1) 代入得 b=5。",
        "故 y=−2x+5。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "把 (−1,7) 代入 2+5=7，同时核对第二点。",
      "options": [
        "y=2x+5",
        "y=−2x+7",
        "y=−2x+5",
        "y=−3x+4"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "fit",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对用两点求一次函数设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-functions-fit-r": {
      "id": "m-functions-fit-r",
      "topic": "functions",
      "group": "motion",
      "status": "自主命题",
      "title": "用两点求一次函数 · 隔天复测",
      "statement": "一次函数与 y 轴交于 (0,6)，与 x 轴交于 (3,0)，求解析式。",
      "principle": "先用两点的纵向变化除以横向变化，再代点求常数项。",
      "hints": [
        "先用两点的纵向变化除以横向变化，再代点求常数项。",
        "过 y 轴时 x=0，故 b=6。",
        "代入 (3,0)，解 3k+6=0，得 k=−2。"
      ],
      "steps": [
        "过 y 轴时 x=0，故 b=6。",
        "代入 (3,0)，解 3k+6=0，得 k=−2。",
        "表达式为 y=−2x+6。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "代 x=3 得 0，代 x=0 得 6，两个截距均吻合。",
      "options": [
        "y=2x+6",
        "y=−3x+6",
        "y=−2x+3",
        "y=−2x+6"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "fit",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对用两点求一次函数设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-functions-compare-c": {
      "id": "m-functions-compare-c",
      "topic": "functions",
      "group": "motion",
      "status": "自主命题",
      "title": "比较方案、交点及分段 · 限时小测",
      "statement": "收费 A 前 2 小时共 10 元，超过 2 小时的部分每小时另收 3 元。B 全程每小时 4 元。租 5 小时哪一项正确？",
      "principle": "分别写出各段式子，比较相等点后检查端点归属。",
      "hints": [
        "分别写出各段式子，比较相等点后检查端点归属。",
        "A 超出 2 小时的部分是 3 小时。",
        "A=10+3×3=19，B=4×5=20。"
      ],
      "steps": [
        "A 超出 2 小时的部分是 3 小时。",
        "A=10+3×3=19，B=4×5=20。",
        "A 少 1 元。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "分段规则在 x>2 时可写 A=3x+4，x=5 得 19。",
      "options": [
        "A 为 25 元，比 B 多 5 元",
        "A 与 B 同为 20 元",
        "A 为 19 元，比 B 少 1 元",
        "A 为 15 元，比 B 少 5 元"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "compare",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对比较方案、交点及分段设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-functions-compare-r": {
      "id": "m-functions-compare-r",
      "topic": "functions",
      "group": "motion",
      "status": "自主命题",
      "title": "比较方案、交点及分段 · 隔天复测",
      "statement": "收费 A 前 3 小时共 12 元，之后每超出一小时另收 2 元。B 每小时 4 元。只考虑超过 3 小时，何时 A 更便宜？",
      "principle": "分别写出各段式子，比较相等点后检查端点归属。",
      "hints": [
        "分别写出各段式子，比较相等点后检查端点归属。",
        "对 x>3，A=12+2(x−3)=2x+6。",
        "B=4x，差 A−B=6−2x。"
      ],
      "steps": [
        "对 x>3，A=12+2(x−3)=2x+6。",
        "B=4x，差 A−B=6−2x。",
        "x>3 时差恒小于零。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "边界 x=3 两者同为 12，超出后 A 每小时只加 2，B 加 4。",
      "options": [
        "超过 6 小时才便宜",
        "两方案始终等价",
        "在 3 到 4 小时更贵",
        "始终更便宜"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "compare",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对比较方案、交点及分段设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-data-center-c": {
      "id": "m-data-center-c",
      "topic": "data",
      "group": "algebra",
      "status": "自主命题",
      "title": "平均数、中位数和众数 · 限时小测",
      "statement": "五个数据 8、2、4、4、7 中把 8 改为 18。中位数和平均数怎样变化？",
      "principle": "中位数看排序位置，众数看出现次数，平均数看总量。",
      "hints": [
        "中位数看排序位置，众数看出现次数，平均数看总量。",
        "换值前后排序的第三个数据均为 4。",
        "总量增加 10，样本数仍为 5。"
      ],
      "steps": [
        "换值前后排序的第三个数据均为 4。",
        "总量增加 10，样本数仍为 5。",
        "平均数增加 10÷5=2。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "原平均数 25÷5=5，新平均数 35÷5=7。",
      "options": [
        "中位数不变，平均数增加 2",
        "二者都增加 2",
        "中位数增加，平均数不变",
        "平均数增加 10"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "center",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对平均数、中位数和众数设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-data-center-r": {
      "id": "m-data-center-r",
      "topic": "data",
      "group": "algebra",
      "status": "自主命题",
      "title": "平均数、中位数和众数 · 隔天复测",
      "statement": "数据 2、3、3、7、10。若只改最大值 10 为 15，哪个统计量一定改变？",
      "principle": "中位数看排序位置，众数看出现次数，平均数看总量。",
      "hints": [
        "中位数看排序位置，众数看出现次数，平均数看总量。",
        "排序中间值仍为 3。",
        "出现最多的仍是 3。"
      ],
      "steps": [
        "排序中间值仍为 3。",
        "出现最多的仍是 3。",
        "总和增加 5、个数不变，平均数增 1。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "两组平均数分别为 5、6；中位数与众数都为 3。",
      "options": [
        "中位数",
        "平均数",
        "众数",
        "中位数和众数"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "center",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对平均数、中位数和众数设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-data-weights-c": {
      "id": "m-data-weights-c",
      "topic": "data",
      "group": "algebra",
      "status": "自主命题",
      "title": "频数与加权平均 · 限时小测",
      "statement": "过程成绩 80 分占 40%，期末 90 分占 60%。综合成绩是多少？",
      "principle": "每种取值乘其频数，最后除以总频数。",
      "hints": [
        "每种取值乘其频数，最后除以总频数。",
        "按权重分别计入 80×0.4 和 90×0.6。",
        "两部分为 32 和 54。"
      ],
      "steps": [
        "按权重分别计入 80×0.4 和 90×0.6。",
        "两部分为 32 和 54。",
        "合计 86。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "从 80 提升到 90 的差是 10，期末占六成，所以综合为 80+6。",
      "options": [
        "85",
        "86",
        "84",
        "170"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "weights",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对频数与加权平均设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-data-weights-r": {
      "id": "m-data-weights-r",
      "topic": "data",
      "group": "algebra",
      "status": "自主命题",
      "title": "频数与加权平均 · 隔天复测",
      "statement": "3 人得 60 分，另 2 人得 x 分。五人平均分为 68，求 x。",
      "principle": "每种取值乘其频数，最后除以总频数。",
      "hints": [
        "每种取值乘其频数，最后除以总频数。",
        "五人总分应为 340。",
        "三人总分 180，另外两人共 160。"
      ],
      "steps": [
        "五人总分应为 340。",
        "三人总分 180，另外两人共 160。",
        "每人 80。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "用 (3×60+2×80)÷5 核对为 68。",
      "options": [
        "76",
        "68",
        "80",
        "40"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "weights",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对频数与加权平均设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-data-variation-c": {
      "id": "m-data-variation-c",
      "topic": "data",
      "group": "algebra",
      "status": "自主命题",
      "title": "方差、稳定性与样本代表性 · 限时小测",
      "statement": "同一位同学的三次成绩原是 6、8、10。若每次都加 2 分，平均数和方差怎样变化？",
      "principle": "比较稳定性看波动。平均值作同一基准，样本还要看代表性。",
      "hints": [
        "比较稳定性看波动。平均值作同一基准，样本还要看代表性。",
        "每项加 2，总和多 6，所以平均数加 2。",
        "新数据和新平均数同时加 2。"
      ],
      "steps": [
        "每项加 2，总和多 6，所以平均数加 2。",
        "新数据和新平均数同时加 2。",
        "偏差未变，方差也未变。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "原偏差和新偏差都是 −2、0、2，方差都是 8/3。",
      "options": [
        "平均数不变，方差加 2",
        "二者都加 2",
        "二者均不变",
        "平均数加 2，方差不变"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "variation",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对方差、稳定性与样本代表性设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-data-variation-r": {
      "id": "m-data-variation-r",
      "topic": "data",
      "group": "algebra",
      "status": "自主命题",
      "title": "方差、稳定性与样本代表性 · 隔天复测",
      "statement": "甲的数据为 4、6、8，乙的数据为 5、6、7。题目要求选更稳定的一组。选谁并说明依据？",
      "principle": "比较稳定性看波动。平均值作同一基准，样本还要看代表性。",
      "hints": [
        "比较稳定性看波动。平均值作同一基准，样本还要看代表性。",
        "二者平均都是 6。",
        "甲偏差平方和 8，乙为 2。"
      ],
      "steps": [
        "二者平均都是 6。",
        "甲偏差平方和 8，乙为 2。",
        "各除以 3，乙的方差较小。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "两组同以 6 为中心，乙的两端只偏离 1，甲偏离 2。",
      "options": [
        "乙，方差为 2/3",
        "甲，方差为 2/3",
        "一样，平均相同",
        "乙，方差为 8/3"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "variation",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对方差、稳定性与样本代表性设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-dynamic-angles-spin-c": {
      "id": "m-dynamic-angles-spin-c",
      "topic": "dynamic-angles",
      "group": "dynamic-angle",
      "status": "自主命题",
      "title": "单射线旋转与角度表达式 · 限时小测",
      "statement": "∠AOB=120°。OC 从 OA 出发以每秒 8° 向 OB 旋转。第几秒时 ∠BOC 第一次等于 ∠AOC？",
      "principle": "先确定初始角度和速率，再写出 θ(t)，注意方向与单位。",
      "hints": [
        "先确定初始角度和速率，再写出 θ(t)，注意方向与单位。",
        "∠AOC=8t，∠BOC=120°−8t。",
        "令两者相等：8t=120°−8t。"
      ],
      "steps": [
        "∠AOC=8t，∠BOC=120°−8t。",
        "令两者相等：8t=120°−8t。",
        "解得 t=7.5。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "t=7.5 时 ∠AOC=∠BOC=60°，OC 恰在角平分线上。",
      "options": [
        "10",
        "7.5",
        "15",
        "8"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "spin",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对单射线旋转与角度表达式设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-dynamic-angles-spin-r": {
      "id": "m-dynamic-angles-spin-r",
      "topic": "dynamic-angles",
      "group": "dynamic-angle",
      "status": "自主命题",
      "title": "单射线旋转与角度表达式 · 隔天复测",
      "statement": "∠AOB=100°。OC 从 OA 出发以每秒 4° 向 OB 旋转，OD 从 OA 出发以每秒 6° 向 OB 旋转。第几秒时 ∠COD 第一次为 40°？",
      "principle": "先确定初始角度和速率，再写出 θ(t)，注意方向与单位。",
      "hints": [
        "先确定初始角度和速率，再写出 θ(t)，注意方向与单位。",
        "∠AOC=4t，∠AOD=6t。",
        "∠COD=|6t−4t|=2t。"
      ],
      "steps": [
        "∠AOC=4t，∠AOD=6t。",
        "∠COD=|6t−4t|=2t。",
        "令 2t=40°，得 t=20。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "t=20 时 ∠AOC=80°、∠AOD=120°>100°，但 OD 在 OB 外，∠COD=120°−80°=40° 仍成立。",
      "options": [
        "5",
        "10",
        "20",
        "8"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "spin",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对单射线旋转与角度表达式设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-dynamic-angles-meet-c": {
      "id": "m-dynamic-angles-meet-c",
      "topic": "dynamic-angles",
      "group": "dynamic-angle",
      "status": "自主命题",
      "title": "两射线相向旋转与相遇 · 限时小测",
      "statement": "∠AOB=150°。OC 从 OA 以每秒 5° 向 OB 旋转，OD 从 OB 以每秒 10° 向 OA 旋转。OD 到达 OA 后停止，OC 继续。OD 停止后 OC 能否到达 OA 的反方向？",
      "principle": "令两射线角度表达式相等，解出 t 后必须检查是否在有效范围内。",
      "hints": [
        "令两射线角度表达式相等，解出 t 后必须检查是否在有效范围内。",
        "OC 到 OB 需 30 秒。",
        "OD 到 OA 需 15 秒后停止在 OA。"
      ],
      "steps": [
        "OC 到 OB 需 30 秒。",
        "OD 到 OA 需 15 秒后停止在 OA。",
        "OC 到达 OB 后停止，不会越过 OA。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "OC 在 0≤t≤30 内从 0° 到 150°，然后停在 150°。永远不会到达 180° 或越过 OA。",
      "options": [
        "OC 不会越过 OA",
        "30",
        "36",
        "OC 到达 OB 后停止"
      ],
      "answer": 0,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "meet",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对两射线相向旋转与相遇设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-dynamic-angles-meet-r": {
      "id": "m-dynamic-angles-meet-r",
      "topic": "dynamic-angles",
      "group": "dynamic-angle",
      "status": "自主命题",
      "title": "两射线相向旋转与相遇 · 隔天复测",
      "statement": "∠AOB=120°。OC 从 OA 以每秒 4° 向 OB，OD 从 OB 以每秒 2° 向 OA。OC 到达 OB 后停止。OD 到达 OA 后也停止。在两者都停止之前，∠COD 第二次为 30° 是第几秒？",
      "principle": "令两射线角度表达式相等，解出 t 后必须检查是否在有效范围内。",
      "hints": [
        "令两射线角度表达式相等，解出 t 后必须检查是否在有效范围内。",
        "相遇前：120°−6t=30°，t=15（第一次）。",
        "相遇后 OC 超前：6t−120°=30°，t=25（第二次）。"
      ],
      "steps": [
        "相遇前：120°−6t=30°，t=15（第一次）。",
        "相遇后 OC 超前：6t−120°=30°，t=25（第二次）。",
        "t=25 在范围内。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "t=15 时 OC=60°、OD=90°，差 30°；t=25 时 OC=100°、OD=70°，差 30°。两次都未停止。",
      "options": [
        "15",
        "25",
        "7.5",
        "20"
      ],
      "answer": 1,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "meet",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对两射线相向旋转与相遇设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-dynamic-angles-bounce-c": {
      "id": "m-dynamic-angles-bounce-c",
      "topic": "dynamic-angles",
      "group": "dynamic-angle",
      "status": "自主命题",
      "title": "折返运动与分段角度 · 限时小测",
      "statement": "∠AOB=72°。OC 从 OA 以每秒 8° 向 OB，到达后原速返回，到 OA 后再折向 OB，如此往复。第 20 秒时 ∠AOC 是多少？",
      "principle": "先算到达边界的时刻，再分段写表达式；返回阶段速率变号。",
      "hints": [
        "先算到达边界的时刻，再分段写表达式；返回阶段速率变号。",
        "单程需 72°÷8°=9 秒。",
        "20 秒=2×9+2，即完成一个往返后又走了 2 秒。"
      ],
      "steps": [
        "单程需 72°÷8°=9 秒。",
        "20 秒=2×9+2，即完成一个往返后又走了 2 秒。",
        "第 18 秒回到 OA，再向 OB 走 2 秒，∠AOC=16°。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "0-9 秒去程，9-18 秒回程，18 秒回到 OA。18-20 秒又向 OB 走 2 秒，∠AOC=16°。",
      "options": [
        "24°",
        "72°",
        "16°",
        "0°"
      ],
      "answer": 2,
      "diagram": "algebra",
      "stage": "限时小测",
      "exam_verified": false,
      "photo": null,
      "skill": "bounce",
      "kind": "达标测验",
      "role": "c",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对折返运动与分段角度设计的限时小测。",
        "url": ""
      },
      "source_type": "自主扩展"
    },
    "m-dynamic-angles-bounce-r": {
      "id": "m-dynamic-angles-bounce-r",
      "topic": "dynamic-angles",
      "group": "dynamic-angle",
      "status": "自主命题",
      "title": "折返运动与分段角度 · 隔天复测",
      "statement": "∠AOB=45°。OC 从 OA 以每秒 9° 向 OB，到达后立即原速返回。在第 3 到第 7 秒之间（含端点），∠AOC 取过哪些值？",
      "principle": "先算到达边界的时刻，再分段写表达式；返回阶段速率变号。",
      "hints": [
        "先算到达边界的时刻，再分段写表达式；返回阶段速率变号。",
        "到 OB 需 45°÷9°=5 秒。",
        "t=3 时 ∠AOC=27°（去程）。"
      ],
      "steps": [
        "到 OB 需 45°÷9°=5 秒。",
        "t=3 时 ∠AOC=27°（去程）。",
        "t=5 时 ∠AOC=45°（到达），t=7 时 ∠AOC=27°（返回）。"
      ],
      "traps": [
        "检查题目要求的等号、点序、取值范围或单位。",
        "交卷前用下方的独立验证思路查一遍。"
      ],
      "verify": "t∈[3,5] 从 27° 升到 45°，t∈[5,7] 从 45° 降到 27°。覆盖 [27°,45°]。",
      "options": [
        "只有 45°",
        "0° 到 36°",
        "9° 到 45°",
        "27° 到 45°"
      ],
      "answer": 3,
      "diagram": "algebra",
      "stage": "隔天复测",
      "exam_verified": false,
      "photo": null,
      "skill": "bounce",
      "kind": "达标测验",
      "role": "r",
      "provenance": {
        "label": "本站自主命题",
        "detail": "针对折返运动与分段角度设计的隔天复测。",
        "url": ""
      },
      "source_type": "自主扩展"
    }
  },
  "assessment_version": 1,
  "version": 2
};
