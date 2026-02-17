# Portfolio Deployment Guide

## Ready for Render 🚀

This project is configured for easy deployment on [Render](https://render.com).

### Prerequisites
1.  **Git Installed**: Ensure you have Git installed (`git --version`).
2.  **GitHub Account**: You need a GitHub account.
3.  **Render Account**: You need a Render account (can sign up with GitHub).

### Step 1: Push to GitHub
Open your terminal in this folder and run:

```bash
# Initialize git repository (if not already done)
git init
git add .
git commit -m "Initial portfolio commit"

# Create a new repository on GitHub (https://github.ne/new)
# Then link it here (replace URL with your repo URL):
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy on Render
1.  Log in to [dashboard.render.com](https://dashboard.render.com).
2.  Click **New +** and select **Static Site**.
3.  Connect your GitHub repository.
4.  Render will auto-detect the configuration.
    - **Build Command**: (Leave empty)
    - **Publish Directory**: `./` (or just leave default if it detects root)
5.  Click **Create Static Site**.

### Configuration
The file `render.yaml` is included if you prefer using the "Blueprints" feature, but the manual verification above is often simpler for a single static site.

That's it! Your futuristic portfolio will be live in seconds. ✨
