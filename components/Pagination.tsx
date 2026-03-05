import Link from 'next/link';

export function Pagination({ page, totalPages }: { page: number; totalPages: number }) {
  return (
    <div className="mt-6 flex flex-wrap gap-2">
      {Array.from({ length: totalPages }).map((_, i) => {
        const p = i + 1;
        return (
          <Link key={p} href={`/blog?page=${p}`} className={`rounded-full px-3 py-1 ${p === page ? 'bg-blue-600 text-white' : 'border'}`}>
            {p}
          </Link>
        );
      })}
    </div>
  );
}
