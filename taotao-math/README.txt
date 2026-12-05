淘淘数学错题研习室 · 学习档案版 v2

本版内容
8 类方法、43 道可判分训练：保留原有 10 道核心例题与 10 道配对验证，
另有 1 道已核对预览的原卷题、5 道明确标注的真题改编、9 道专项训练，
以及从原始错题照片 41–82 可靠重构的 8 道核心例题（c11–c18）。
题量不设置学习上限，后续保留题号扩充，旧进度与历史无需重置。
每类方法有总体解读、识别信号、通用步骤、使用边界与自检问题。
55 张个人原始错题照片（24–36、41–82）单独归档，可按编号和关联解析跳转。

导航与学习路线
首页为学习全景；顶部持续显示学习覆盖、自主掌握、待复习与全局目录。
原始错题、真题训练、方法地图、个人学习档案分开设置入口。
每题可直接跳到题面、原理、判断、提示、步骤、易错点、验证、笔记与历史。
链接示例：#c4/solution、#methods/area、#originals/34、#exams、#progress。
分层训练包括基础诊断、方法例题、变式迁移、综合运用和隔天复测。
专题中给出掌握证据清单：基础独立正确、不同题的变式正确、自评独立讲解、
相隔至少 24 小时再次独立正确。选择题数据不能替代完整纸笔推理的评价。

真题来源与核对边界
资源索引标题标注为东湖高新区2025–2026学年八年级上学期期末。
已目视核对公开预览第 1 页，第 2–7 题的内容；未取得全卷。
预览卷面没有单列区名，区名依据资源索引，不宣称是教育局官方下载。
网站 t1 保留预览第2题的数字和条件，解析自写；t2–t6 更换条件或表达式，
逐题标为真题改编。其他内容不冒充真题。核对日期为 2026-12-05。
来源：
https://www.wh111.com/shuxue/jingxuanshiti/chuzhongshuxue/chuershuxue/bashangshuxueqimo/2026-01-26/84264.html
网站“真题训练”中有完整的逐题标注与来源链接。

个人档案与数据累加
IndexedDB 为历史主存储，每次判断、自评、提示、查看解答、笔记修订、
总体方法确认、原图查看和有效学习时间分别追加事件，不覆盖过去的尝试。
前台活动期间计时；隐藏页面或长时间无交互不持续计入学习时间。
每次判断记录选项、是否正确、提示层数、是否已看解答、耗时与错误原因。
给出正确答案的反馈本身算解答披露，后续提交记为辅助尝试；
点击“盖住答案重新尝试”可开始新一轮，但已有历史保留。
数据库不可用时降级到 localStorage，保存失败时提示立即导出。
旧版摘要迁入时不虚构缺失的逐次答题和时间。

数据迁移与长期分析
“学习档案”可导出完整 JSON 或答题明细 CSV。
JSON v2 含全部历史；导入按事件编号增量合并，同一备份重复导入不会重复计数。
导入前校验完整格式与编号冲突，失败时不部分写入。
v1 旧备份可迁入为“旧版摘要”，已有新历史不会被整体覆盖。
历史支持专题、题目、活动过滤与翻页，显示最近14天趋势及专题统计。
个人档案只在当前浏览器中保存，没有账号服务器或跨设备实时同步。
换浏览器或设备时需要导出再导入；清除站点数据前请先备份。

本地打开与 GitHub Pages
保留 index.html、style.css、app.js、history.js、data.js、originals/ 在同一目录。
无需安装 npm 或后端，可直接打开 index.html；也可运行 python -m http.server。
现有发布目标：
https://github.com/FiveFingersMountain/for-xuan.git 的 main 分支 taotao-math/ 子目录。
站点地址： https://fivefingersmountain.github.io/for-xuan/taotao-math/
保留仓库根目录原有的高三首页、favicon.svg 与 qr.png。
资源使用相对路径，可部署到其他 GitHub Pages 子目录。
GitHub Pages 的设置仍按原 main / (root) 方式发布。
官方说明：
https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

维护与验证
build_site.py 生成发布目录；expand_bank.py 添加题目和题源元数据；
expand_batch2.py 存放批 2 从照片 41–82 重构的题目数据（c11–c18）。
methods.json 为原七类方法说明，代数说明在 expand_bank.py 中。
app_shell.js、analytics_views.js、bank_views.js、geometry.js、sources_view.js
合成为 app.js；history.js 单独负责持久历史，保留已有题号。
validate_math.py 验证数学；qa_browser.mjs 回归题库，qa_history.mjs 验证迁移、
历史、导入去重、导出、多标签页和移动端；package_site.py 核对后打包。
refresh_inventory.py 在批处理后刷新照片库校验清单（source_inventory.json）。
发布包含压缩后的原始错题照片，不包含浏览器测试档案、学习历史或凭据。
原素材目录和旧版 HTML 均未修改。
