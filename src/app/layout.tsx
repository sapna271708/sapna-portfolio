import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '@/app/globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'Sapna Prajapat | Analytics Portfolio Engine',
  description: 'Enterprise Data Analyst & Aspiring Data Scientist Portfolio.',
  keywords: ['Data Analyst Portfolio', 'Data Scientist Portfolio', 'Power BI Developer'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth bg-black">
      <body className={`${inter.variable} font-sans bg-black antialiased text-zinc-200 min-h-screen relative`}>
        {children}
      </body>
    </html>
  );
}