## 项目说明：sbml-app

这是一个基于 **uni-app** 的多端应用项目，目录中包含大量 `pages` 页面和自定义 `components` 组件，可打包到 H5、小程序及 App 等多端使用。

从结构上看，项目主要包含以下部分：
- **基础入口**
  - `main.js`：项目入口文件，注册全局组件、插件等。
  - `App.vue`：应用根组件。
  - `pages.json`：页面路由与 TabBar 配置。
- **业务页面**
  - `pages/tabbar`、`pages/tabbarSbml`：底部导航相关页面（如首页、分类、购物车、用户中心、AI 等）。
  - `pages/order`、`pages/product`、`pages/wallet`、`pages/user` 等：订单、商品、钱包、用户中心等业务模块。
- **通用组件**
  - `components/mix-*`：按钮、弹窗、列表单元格、上传图片等 UI 组件。
  - `components/uni-*`、`uni_modules/*`：基于 uni-app 生态的通用组件（如日历、下拉加载、二维码、更新组件等）。
- **静态资源与工具**
  - `static/`：全局样式、图标、图片等资源。
  - `static/js`：请求封装、缓存、工具函数、蓝牙、Amap 等脚本。

---

## 开发环境要求

- **Node.js**：建议 ≥ 14.x
- **包管理器**：推荐使用 `npm`（也可使用 `yarn` / `pnpm`，根据你本地环境选择）
- **HBuilderX / VSCode + uni-app 插件**（二选一或组合）：
  - 如使用 HBuilderX，可直接导入本项目进行运行和打包。
  - 如使用 VSCode，则通过 `@dcloudio/uni-cli` 命令行进行运行和打包。

---

## 安装依赖

在项目根目录（`sbml-app`）执行：

```bash
npm install
```

> 如果网络环境较差，可以配置 npm 源（如 cnpm/淘宝镜像）后再执行安装。

---

## 本地运行（开发调试）

### 1. 通过 HBuilderX 运行（推荐）
- 打开 HBuilderX，选择「文件 → 打开目录」，选择本项目根目录。
- 确认 `manifest.json` 中平台配置正确（如小程序/App/H5 等）。
- 顶部工具栏选择对应平台：
  - 「运行到浏览器」：H5 调试。
  - 「运行到微信小程序模拟器」：微信开发者工具调试。
  - 「运行到 App 模拟器/真机」：移动端调试。

### 2. 通过命令行运行（如果已安装 cli）

以 H5 为例：

```bash
# 开发模式运行 H5
npm run dev:h5

# 如有其它脚本（视 package.json 中配置而定）
# npm run dev:mp-weixin
# npm run dev:app
```

> 具体可根据 `package.json` 中的 `scripts` 字段进行调整和使用。

---

## 打包构建

### 1. 使用 HBuilderX 打包
- 打开项目后，选择「发行 → 原生 App-云打包」或「发行 → 小程序-微信（或其它小程序平台）」。
- 根据指引填写应用信息、图标、证书等。

### 2. 使用命令行构建示例

```bash
# 构建 H5
npm run build:h5

# 构建微信小程序
# npm run build:mp-weixin

# 构建 App（如有配置）
# npm run build:app
```

> 实际可用脚本以 `package.json` 为准，如需我根据其中内容给出更精确命令，可以发我 `package.json`。

---

## 功能模块说明

- **首页与推荐**
  - `pages/tabbar/home.vue`、`pages/tabbarSbml/home.vue`：首页聚合展示、推荐内容及入口导航。
- **商品与分类**
  - `pages/tabbar/category.vue`、`pages/product/list.vue`、`pages/product/detail.vue`：商品分类浏览、商品列表与详情展示，支持 SKU 选择等。
- **购物车与下单**
  - `pages/tabbar/cart.vue`、`pages/order/createOrder.vue`：购物车管理、创建订单、优惠券选择等（`pages/order/components/coupon-select.vue`）。
- **订单与物流**
  - `pages/order/list.vue`、`pages/order/detail.vue`、`pages/order/express.vue`、`pages/order/express-list.vue`：订单列表、订单详情、物流信息查询等。
  - `pages/order/refund.vue`、`pages/order/refundGoods.vue`：订单售后/退款相关功能。
- **用户与账户中心**
  - `pages/tabbar/user.vue`、`pages/user/userInfo.vue`、`pages/user/userSafe.vue`：个人信息、账号安全、密码/安全设置等。
  - `pages/user/aboutUs`、`pages/user/agreement`、`pages/user/help`：关于我们、服务协议、帮助与反馈等。
