export default function Loading() {
  return (
    <main className="px-8 py-12 md:px-12 lg:px-20">
      <div className="animate-pulse">
        <div className="mb-8 h-10 w-64 rounded bg-gray-200" />

        <div className="flex flex-col gap-12 lg:flex-row">
          <div className="h-[600px] flex-1 rounded bg-gray-200" />

          <div className="flex-1 space-y-6">
            <div className="h-6 w-16 rounded bg-gray-200" />
            <div className="h-16 w-full rounded bg-gray-200" />
            <div className="h-8 w-24 rounded bg-gray-200" />
            <div className="h-6 w-48 rounded bg-gray-200" />
            <div className="h-4 w-32 rounded bg-gray-200" />
          </div>
        </div>
      </div>
    </main>
  );
}
