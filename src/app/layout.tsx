import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Privé Lounge Bar',
  description: 'Experience the finest drinks and atmosphere at Privé Lounge Bar',
  icons: {
    icon: '/img/logo/logoo.jpg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link 
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" 
          rel="stylesheet" 
        />
        <link 
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700&display=swap" 
          rel="stylesheet" 
        />
        <link 
          rel="stylesheet" 
          href="https://cdnjs.cloudflare.com/ajax/libs/lightbox2/2.11.4/css/lightbox.min.css" 
        />
      </head>
      <body style={{ background: '#18181a', color: '#f5f5f7' }}>
        {children}
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>
        <script src="https://cdnjs.cloudflare.com/ajax/libs/lightbox2/2.11.4/js/lightbox.min.js"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Initialize Lightbox with custom options
              if (typeof lightbox !== 'undefined') {
                lightbox.option({
                  'resizeDuration': 200,
                  'wrapAround': true,
                  'albumLabel': 'Image %1 of %2',
                  'fadeDuration': 300,
                  'imageFadeDuration': 300,
                  'positionFromTop': 50
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}