- **钱包与资金相关**
  - `pages/wallet/pay.vue`、`pages/user/property/property.vue`：钱包支付、资产/账单查看等。
  - `pages/user/withdrawal/*`：绑定银行卡、银行卡列表、提现及提现记录等。
  - `pages/user/integral/*`：积分及积分明细展示。
- **收货地址与配送**
  - `pages/address/list.vue`、`pages/address/manage.vue`：收货地址列表与编辑管理。
  - `pages/wx/receipt`：与微信相关的收货/票据页面（视具体业务而定）。
- **广告与活动**
  - `pages/advertisement/advertisement.vue`、`pages/advertising/advertisingList.vue`、`pages/advertising/adProfitDetail.vue`：广告位展示、广告列表及收益明细。
  - `pages/contest/*`：活动/比赛创建、裁判管理等扩展活动功能。
- **合作伙伴与代理**
  - `pages/partner/addPartner/*`、`pages/partner/partnerManage/*`：合伙人申请、列表管理、业绩等合伙人/代理相关功能。
  - `pages/proxy/proxy.vue`：代理相关页面（可用于招商、代理说明等）。
- **AI 与数据功能**
  - `pages/tabbarSbml/ai.vue`：AI 相关页面，可对接智能助手/模型服务。
  - `pages/cloudeData/cloudeData.vue`、`pages/uploadData/uploadData.vue`：云数据展示与数据上传相关功能。
- **搜索、收藏与评价**
  - `pages/search/search.vue`：商品/内容搜索。
  - `pages/favorite/favorite.vue`：收藏/关注列表。
  - `pages/rating/rating.vue`、`pages/rating/add.vue`：评价列表与新增评价。
- **通知与消息**
  - `pages/notice/notice.vue`：系统通知/公告展示。
- **安全与防护**
  - `pages/safe/waf.vue`：与安全防护（如 WAF）相关的展示或配置页面。
- **下载与引导**
  - `pages/download/app.vue`：App 下载引导页面。
- **其他功能与测试页面**
  - `pages/btLink/*`：蓝牙连接/链接相关页面（结合 `static/js/bluetooth.js` 使用）。
  - `pages/homeWork/*`：作业布置、详情与上传，适用于教育/培训类场景。
  - `pages/wx/wx.vue`：与微信生态相关的聚合页面。
  - `pages/test.vue`、`pages/test/socket.vue`：用于调试或演示的测试页面（如 Socket 通信）。

---

## 目录结构简要说明

- **`App.vue`**：应用根组件，负责全局样式、生命周期等。
- **`main.js`**：入口脚本，初始化 Vue/uni-app 应用。
- **`pages/`**：业务页面，例如：
  - `pages/tabbar/home.vue`：首页 Tab 页面。
  - `pages/tabbarSbml/ai.vue`：AI 相关页面。
  - `pages/order/`：订单创建、详情、物流等页面。
  - `pages/user/`：用户资料、安全、帮助、协议等页面。
- **`components/`**：自定义业务组件与通用 UI 组件。
- **`static/`**：静态资源（CSS、图片、字体等）。
- **`uni_modules/`**：以 uni_modules 方式集成的第三方功能模块（如 `mescroll-uni`、`Sansnn-uQRCode` 等）。
- **`manifest.json`**：应用基础配置（AppID、名称、打包参数等）。
- **`pages.json`**：页面路由配置及导航栏/TabBar 配置。
- **`uni.scss`**：全局 SCSS 变量及样式配置。

---

## 常见问题提示

- **依赖安装失败**：检查 Node 版本，或切换 npm 源后重新执行 `npm install`。
- **运行时报路径错误或白屏**：
  - 检查是否通过 HBuilderX 或 `npm run dev:*` 方式启动。
  - 确认 `pages.json` 中页面路径与实际文件是否一致。
- **小程序/APP 平台特有问题**：
  - 确认对应平台在 `manifest.json` 中已正确开启并配置。
  - 查看对应平台控制台（如微信开发者工具、App 调试控制台）日志信息。

---

## 二次开发建议

- 在 `pages/` 下新增页面时，记得同步修改 `pages.json` 配置页面路由及导航信息。
- 公共样式建议放在 `static/css` 或 `uni.scss` 中统一维护。
- 公用逻辑（如请求封装、缓存、工具函数）优先复用 `static/js` 中已有工具，避免重复造轮子。

---

## 👥 作者

- **wsq** - 924384288@qq.com （需要后端代码请联系我）

## ☕ 支持作者

如果这个项目对你有帮助，请作者喝杯奶茶吧！

![打赏二维码](https://raw.githubusercontent.com/RiverGodo/gallery/main/pay.png)

