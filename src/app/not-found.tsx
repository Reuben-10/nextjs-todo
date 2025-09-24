import Link from 'next/link'
 
export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#FEFEFB] dark:bg-[#1E1E1E]">
      <div className="text-center">
        <h2 className="text-6xl font-bold text-[#5B6097] mb-4">404</h2>
        <h1 className="text-2xl font-semibold text-[#5B6097] mb-4">Page Not Found</h1>
        <p className="text-[#A3A3B9] mb-8">Could not find the requested resource</p>
        <Link 
          href="/"
          className="bg-[#FDBF46] hover:bg-yellow-500 text-[#5B6097] px-6 py-3 rounded-[44px] font-semibold transition-colors"
        >
          Return Home
        </Link>
      </div>
    </div>
  )
}
