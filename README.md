# 每日英语 · Daily English

一个可以直接在浏览器打开的英语学习网站。打开 `index.html` 即可访客练习，不需要安装依赖或注册账号；真正的账号与跨设备词表由可选的 Supabase 项目提供。

## 学习内容

- 每个本地自然日有 50 张六级词卡。词卡共七组，第八天起按原顺序循环。外刊区提供固定的 3 篇六级风格精读，可以逐日标记已读。词汇参考[中国教育考试网 CET 考试大纲](https://cet.neea.edu.cn/html1/folder/16113/1588-1.htm)和 [GouTA 第三方六级词书](https://data.getgouta.com/data/book.html?book=cet_r6_cet6&id=cet_r6_cet6)校准难度，自选词头、自编释义，不是官方词频排名。
- 点击词卡「记住了」会把它存入「待复习」。复习词表可以标记「完成复习」，也能在「已复习」中把词放回待复习；同一个词只保存一次。「再学一次」只影响当天的单词卡状态。发音取决于设备上的英语语音。
- 「打开精读」显示原创英文练习文章，每篇五段。窗口底部显示所点英文词在文中的含义，每段有独立的中文译文。练习不是外刊全文的转载或翻译；原文链接分别指向《科学美国人》、《卫报》和美联社。
- 访客词表存在当前浏览器，不会自动导入账号。登录后，「待复习／已复习」词表写入账号，可在另一设备登录取回；每日数字、选卡和已读标记仍仅存在该浏览器，并按账号分开。此前的本机记录不会被删除，但更换了词表，不再计入当天的新词数量。

## 开通邮箱注册与同步

GitHub Pages 只托管网页。未接入后端、直接打开本地 HTML，或浏览器无法加载账号组件时，网站保留访客练习，并明确显示账号不可用；不会把本机访客伪装成已登录账号。

1. 在 [Supabase](https://supabase.com/) 建项目，到 **SQL Editor** 运行 `supabase/review-words.sql`。它创建词表表格并启用行级访问规则：游客无权限，登录用户只能读写自己名下的词。
2. 到 **Authentication** 启用 Email 注册，建议保留邮箱确认。在 **URL Configuration** 把 **Site URL** 和允许的 **Redirect URLs** 设置为网站的实际完整网址（项目站不要漏掉仓库路径和末尾的 `/`）。例如 `https://dengzhenbo74-max.github.io/english-learn/`；网站改过名则填新址。只加自己控制的网站。公开接受注册前应配置 [自定义 SMTP](https://supabase.com/docs/guides/auth/auth-smtp)：内建邮件服务仅供团队邮箱低流量测试。
3. 把项目 HTTPS 地址和 **Publishable key** 填进 `cloud-config.js` 的 `url` 和 `publishableKey`，通过 PR 部署。它是公开前端文件：**不要填 secret key、service_role、SMTP 密码或任何个人邮箱密码**。
4. 在发布后的 HTTPS 网站注册，确认邮箱后登录，标记一个词；再用无痕窗口登录同一账号，确认词表一致。用第二个账号检查它看不到第一个账号的词表。

## 文件

| 文件 | 内容 |
| --- | --- |
| `index.html` | 网页结构 |
| `styles.css` | 样式与响应式布局 |
| `app.js` | 日期、互动与进度存储 |
| `words.js` | 七组单词卡 |
| `readings.js` | 三篇外刊精读的题目与参考链接 |
| `reading-practice.js` | 逐词中文释义和段落译文 |
| `account.js`、`cloud-config.js` | 云端账号与词表接入 |
| `supabase/review-words.sql` | 云端词表及访问限制 |
| `assets/mark.svg` | 网站标识 |

## 数据检查

`node --test` 只运行本地数据检查，不修改或上传文件。它核对七组词卡、三篇文章的参考链接和长度，以及每段是否有译文、每个精读词是否有释义。
