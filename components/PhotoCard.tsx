import Image from 'next/image';
import { ReactionBar } from './ReactionBar';
import { CommentSection } from './CommentSection';
import { PhotoFeedItem } from '@/lib/types';

export function PhotoCard({ photo }: { photo: PhotoFeedItem }) {
  const date = new Date(photo.created_at);
  return (
    <article className="card overflow-hidden hover:-translate-y-1">
      <div className="relative h-64 w-full">
        <Image src={photo.image_url} alt={photo.description || 'Foto familiar'} fill className="object-cover" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" loading="lazy" />
      </div>
      <div className="space-y-3 p-4">
        <p className="text-sm">{photo.description}</p>
        <p className="text-xs text-slate-500 dark:text-zinc-400">Subido por {photo.uploader_name ?? 'Sin nombre'} · {date.toLocaleDateString('es-PE')} {date.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' })}</p>
        <ReactionBar photoId={photo.id} reactions={photo.reactions} />
        <CommentSection photoId={photo.id} comments={photo.comments} />
      </div>
    </article>
  );
}
