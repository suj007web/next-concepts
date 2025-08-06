import Link from "next/link";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-100 text-black">
      <header className="bg-blue-600 text-white p-4">
        <h1 className="text-2xl font-bold">Marketing Layout</h1>
        <nav className="mt-2">
          <ul className="flex space-x-4">
            <li><Link href="/" className="text-white hover:underline">Home</Link></li>
            <li><Link href="/about" className="text-white hover:underline">About</Link></li>
            <li><Link href="/contact" className="text-white hover:underline">Contact</Link></li>
          </ul>
        </nav>
      </header>
      <main className="p-6">
        {children}
      </main>
      <footer className="bg-gray-800 text-white p-4 text-center">
        © 2023 Marketing Page
      </footer>
    </div>
  );
}