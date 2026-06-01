import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-full min-h-[60vh] text-center p-8">
      <p className="text-estateGold text-6xl font-bold mb-4">404</p>
      <h1 className="text-2xl font-bold text-inkBlack dark:text-white mb-2">
        Page not found
      </h1>
      <p className="text-gray-400 text-sm mb-8 max-w-sm">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        href="/dashboard"
        className="bg-heritageCrimson text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition"
      >
        Back to Dashboard
      </Link>
    </div>
  );
}