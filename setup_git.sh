#!/bin/bash
echo "Initializing Git repository..."
git init

echo "Adding all files..."
git add .

echo "Committing files..."
git commit -m "Initial commit"

echo "Renaming branch to main..."
git branch -M main

echo "Adding remote origin..."
if git remote | grep -q "^origin$"; then
    echo "Remote origin already exists, updating URL..."
    git remote set-url origin https://github.com/aungpyaeheinofficial-pixel/myanyouth.git
else
    git remote add origin https://github.com/aungpyaeheinofficial-pixel/myanyouth.git
fi

echo "Pushing to remote..."
git push -u origin main
