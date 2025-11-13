# 🚀 Deploy SenpaiScores to Vercel

## ✅ Pre-Deployment Checklist (COMPLETED)
- ✅ Git repository initialized
- ✅ All files committed
- ✅ Production build tested successfully
- ✅ `vercel.json` configuration added
- ✅ `.gitignore` configured

---

## 🎯 Deployment Steps

### Option 1: Deploy via Vercel CLI (Recommended)

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy from the project directory**:
   ```bash
   cd d:\Anime
   vercel
   ```

4. **Follow the prompts**:
   - Set up and deploy? **Y**
   - Which scope? Select your account
   - Link to existing project? **N**
   - What's your project's name? `senpaiscores` (or press Enter)
   - In which directory is your code located? `./` (press Enter)
   - Want to override the settings? **N**

5. **Deploy to production**:
   ```bash
   vercel --prod
   ```

---

### Option 2: Deploy via Vercel Website (Easiest)

1. **Push to GitHub** (recommended):
   ```bash
   # Create a new repository on GitHub: https://github.com/new
   # Name it: senpaiscores
   
   # Then run:
   git remote add origin https://github.com/YOUR_USERNAME/senpaiscores.git
   git branch -M main
   git push -u origin main
   ```

2. **Deploy on Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click **"Add New Project"**
   - Import your GitHub repository `senpaiscores`
   - Vercel will auto-detect Next.js settings
   - Click **"Deploy"**
   - Wait 2-3 minutes ⏳
   - Your site will be live! 🎉

---

### Option 3: Deploy via Vercel Desktop App

1. Download Vercel Desktop: https://vercel.com/download
2. Install and login
3. Drag and drop the `D:\Anime` folder
4. Click Deploy

---

## 🔧 Project Configuration

### Build Settings (Auto-detected by Vercel)
- **Framework**: Next.js
- **Build Command**: `npm run build`
- **Output Directory**: `.next`
- **Install Command**: `npm install`
- **Node Version**: 18.x (recommended)

### Environment Variables (Optional)
If you add any in the future:
- Go to Project Settings → Environment Variables
- Add your variables

---

## 📊 What Happens After Deployment

1. **Automatic Deployments**: Every push to `main` branch triggers a new deployment
2. **Preview Deployments**: Every PR gets its own preview URL
3. **Custom Domain**: You can add your own domain in Project Settings
4. **Analytics**: Built-in analytics and performance monitoring
5. **HTTPS**: Automatic SSL certificate

---

## 🌐 Your Live URLs (After Deployment)

- **Production**: `https://senpaiscores.vercel.app`
- **Custom Domain**: You can configure in Vercel dashboard
- **Preview URLs**: Unique URL for each branch/PR

---

## 🎨 Post-Deployment Checklist

- [ ] Test all pages work correctly
- [ ] Check mobile responsiveness
- [ ] Test all buttons and navigation
- [ ] Verify images load properly
- [ ] Test form submissions (login, signup)
- [ ] Check performance scores
- [ ] Add custom domain (optional)
- [ ] Set up analytics (optional)

---

## 🐛 Common Issues & Solutions

### Build Fails
- Check `npm run build` works locally first ✅ (Already tested!)
- Ensure all dependencies are in `package.json`

### Images Not Loading
- Our images use Unsplash CDN - they should work fine
- For custom images, use Next.js Image component

### 404 Errors
- Ensure `vercel.json` is in root directory ✅ (Already added!)
- Check all pages are in `pages/` directory

### Slow Performance
- Enable Image Optimization in Vercel settings
- Use Next.js `<Image>` component for images

---

## 📞 Support

- Vercel Docs: https://vercel.com/docs
- Next.js Docs: https://nextjs.org/docs
- Vercel Discord: https://vercel.com/discord

---

## 🎯 Quick Deploy Commands

```bash
# One-time setup
npm install -g vercel
vercel login

# Deploy to preview
vercel

# Deploy to production
vercel --prod

# Check deployment status
vercel ls

# View logs
vercel logs
```

---

**Ready to deploy? Run:** `vercel` in the terminal! 🚀
