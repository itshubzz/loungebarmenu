# Git Setup Instructions

Follow these steps to push your Next.js project to GitHub:

## 1. Initialize Git Repository

```bash
cd prive_lounge
git init
```

## 2. Add Remote Repository

```bash
git remote add origin https://github.com/itshubzz/loungebarmenu.git
```

## 3. Add All Files

```bash
git add .
```

## 4. Make Initial Commit

```bash
git commit -m "Initial commit: Privé Lounge Bar Next.js application

- Converted from PHP to Next.js 14 with TypeScript
- Added dynamic product loading from image directories
- Implemented responsive design with Tailwind CSS
- Added image gallery with lightbox functionality
- Included promotional video section
- Added category-based pricing system
- Ready for Vercel deployment"
```

## 5. Push to GitHub

```bash
git branch -M main
git push -u origin main
```

## 6. Verify Upload

Visit: https://github.com/itshubzz/loungebarmenu

## 7. Deploy to Vercel (Optional)

1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "New Project"
4. Import `itshubzz/loungebarmenu`
5. Deploy automatically!

## Future Updates

To push changes later:

```bash
git add .
git commit -m "Your commit message"
git push origin main
```

## Notes

- The `.gitignore` file is already configured to exclude:
  - `node_modules/`
  - `.next/`
  - `.env.local`
  - Build files
  - IDE files
  - OS files

- Your images should be in `public/img/` folder
- Video should be in `public/video/` folder
