#!/bin/bash
# Enable error reporting
set -e

echo "🚀 Starting Git Push Process..."

# Initialize git if not already initialized
if [ ! -d ".git" ]; then
    echo "📦 Initializing new Git repository..."
    git init
else
    echo "found existing .git folder."
fi

# Add all files
echo "➕ Adding files..."
git add .

# Commit (allow empty if nothing changed)
echo "💾 Committing changes..."
git commit -m "Auto-save and push" || echo "No changes to commit"

# Rename branch to main
echo "🌿 Setting branch to main..."
git branch -M main

# Configure remote
REPO_URL="https://github.com/aungpyaeheinofficial-pixel/myanyouth.git"
echo "🔗 Configuring remote origin to $REPO_URL..."

if git remote | grep -q "^origin$"; then
    git remote set-url origin "$REPO_URL"
else
    git remote add origin "$REPO_URL"
fi

# Push
echo "⬆️ Pushing to GitHub..."
git push -u origin main

echo "✅ Done! Your code is live at $REPO_URL"
