# Deploying to GitHub Pages

This portfolio is ready to be hosted for free on GitHub Pages! Follow these steps:

## Quick Deployment Steps

### 1. Push to GitHub
```bash
git add .
git commit -m "Initial portfolio commit"
git push origin main
```

### 2. Enable GitHub Pages
1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Under "Source", select **GitHub Actions**
4. GitHub will automatically detect the Vite configuration and deploy

### 3. Create GitHub Actions Workflow (Optional - Manual Setup)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: ['main']
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: 'pages'
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      
      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build
      
      - name: Setup Pages
        uses: actions/configure-pages@v4
      
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: './dist'
  
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

### 4. Configure Base Path (if needed)

If your repo is `username.github.io`, no changes needed.

If your repo is `username/portfolio-name`, update `vite.config.ts`:

```typescript
export default defineConfig(({ mode }) => ({
  base: '/portfolio-name/', // Replace with your repo name
  // ... rest of config
}));
```

## Your Portfolio URL

After deployment, your portfolio will be available at:
- **User site**: `https://username.github.io/`
- **Project site**: `https://username.github.io/repository-name/`

## Alternative: Deploy with Lovable

You can also use Lovable's built-in **Publish** feature (top right) for instant deployment!

---

**Pro Tip**: After deployment, update the LinkedIn URL in the code with your actual profile URL!
