import { PhotoCard } from '@/components/PhotoCard';
import { PhotoUploadModal } from '@/components/PhotoUploadModal';
import { Pagination } from '@/components/Pagination';
import { getMembers, getPhotos } from '@/lib/queries';

export default async function BlogPage({ searchParams }: { searchParams: { page?: string } }) {
  const page = Number(searchParams.page || '1');
  const [{ data, totalPages }, members] = await Promise.all([getPhotos(page), getMembers()]);

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Blog familiar</h2>
        <PhotoUploadModal members={members.map((m) => ({ id: m.id, name: m.name }))} />
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {data.map((photo) => <PhotoCard key={photo.id} photo={photo} />)}
      </div>
      <Pagination page={page} totalPages={totalPages} />
    </section>
  );
}
