#!/bin/bash

# Rush UI Kit - Git Setup Commands
# Run these commands in your terminal to commit and push to GitHub

echo "🚀 Rush UI Kit - Git Setup Script"
echo "=================================="
echo ""

# Step 1: Initialize Git (if not already initialized)
echo "📝 Step 1: Initialize Git Repository"
git init
echo "✅ Git initialized"
echo ""

# Step 2: Configure Git (update with your info)
echo "👤 Step 2: Configure Git User"
echo "Update the following commands with your information:"
echo "git config user.name \"Your Name\""
echo "git config user.email \"your.email@example.com\""
echo ""

# Step 3: Check status
echo "📋 Step 3: Check Repository Status"
git status
echo ""

# Step 4: Add all files
echo "➕ Step 4: Add All Files to Staging"
git add .
echo "✅ All files added to staging"
echo ""

# Step 5: Create initial commit
echo "💾 Step 5: Create Initial Commit"
git commit -m "Initial commit: Rush UI Kit v1.0.0

Complete UI component library with:
- 14+ production-ready components (Button, Input, Checkbox, Select, Table, Card, etc.)
- Full dark/light theme support with auto detection
- 6 professional 2-color combinations (Tech, Professional, Natural, Energetic, Balanced, Minimal)
- Complete color system with teal brand, red emergency, amber warning colors
- Enhanced design system (glassmorphism, elevation, shadows, WCAG AA accessibility)
- TypeScript + React 18 + Tailwind CSS v4 + Radix UI
- Comprehensive documentation (README, Setup Guide, Quick Reference, Changelog)
- Easy adaptation for any project

Features:
✅ Buttons (5 variants, 4 sizes)
✅ Inputs (text, email, password, search, textarea)
✅ Checkboxes & Radio buttons
✅ Switches (toggles)
✅ Select dropdowns
✅ Tables (4 styles: standard, teal header, striped, compact)
✅ Cards (with header, content, footer)
✅ Badges & status indicators
✅ Alerts & notifications
✅ Progress bars
✅ Tabs navigation
✅ Tooltips
✅ Theme switcher (Dark/Light/Auto)
✅ Color palette showcase
✅ Complete documentation

Design inspired by Linear, Stripe, Vercel, and Notion"

echo "✅ Initial commit created"
echo ""

# Step 6: Create and push to GitHub
echo "🌐 Step 6: Push to GitHub"
echo "Run the following commands (update with your repository URL):"
echo ""
echo "# Create a new repository on GitHub, then:"
echo "git remote add origin https://github.com/yourusername/rush-ui-kit.git"
echo "git branch -M main"
echo "git push -u origin main"
echo ""

# Step 7: Create version tag
echo "🏷️  Step 7: Create Version Tag"
echo "git tag -a v1.0.0 -m \"Release version 1.0.0\""
echo "git push origin v1.0.0"
echo ""

echo "✨ Git setup complete!"
echo ""
echo "📚 Next Steps:"
echo "1. Create a new repository on GitHub"
echo "2. Copy your repository URL"
echo "3. Run the commands from Step 6 with your URL"
echo "4. Run the commands from Step 7 to create a release tag"
echo ""
echo "📖 For more details, see:"
echo "   - GIT_SETUP.md (detailed guide)"
echo "   - README.md (project documentation)"
echo "   - SETUP_GUIDE.md (integration guide)"
echo ""
