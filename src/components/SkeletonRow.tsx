export default function SkeletonRow() {
  return (
    <div className="mb-10">
      <div className="h-6 w-40 bg-gray-700 animate-pulse mb-4"></div>

      <div className="flex gap-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="w-40 h-24 bg-gray-700 animate-pulse rounded"
          />
        ))}
      </div>
    </div>
  );
}