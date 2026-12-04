淘淘数学错题研习室 · GitHub Pages 发布说明

交付内容
本目录含 10 道核心例题、10 道扩展验证，按七类方法组织。
每题包括原理、三层提示、自绘图、参考步骤、易错点和独立验证。
图形与字体不依赖外部 CDN；无需 npm 安装、后端服务或 API 密钥。

本地打开
1. 完整解压发布包，保留 index.html、style.css、app.js、data.js 在同一目录。
2. 用现代 Chrome、Edge、Firefox 或 Safari 打开 index.html。
3. 如需 HTTP 预览，在该目录运行：python -m http.server 8765
   浏览器访问 http://localhost:8765/。

发布到 GitHub Pages
1. 将解压目录内的文件上传到目标 GitHub 仓库的 main 分支根目录。
   必须包括 index.html、style.css、app.js、data.js、.nojekyll。
   不要把整个外层文件夹上传成仓库根目录下的另一个子目录。
2. 打开仓库 Settings → Pages。
3. Source 选择 Deploy from a branch。
4. 选择 main 分支，目录选择 /(root)，保存。
5. 等待 GitHub Pages 部署完成，使用页面显示的访问地址。
所有资源均使用相对路径，适用于 https://用户名.github.io/仓库名/ 形式。
也可上传到已有仓库的 docs 目录，再把 Pages 目录选择为 /docs。
部署目标与权限以目标仓库为准；本发布包本身尚未执行远程发布。

GitHub 官方设置说明（核对日期 2026-12-04）：
https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

学习记录
答题、笔记和自评保存在当前浏览器 localStorage 中，不上传服务器。
答错立即安排重做；提示后会做为 1 天后；独立讲解为 3 天后。
在“我的复习”可导出 JSON 备份，再在其他浏览器导入。
导入按题号合并，相同题号以导入内容覆盖，未包含的题号保留。
本地文件、HTTP 预览、GitHub Pages 属于不同存储环境；迁移时请导出再导入。
判断题自动核对结论，证明是否完整需要按参考步骤自行或由老师复核。

题目边界
照片按文件名中的 24–36 编号追溯，共 13 张。
“素材核对”页逐张说明采用情况、缺失部分和重构条件。
照片 29 的前文、A 的定义与 P 的完整轨迹缺失，c7 明示补设。
照片 35 仅剩笔记，没有题干，本版未编造该题。
照片 36 的 MN 原图缺失，本版说明了非退化假设。
扩展题为教学训练，不声称是照片原题；部分小问保留为后续素材。
照片 34 下题：面积 4a²/9，选 D，已用全等拼补和坐标面积交叉核验。
照片 30 下题：按可辨坐标，E 通式为 (2−n,3−n)。
坐标点积、旋转向量、三角波等仅作拓展核验；几何主解与适用条件另行说明。

维护
可直接编辑 data.js 中的题目文字，但建议从本地源目录 build_site.py 修改后重建。
build_site.py、validate_math.py、qa_browser.mjs 与验证报告保留在交付源目录，
不在公开发布包中。原照片与旧版 HTML 均未改写，也未打入发布包。
