import { addReaction } from '@/lib/actions';

export function ReactionBar({ photoId, reactions }: { photoId: number; reactions: { love: number; celebration: number; funny: number } }) {
  return (
    <div className="flex gap-2 text-sm">
      <form action={addReaction.bind(null, photoId, 'love')}><button className="rounded-full border px-3 py-1">❤️ {reactions.love}</button></form>
      <form action={addReaction.bind(null, photoId, 'celebration')}><button className="rounded-full border px-3 py-1">🎉 {reactions.celebration}</button></form>
      <form action={addReaction.bind(null, photoId, 'funny')}><button className="rounded-full border px-3 py-1">😂 {reactions.funny}</button></form>
    </div>
  );
}
