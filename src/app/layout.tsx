import type { Metadata } from 'next';
import './globals.css';
import Shell from '@/components/Shell';

export const metadata: Metadata = {
  title: 'Andrew Zhang — ~/andrew-zhang',
  description:
    'Founding Engineer at Hemut (YC X25). Work, the places I have been, and what I have on repeat.',
  authors: [{ name: 'Andrew Zhang' }],
  openGraph: {
    title: 'Andrew Zhang',
    description: 'Founding Engineer at Hemut (YC X25). UCLA, B.S. Mathematics of Computation.',
    type: 'website',
  },
};

// Applies the saved theme before first paint so there is no flash.
const themeScript = `try{var t=localStorage.getItem('theme');if(t!=='ink'&&t!=='paper'){t=matchMedia('(prefers-color-scheme: dark)').matches?'ink':'paper'}document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
