import './globals.css';
import Link from 'next/link';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#0a0f1c] text-white m-0 p-0">
        {/* THE FIXED NAVBAR */}
        <nav className="fixed top-0 left-0 w-full z-[9999] bg-[#0a0f1c] border-b border-white/10 px-8 py-5">
  <div className="max-w-7xl mx-auto flex justify-between items-center">
    {/* Logo */}
    <div className="flex items-center gap-4">
      <div className="border border-white px-2 py-1 font-bold text-white">FL</div>
      <span className="font-bold text-xl text-white">ForensiLens AI</span>
    </div>

    {/* Links - Using gap-16 (64px) for clear spacing */}
    <div className="flex flex-row items-center gap-16"> 
      <Link href="/" className="text-white hover:opacity-70 no-underline whitespace-nowrap">Home</Link>
      <Link href="/board" className="text-white hover:opacity-70 no-underline whitespace-nowrap">Board</Link>
      <Link href="/investment" className="text-white hover:opacity-70 no-underline whitespace-nowrap">Investment</Link>
      <Link href="/tos" className="text-white hover:opacity-70 no-underline whitespace-nowrap">TOS</Link>
    </div>
  </div>
</nav>
        
        {/* THE MAIN CONTENT WRAPPER */}
        {/* pt-[150px] creates a safe 'buffer' so your "Board of Directors" text starts well below the nav */}
        <main className="relative pt-[150px] px-8">
          {children}
        </main>
      </body>
    </html>
  );
}