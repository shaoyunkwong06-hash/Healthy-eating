# GLOW & FUEL — Healthy Eating

> 與恩奭一起擁有健康的身材 — 專為日常設計的偶像同步健康飲食指南、食譜清單與 7 日進度追蹤。

本專案為純前端單頁應用程式（SPA），採用 **React 19 + TypeScript + Vite 8 + Tailwind CSS v4** 建置，並使用 Hash Routing（`#welcome`、`#meals`、`#recipe`、`#progress`、`#plan`），可直接部署至 **GitHub Pages** 等靜態網站託管平台。

---

## 目錄

- [技術棧](#技術棧)
- [專案結構](#專案結構)
- [本機開發與啟動](#本機開發與啟動)
- [package.json 調整說明](#packagejson-調整說明)
- [GitHub Actions 自動部署（GitHub Pages）](#github-actions-自動部署github-pages)
- [.gitignore 安全設定](#gitignore-安全設定)
- [常用指令一覽](#常用指令一覽)

---

## 技術棧

- **框架**：React 19 + TypeScript
- **建置工具**：Vite 8（含 `@vitejs/plugin-react`）
- **樣式**：Tailwind CSS v4（透過 `@tailwindcss/vite` 整合）
- **路由與狀態**：Hash Routing + React Custom Hook（`useGlowFuelStore`）
- **部署**：GitHub Actions + GitHub Pages

---

## 專案結構

```text
Healthy-eating/
├── .github/
│   └── workflows/
│       └── deploy.yml       # GitHub Pages 自動部署工作流程
├── design/                  # 設計稿參考檔案
├── src/
│   ├── components/          # 共用介面元件（AppChrome、SafeImage）
│   ├── data/                # 食譜與 7 日挑戰資料
│   ├── hooks/               # 應用狀態管理（useGlowFuelStore）
│   ├── screens/             # 頁面元件（歡迎頁、餐點篩選、食譜詳情、每週進度、計畫設定）
│   ├── App.tsx              # 主元件與 Hash 路由控制
│   ├── index.css            # Tailwind v4 主題變數與全域樣式
│   └── main.tsx             # React 進入點
├── .env.example             # 環境變數範本（實際 .env 不會被上傳）
├── .gitignore               # Git 忽略規則
├── index.html               # HTML 入口
├── package.json             # 專案資訊、指令與套件相依設定
├── tsconfig.json            # TypeScript 設定
└── vite.config.ts           # Vite 設定（支援動態 base path）
```

---

## 本機開發與啟動

### 環境需求

- **Node.js**：`>= 20`（GitHub Actions 使用 Node.js 22 LTS）
- **npm**：隨 Node.js 附帶

### 步驟

1. **安裝相依套件**

   ```bash
   npm install
   ```

2. **啟動開發伺服器**

   ```bash
   npm run dev
   ```

   啟動後於瀏覽器開啟：`http://localhost:3000/`

3. **執行型別檢查**

   ```bash
   npm run typecheck
   ```

4. **建置正式版本並本機預覽**

   ```bash
   npm run build
   npm run preview
   ```

   若要模擬 GitHub Pages 子路徑（`/Healthy-eating/`）建置：

   ```bash
   npm run build:pages
   ```

---

## package.json 調整說明

整理了原本由 AI Studio 範本產生的設定，使其更貼近實際前端專案結構：

1. **更新專案中繼資料**：
   - `name`：`react-example` → `healthy-eating`
   - `version`：`0.0.0` → `1.0.0`
   - 補上 `description`、`homepage`、`engines`（`node >= 20`）
2. **分類並精簡相依套件**：
   - `dependencies`：保留執行期所需的 `react`、`react-dom`。
   - `devDependencies`：將建置期工具（`vite`、`@vitejs/plugin-react`、`@tailwindcss/vite`、`tailwindcss`、`typescript` 與型別套件）歸類於此。
   - 移除 `src/` 中未實際使用的範本套件：`@google/genai`、`express`、`dotenv`、`motion`、`lucide-react`、`@types/express`、`autoprefixer`、`esbuild`、`tsx`。
   - 若未來需要重新加入上述功能（例如串接 Gemini API 或使用圖示庫），只需執行 `npm install <套件名稱>` 即可。
3. **補充實用腳本指令**：
   - 新增 `build:pages`：套用 `VITE_BASE_PATH=/Healthy-eating/` 建置，方便本機驗證 GitHub Pages 路徑。
   - 新增 `typecheck`（保留 `lint` 相容性）。
   - 更新 `preview` 埠號設定（`4173`）與 `clean` 指令（移除多餘的 `server.js`）。
4. **Vite 動態 `base` 設定（`vite.config.ts`）**：
   - 新增 `base: process.env.VITE_BASE_PATH || '/'`，兼顧本機開發（`/`）與 GitHub Pages 子路徑部署（`/<repo-name>/`）。

---

## GitHub Actions 自動部署（GitHub Pages）

工作流程檔案位於 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)。

### 觸發條件

- 推送（`push`）至 `main` 分支時自動觸發。
- 亦支援於 GitHub 網站的 **Actions** 頁面手動觸發（`workflow_dispatch`）。

### 執行流程

1. **Build 工作**
   - 檢出程式碼（`actions/checkout@v4`）
   - 設定 Node.js 22 並啟用 npm 快取（`actions/setup-node@v4`）
   - 嚴格依 `package-lock.json` 安裝套件（`npm ci`）
   - 執行 TypeScript 型別檢查（`npm run typecheck`）
   - 帶入 `VITE_BASE_PATH: /${{ github.event.repository.name }}/` 建置靜態檔（`npm run build`）
   - 設定 Pages 並上傳 `./dist` 產物
2. **Deploy 工作**
   - 將產物部署至 GitHub Pages（`actions/deploy-pages@v4`）
   - 使用 `concurrency` 避免多個部署同時覆蓋，並採最小權限（`contents: read`、`pages: write`、`id-token: write`）。

### 首次啟用 GitHub Pages 步驟

1. 將本次變更（含 `package-lock.json`、`.github/workflows/deploy.yml`、`.gitignore`、`vite.config.ts`、`package.json`、`README.md`）推送至 GitHub 的 `main` 分支。
2. 前往 GitHub Repository 頁面 → **Settings** → **Pages**。
3. 在 **Build and deployment** 的 **Source** 下拉選單選擇 **GitHub Actions**。
4. 切換至 **Actions** 分頁，確認 **Deploy to GitHub Pages** 工作流程執行成功（綠勾）。
5. 完成後即可透過以下網址瀏覽網站：
   `https://shaoyunkwong06-hash.github.io/Healthy-eating/`

> **注意**：本專案使用 `npm ci` 加速且確保建置一致性，因此請務必將 **`package-lock.json`** 一併提交到 GitHub。

---

## .gitignore 安全設定

[`.gitignore`](.gitignore) 已針對以下類別設定忽略規則，避免上傳不必要的資料夾、暫存檔或機密檔案：

- **套件資料夾**：`node_modules/`、`.pnp*`、`.yarn/*`
- **建置產物**：`dist/`、`dist-ssr/`、`build/`、`out/`、`.vite/`、`*.tsbuildinfo`
- **機密與環境變數**：`.env`、`.env.*`、`*.local`、`*.pem`、`*.key`、`*.cert`、`*.crt`、`*.p12`、`*.pfx`、`secrets/`、`credentials.json`、`service-account*.json`（保留 `.env.example` 作為範本）
- **記錄檔與快取**：`logs/`、`*.log`、`npm-debug.log*`、`.npm/`、`.eslintcache`、`.cache/`、`.parcel-cache/`、`.turbo/`
- **測試報告與暫存檔**：`coverage/`、`.nyc_output/`、`playwright-report/`、`test-results/`、`tmp/`、`temp/`、`*.tmp`、`*.bak`、`*.swp`
- **作業系統與編輯器檔**：`.DS_Store`、`._*`、`Thumbs.db`、`Desktop.ini`、`.vscode/*`（保留 `.vscode/extensions.json`）、`.idea/`

---

## 常用指令一覽

| 指令 | 說明 |
| --- | --- |
| `npm run dev` | 啟動本機開發伺服器（`http://localhost:3000`） |
| `npm run build` | 建置正式版靜態檔至 `dist/` |
| `npm run build:pages` | 以 `/Healthy-eating/` 基礎路徑建置 GitHub Pages 版本 |
| `npm run preview` | 預覽建置後的 `dist/`（`http://localhost:4173`） |
| `npm run typecheck` | 執行 TypeScript 型別檢查（不輸出檔案） |
| `npm run lint` | 同 `typecheck`（`tsc --noEmit`） |
| `npm run clean` | 清除 `dist/` 建置資料夾 |
