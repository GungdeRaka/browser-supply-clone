import { Inter } from 'next/font/google';
import './globals.css';
import SmoothScroll from '@/components/layout/SmoothScroll';


// Konfigurasi font Inter dari next/font/google
const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter', // Kita jadikan CSS Variable
});

export const metadata = {
  title: 'Premium Framer Website Templates for Business | Browser.supply',
  description: 'Professional Framer website templates starting at $99. Trusted by 2,000+ customers. Launch your business site in hours with step by step video tutorials. No coding required.',
};

export default function RootLayout({ children }) {
  return (
    // Masukkan variable font ke tag html
    <html lang="en" className={`${inter.variable}`}>
      {/* Set antialiased agar font terlihat lebih halus (khas macOS/iOS) */}
      <body className="font-sans antialiased">
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}