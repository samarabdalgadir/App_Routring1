import { lusitana } from './ui/fonts';
import Image from 'next/image';
import Link from 'next/link';

export default function Page() {
  return (
    <main className="flex min-h-screen flex-col p-6 items-center">
      <Image
        src="/hero-mobile.png"
        width={560}
        height={620}
        alt="Screenshots of the dashboard project"
        className="block md:hidden mb-8"
      />
      <Image
        src="/hero-desktop.png"
        width={1000}
        height={760}
        alt="Screenshots of the dashboard project"
        className="hidden md:block mb-8"
      />

      {/* محتوى الصفحة */}
      <div className="flex flex-col items-center gap-6">
        <h1 className="text-3xl font-bold">Welcome to the Dashboard</h1>
        <p className="text-gray-600 text-center max-w-md">
          This is a sample homepage built with Next.js and Tailwind CSS.
        </p>
        <div className="flex gap-4">
          <Link href="https://nextjs.org/docs" target="_blank">
            <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
              Read Docs
            </button>
          </Link>
          <Link href="https://vercel.com" target="_blank">
            <button className="border border-gray-400 px-4 py-2 rounded hover:bg-gray-100">
              Visit Vercel
            </button>
          </Link>
        </div>
      </div>
    </main>
  );
}
