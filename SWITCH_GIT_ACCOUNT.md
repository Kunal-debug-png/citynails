# Switch Git Account for Personal Project

## Option 1: Use HTTPS (Easiest - No SSH Key Needed)

This is the simplest way - you'll just enter your personal GitHub username/password when pushing.

### Step 1: Configure Git for This Project Only
```bash
cd /Users/kunalchhablani/Desktop/personal\ space/Citynails

# Set your personal email and name for this project only
git config user.email "your-personal-email@gmail.com"
git config user.name "Your Personal Name"

# Verify it's set
git config user.email
git config user.name
```

### Step 2: Initialize and Push with HTTPS
```bash
# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit"

# Create a new repo on your PERSONAL GitHub account, then:
git remote add origin https://github.com/YOUR_PERSONAL_USERNAME/citynails.git

# Push (will ask for GitHub username/password)
git branch -M main
git push -u origin main
```

When prompted:
- **Username:** Your personal GitHub username
- **Password:** Use a Personal Access Token (not your actual password)

### Step 3: Create Personal Access Token
1. Go to GitHub.com (logged in with personal account)
2. Settings → Developer settings → Personal access tokens → Tokens (classic)
3. Generate new token
4. Select scopes: `repo` (full control)
5. Copy the token (starts with `ghp_`)
6. Use this token as password when pushing

---

## Option 2: Create New SSH Key for Personal Account

If you prefer SSH, create a separate key for personal projects.

### Step 1: Generate New SSH Key
```bash
# Generate new key with different name
ssh-keygen -t ed25519 -C "your-personal-email@gmail.com" -f ~/.ssh/id_ed25519_personal

# When prompted for passphrase, press Enter (or set one)
```

### Step 2: Add Key to SSH Agent
```bash
# Start ssh-agent
eval "$(ssh-agent -s)"

# Add your personal key
ssh-add ~/.ssh/id_ed25519_personal
```

### Step 3: Add Public Key to Personal GitHub
```bash
# Copy public key to clipboard
cat ~/.ssh/id_ed25519_personal.pub | pbcopy
```

Then:
1. Go to GitHub.com (personal account)
2. Settings → SSH and GPG keys → New SSH key
3. Paste the key
4. Save

### Step 4: Configure SSH for This Project
Create/edit `~/.ssh/config`:
```bash
nano ~/.ssh/config
```

Add this:
```
# Professional account (existing)
Host github.com-work
    HostName github.com
    User git
    IdentityFile ~/.ssh/id_ed25519

# Personal account (new)
Host github.com-personal
    HostName github.com
    User git
    IdentityFile ~/.ssh/id_ed25519_personal
```

### Step 5: Configure Git for This Project
```bash
cd /Users/kunalchhablani/Desktop/personal\ space/Citynails

# Set personal email/name
git config user.email "your-personal-email@gmail.com"
git config user.name "Your Personal Name"

# Initialize and add remote with personal host
git init
git add .
git commit -m "Initial commit"

# Use the personal host alias
git remote add origin git@github.com-personal:YOUR_PERSONAL_USERNAME/citynails.git

git branch -M main
git push -u origin main
```

---

## Option 3: Temporarily Switch SSH Keys

If you just want to push this once with your personal account:

```bash
# Temporarily remove work key
ssh-add -D

# Add personal key (if you have one)
ssh-add ~/.ssh/id_ed25519_personal

# Push
git push

# Add work key back
ssh-add ~/.ssh/id_ed25519
```

---

## Recommended: Option 1 (HTTPS)

For personal projects, HTTPS is simpler:
- ✅ No SSH key management
- ✅ Works everywhere
- ✅ Easy to switch accounts
- ✅ Just need Personal Access Token

---

## Quick Commands Summary

### For HTTPS (Recommended):
```bash
cd /Users/kunalchhablani/Desktop/personal\ space/Citynails
git config user.email "personal@email.com"
git config user.name "Personal Name"
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/PERSONAL_USERNAME/citynails.git
git push -u origin main
# Enter username and Personal Access Token when prompted
```

### Check Current Git Config:
```bash
# Check this project's config
git config user.email
git config user.name

# Check global config (won't affect this project if you set local config)
git config --global user.email
git config --global user.name
```

---

## Troubleshooting

**Problem:** "Permission denied (publickey)"
- **Solution:** Use HTTPS instead of SSH, or follow Option 2 to set up personal SSH key

**Problem:** "Authentication failed"
- **Solution:** Make sure you're using Personal Access Token, not password

**Problem:** "Remote already exists"
- **Solution:** Remove and re-add: `git remote remove origin` then add again

**Problem:** Still using work account
- **Solution:** Check `git config user.email` - make sure it's your personal email

---

## After Deployment

Once your code is on GitHub (personal account), you can deploy to:
- **Vercel:** Sign in with your personal GitHub
- **Render:** Sign in with your personal GitHub

Both will automatically connect to your personal repositories.
