import { addComment } from '@/lib/actions';

export function CommentSection({ photoId, comments }: { photoId: number; comments: { id: number; author_name: string; comment_text: string; created_at: string }[] }) {
  return (
    <div className="space-y-2">
      <div className="space-y-1 text-sm">
        {comments.map((c) => (
          <div key={c.id} className="rounded-lg bg-slate-50 p-2 dark:bg-zinc-800">
            <p className="font-semibold">{c.author_name}</p>
            <p>{c.comment_text}</p>
          </div>
        ))}
      </div>
      <form action={addComment} className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <input type="hidden" name="photoId" value={photoId} />
        <input name="authorName" placeholder="Nombre" className="rounded-lg border p-2 text-sm dark:bg-zinc-800" />
        <input name="commentText" required placeholder="Comentario" className="rounded-lg border p-2 text-sm dark:bg-zinc-800" />
        <button className="sm:col-span-2 rounded-lg bg-slate-900 px-3 py-2 text-white dark:bg-white dark:text-black">Comentar</button>
      </form>
    </div>
  );
}
