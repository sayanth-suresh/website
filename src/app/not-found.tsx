import Link from "next/link";
import { Home, ArrowRight } from "lucide-react";

export default function NotFoundPage() {
  return (
    <main className="min-h-screen bg-[#f1f6fa] flex items-center justify-center p-6 text-neutral-800">
      <div className="max-w-lg w-full bg-white border border-neutral-200 rounded-3xl p-8 sm:p-10 text-center space-y-5 shadow-xl">
        <div className="font-display font-black text-7xl text-[#00b4d8] leading-none">
          404
        </div>
        <h1 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tight text-[#06283d]">
          Station Route Not Found
        </h1>
        <p className="text-sm text-neutral-600 leading-relaxed">
          The page you requested does not exist or may have moved. Explore our Kerala EV charging network or franchise opportunities below.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#06283d] hover:bg-[#00b4d8] text-white font-display font-black text-xs uppercase tracking-wider transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/franchise"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#00b4d8] hover:bg-[#0096b7] text-white font-display font-black text-xs uppercase tracking-wider transition-colors"
          >
            <span>Explore Franchise</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
