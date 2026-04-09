# Git Setup Guide

This guide will help you initialize git, commit all your work, and push it to a remote repository.

## 🚀 First Time Setup

### Step 1: Initialize Git Repository

```bash
# Navigate to your project directory
cd rush-ui-kit

# Initialize git repository
git init

# Configure your git identity (if not already done)
git config user.name "Your Name"
git config user.email "your.email@example.com"
```

### Step 2: Review Files to Commit

```bash
# Check what files will be included
git status
```

Expected files:
```
├── .gitignore
├── README.md
├── SETUP_GUIDE.md
├── CHANGELOG.md
├── GIT_SETUP.md
├── package.json
├── src/
│   ├── app/
│   │   ├── App.tsx
│   │   └── components/
│   │       ├── ui/
│   │       │   ├── button.tsx
│   │       │   ├── input.tsx
│   │       │   ├── checkbox.tsx
│   │       │   ├── select.tsx
│   │       │   ├── table.tsx
│   │       │   ├── badge.tsx
│   │       │   ├── card.tsx
│   │       │   ├── progress.tsx
│   │       │   ├── tabs.tsx
│   │       │   ├── tooltip.tsx
│   │       │   ├── switch.tsx
│   │       │   ├── label.tsx
│   │       │   └── alert.tsx
│   │       └── showcase/
│   │           ├── ButtonShowcase.tsx
│   │           ├── InputShowcase.tsx
│   │           ├── CheckboxRadioShowcase.tsx
│   │           ├── SelectDropdownShowcase.tsx
│   │           ├── SwitchShowcase.tsx
│   │           ├── NotificationShowcase.tsx
│   │           ├── TableShowcase.tsx
│   │           ├── CardShowcase.tsx
│   │           ├── BadgeShowcase.tsx
│   │           ├── ProgressShowcase.tsx
│   │           ├── TabsShowcase.tsx
│   │           ├── TooltipShowcase.tsx
│   │           ├── ColorPalette.tsx
│   │           ├── ColorCombinations.tsx
│   │           ├── EnhancedFeaturesShowcase.tsx
│   │           └── ThemeDocumentation.tsx
│   └── styles/
│       ├── theme.css
│       ├── fonts.css
│       └── globals.css
```

### Step 3: Stage All Files

```bash
# Add all files to staging area
git add .

# Or add specific files/directories
git add README.md SETUP_GUIDE.md CHANGELOG.md
git add src/
git add package.json
git add .gitignore
```

### Step 4: Create Initial Commit

```bash
# Commit with a descriptive message
git commit -m "Initial commit: Rush UI Kit v1.0.0

- Complete component library with 13+ UI components
- Full dark/light theme support with auto detection
- 6 professional 2-color combinations
- Enhanced design system with elevation and glassmorphism
- WCAG AA accessible contrast ratios
- Comprehensive documentation and setup guides
- TypeScript + React + Tailwind CSS v4
- Radix UI primitives for accessibility"
```

---

## 🌐 Pushing to GitHub

### Option 1: Create New Repository on GitHub

1. Go to [GitHub](https://github.com) and create a new repository
2. **Do not** initialize with README, .gitignore, or license (we already have these)
3. Copy the repository URL (e.g., `https://github.com/yourusername/rush-ui-kit.git`)

### Option 2: Connect and Push

```bash
# Add remote repository
git remote add origin https://github.com/yourusername/rush-ui-kit.git

# Verify remote was added
git remote -v

# Push to GitHub (first time)
git push -u origin main

# Or if using 'master' branch
git push -u origin master
```

If you get an error about branch names, rename your branch:

```bash
# Rename branch to 'main'
git branch -M main

# Then push
git push -u origin main
```

---

## 🏷️ Creating a Release Tag

```bash
# Create a tag for version 1.0.0
git tag -a v1.0.0 -m "Release version 1.0.0

Complete UI Kit with:
- 13+ production-ready components
- Dark/light theme support
- 6 color combinations
- Full documentation"

# Push the tag to remote
git push origin v1.0.0

# Or push all tags
git push --tags
```

---

## 🔄 Future Updates Workflow

### Making Changes

```bash
# Create a new branch for features
git checkout -b feature/new-component

# Make your changes...

# Stage changes
git add .

# Commit changes
git commit -m "Add new component: [component-name]"

# Push to remote
git push origin feature/new-component
```

### Merging Changes

```bash
# Switch back to main branch
git checkout main

# Merge feature branch
git merge feature/new-component

# Push to remote
git push origin main

# Delete feature branch (optional)
git branch -d feature/new-component
```

---

## 📝 Commit Message Conventions

Follow these conventions for clear commit history:

### Commit Types

- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, no logic change)
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

