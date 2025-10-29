# Privé Lounge Bar - Next.js

A modern Next.js application for Privé Lounge Bar, converted from PHP to provide a better user experience and modern development workflow.

## 🚀 Features

- **Modern React/Next.js Architecture**: Built with Next.js 14 and TypeScript
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Dynamic Product Loading**: Automatically loads products from image directories
- **Image Gallery**: Beautiful gallery with lightbox functionality
- **Promotional Video**: Auto-playing promotional video section
- **Category-based Pricing**: Smart pricing system for different product categories
- **SEO Optimized**: Built-in SEO features and metadata

## 📁 Project Structure

```
prive_lounge/
├── public/
│   ├── img/                    # All product and gallery images
│   │   ├── carbonated_drinks/
│   │   ├── non_carbonated_drinks/
│   │   ├── coffees/
│   │   ├── energy_drinks/
│   │   ├── hot_chocolate/
│   │   ├── waters/
│   │   ├── flyers/
│   │   ├── gallery/
│   │   └── logo/
│   └── video/
│       └── PRIVE.mp4
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Home page
│   │   ├── gallery/
│   │   │   └── page.tsx        # Gallery page
│   │   ├── api/                # API routes
│   │   │   ├── products/
│   │   │   └── gallery/
│   │   └── globals.css         # Global styles
│   ├── components/             # React components
│   │   ├── Navbar.tsx
│   │   ├── ProductCard.tsx
│   │   ├── CategorySection.tsx
│   │   ├── PromoVideo.tsx
│   │   ├── FlyerSection.tsx
│   │   └── GalleryGrid.tsx
│   ├── lib/                    # Utility functions
│   │   ├── products.ts
│   │   └── utils.ts
│   └── types/                  # TypeScript types
│       └── index.ts
├── package.json
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
├── .gitignore
└── README.md
```

## 🛠️ Setup Instructions

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/itshubzz/loungebarmenu.git
   cd loungebarmenu
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Add your images**
   - Copy all your image folders to `public/img/`
   - Copy your video file to `public/video/`
   - Make sure the structure matches:
     ```
     public/
     ├── img/
     │   ├── carbonated_drinks/
     │   ├── non_carbonated_drinks/
     │   ├── coffees/
     │   ├── energy_drinks/
     │   ├── hot_chocolate/
     │   ├── waters/
     │   ├── flyers/
     │   ├── gallery/
     │   └── logo/
     └── video/
         └── PRIVE.mp4
     ```

4. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open your browser**
   - Navigate to `http://localhost:3000`

## 🚀 Deployment on Vercel

### Option 1: Deploy via Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```

### Option 2: Deploy via Vercel Dashboard

1. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with your GitHub account
   - Click "New Project"
   - Import your repository: `https://github.com/itshubzz/loungebarmenu`
   - Vercel will automatically detect it's a Next.js project

2. **Configure and Deploy**
   - Vercel will automatically build and deploy your project
   - Your site will be available at `https://loungebarmenu.vercel.app`

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_APP_NAME="Privé Lounge Bar"
NEXT_PUBLIC_APP_URL="https://your-domain.com"
```

### Customization

- **Colors**: Edit `tailwind.config.js` to change the color scheme
- **Pricing**: Modify `src/lib/utils.ts` to update product pricing
- **Categories**: Update `src/lib/products.ts` to add/remove categories
- **Styling**: Edit `src/app/globals.css` for custom styles

## 📱 Features

### Product Management
- Products are automatically loaded from image directories
- Smart pricing system based on category
- Responsive product cards with hover effects

### Gallery
- Lightbox functionality for image viewing
- Responsive grid layout
- Lazy loading for better performance

### Video
- Auto-playing promotional video
- Fallback for browsers that block autoplay
- Responsive video container

## 🎨 Design System

- **Primary Color**: #e0b973 (Gold)
- **Background**: #18181a (Dark)
- **Card Background**: #212529 (Dark Gray)
- **Text**: #f5f5f7 (Light)
- **Font**: Montserrat

## 🔄 Migration from PHP

The conversion from PHP to Next.js includes:

1. **Static to Dynamic**: Converted PHP file scanning to React state management
2. **Server-side to Client-side**: Moved from PHP server-side rendering to React client-side rendering
3. **Bootstrap to Tailwind**: Converted Bootstrap classes to Tailwind CSS
4. **PHP Functions to TypeScript**: Converted PHP utility functions to TypeScript
5. **File Structure**: Organized into modern React/Next.js structure

## 🐛 Troubleshooting

### Common Issues

1. **Images not loading**
   - Ensure images are in the correct `public/img/` directory
   - Check file permissions
   - Verify image file extensions are supported

2. **Video not playing**
   - Ensure video file is in `public/video/`
   - Check browser autoplay policies
   - Verify video format is supported

3. **Build errors**
   - Run `npm run build` to check for build issues
   - Check TypeScript errors with `npx tsc --noEmit`
   - Ensure all dependencies are installed

## 📞 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the Next.js documentation
3. Check the Vercel deployment guide

## 📄 License

© 2024 Privé Lounge Bar. All rights reserved.
