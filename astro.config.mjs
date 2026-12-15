import { defineConfig } from 'astro/config';

// 在 GitHub Actions 建置時會自動讀取 GITHUB_REPOSITORY（格式為 "帳號/儲存庫名稱"）
// 本機開發 (npm run dev) 則自動使用根路徑 '/'
const repo = process.env.GITHUB_REPOSITORY;
const [owner, repoName] = repo ? repo.split('/') : ['', ''];
const isGitHubActions = Boolean(process.env.GITHUB_ACTIONS && owner && repoName);

export default defineConfig({
  site: isGitHubActions ? `https://${owner}.github.io` : 'http://localhost:4321',
  base: isGitHubActions ? `/${repoName}/` : '/',
  output: 'static',
});
