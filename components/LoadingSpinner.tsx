'use client';

export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-green-600"></div>
      <p className="mt-4 text-gray-600 font-medium">
        Searching for best prices...
      </p>
    </div>
  );
}
