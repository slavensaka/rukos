import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen pb-20 flex items-center justify-center">
      <div className="text-center px-6">
        <h1 className="text-4xl md:text-6xl font-normal mb-6">404</h1>
        <p className="text-lg md:text-xl text-gray-600 mb-8">Page not found</p>
        <Link
          href="/"
          className="inline-block px-8 py-3 bg-black text-white text-sm font-normal hover:bg-gray-800 transition-colors"
        >
          Return Home
        </Link>
      </div>
    </main>
  );
}
