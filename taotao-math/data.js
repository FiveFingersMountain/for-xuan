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
    }
  ],
  "sources": [
    [
      24,
      "可辨",
      "上：角三等分与辅助线；下：坐标等腰、线段和与中点证明。核心 c5 选用下题前两问，其余保留供后续扩充。"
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
        "c2"
      ],
      "practice": [
        "e1",
        "e2"
      ],
      "methods": [
        "angle",
        "area"
      ],
      "photos": [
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
      }
    },
    {
      "id": "segments",
      "title": "证明线段相等、求线段和差",
      "cue": "目标是线段关系，常从全等、垂直平分线或截长补短入手。",
      "examples": [
        "c5",
        "c14",
        "c15"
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
      }
    },
    {
      "id": "transforms",
      "title": "旋转、折叠后求角或求点",
      "cue": "先找旋转中心、方向和不变长度，再选全等或坐标。",
      "examples": [
        "c3",
        "n42a"
      ],
      "practice": [
        "e3",
        "n42c",
        "t10"
      ],
      "methods": [
        "rotation",
        "coordinate",
        "congruence"
      ],
      "photos": [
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
      }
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
      }
    },
    {
      "id": "locations",
      "title": "坐标综合与位置是否存在",
      "cue": "按题意列出所有点位，逐个代回条件和允许范围。",
      "examples": [
        "c6",
        "c7",
        "c17"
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
      }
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
      }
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
      }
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
      }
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
      }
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
      }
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
            "用 x 表示整周数，余额 y=10+3x。图上三点的变化趋势，和表里的“每周加 3”一致。"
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
      }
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
      }
    }
  ],
  "version": 2
};
