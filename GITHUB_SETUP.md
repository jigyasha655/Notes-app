# How to Upload to GitHub

## Step-by-Step Guide

### Step 1: Initialize Git (Already Done ✅)
Git repository has been initialized.

### Step 2: Add All Files
```bash
git add .
```

### Step 3: Make Your First Commit
```bash
git commit -m "Initial commit: Notes App MVP"
```

### Step 4: Create a GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the **"+"** icon in the top right corner
3. Select **"New repository"**
4. Fill in the details:
   - **Repository name**: `notes-app` (or any name you prefer)
   - **Description**: "Evernote-style Notes Management Web Application"
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click **"Create repository"**

### Step 5: Connect Local Repository to GitHub

After creating the repository, GitHub will show you commands. Use these:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual GitHub username and repository name.

### Step 6: Push Your Code

```bash
git push -u origin main
```

## Quick Commands Summary

```bash
# Add all files
git add .

# Commit changes
git commit -m "Your commit message"

# Add remote (only needed once)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Push to GitHub
git push -u origin main
```

## For Future Updates

After making changes to your code:

```bash
git add .
git commit -m "Description of changes"
git push
```

## Troubleshooting

If you get authentication errors:
- Use GitHub Personal Access Token instead of password
- Or use GitHub Desktop (GUI tool)
- Or use SSH keys