### Examples

```bash
git commit -m "feat: add Modal component with backdrop"
git commit -m "fix: table header alignment in light mode"
git commit -m "docs: update setup guide with new dependencies"
git commit -m "style: format theme.css with consistent spacing"
git commit -m "refactor: simplify button variant logic"
git commit -m "chore: update dependencies to latest versions"
```

---

## 🔍 Useful Git Commands

### Check Status

```bash
# See modified files
git status

# See commit history
git log --oneline

# See recent commits with details
git log --oneline --graph --decorate --all
```

### Undo Changes

```bash
# Discard changes in working directory
git checkout -- filename.tsx

# Unstage file (keep changes)
git reset HEAD filename.tsx

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes) - CAREFUL!
git reset --hard HEAD~1
```

### View Differences

```bash
# See unstaged changes
git diff

# See staged changes
git diff --staged

# Compare branches
git diff main feature/new-component
```

---

## 🌿 Branch Management

### Creating Branches

```bash
# Create and switch to new branch
git checkout -b feature/color-picker

# Or in two steps
git branch feature/color-picker
git checkout feature/color-picker
```

### Listing Branches

```bash
# List local branches
git branch

# List all branches (including remote)
git branch -a
```

### Deleting Branches

```bash
# Delete local branch
git branch -d feature/old-feature

# Force delete (if not merged)
git branch -D feature/abandoned-feature

# Delete remote branch
git push origin --delete feature/old-feature
```

---

## 📦 .gitignore Best Practices

Your `.gitignore` file already includes:

```gitignore
# Dependencies
node_modules/

# Build outputs
dist/
build/

# Environment files
.env
.env.local

# OS files
.DS_Store

# Editor files
.vscode/
.idea/
```

**Important**: Never commit:
- `node_modules/` - Dependencies (use package.json instead)
- `.env` files - May contain secrets
- Build outputs - Generated files
- IDE-specific files - Personal preferences

---

## 🔐 SSH Setup (Optional but Recommended)

### Generate SSH Key

```bash
# Generate new SSH key
ssh-keygen -t ed25519 -C "your.email@example.com"

# Start SSH agent
eval "$(ssh-agent -s)"

# Add key to SSH agent
ssh-add ~/.ssh/id_ed25519

# Copy public key to clipboard (macOS)
pbcopy < ~/.ssh/id_ed25519.pub

# Or display it
cat ~/.ssh/id_ed25519.pub
```

### Add to GitHub

1. Go to GitHub Settings → SSH and GPG keys
2. Click "New SSH key"
3. Paste your public key
4. Save

### Use SSH URL

```bash
# Change remote to SSH
git remote set-url origin git@github.com:yourusername/rush-ui-kit.git
```

---

## ✅ Pre-Commit Checklist

Before committing, ensure:

- [ ] Code is properly formatted
- [ ] No console.log() statements left in production code
- [ ] All imports are used
- [ ] TypeScript has no errors (`npm run type-check` if available)
- [ ] Components work in both dark and light themes
- [ ] Commit message is descriptive
- [ ] Large files are excluded (check .gitignore)

---

## 🚀 Quick Start Commands Summary

```bash
# Initial setup
git init
git add .
git commit -m "Initial commit: Rush UI Kit v1.0.0"

# Connect to GitHub
git remote add origin https://github.com/yourusername/rush-ui-kit.git
git branch -M main
git push -u origin main

# Create release tag
git tag -a v1.0.0 -m "Release version 1.0.0"
git push origin v1.0.0
```

---

## 📚 Additional Resources

- [Git Documentation](https://git-scm.com/doc)
- [GitHub Guides](https://guides.github.com/)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [Semantic Versioning](https://semver.org/)

---

**Happy Coding! 🎉**
