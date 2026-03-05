import { createMember, deleteMember, updateMember } from '@/lib/actions';
import { Member } from '@/lib/types';

export function MemberList({ members }: { members: Member[] }) {
  return (
    <div className="space-y-4">
      <form action={createMember} className="card grid gap-2 p-4 md:grid-cols-4">
        <input required name="name" placeholder="Nombre" className="rounded-lg border p-2 dark:bg-zinc-800" />
        <input name="nickname" placeholder="Apodo" className="rounded-lg border p-2 dark:bg-zinc-800" />
        <input required type="date" name="birthday" className="rounded-lg border p-2 dark:bg-zinc-800" />
        <button className="rounded-lg bg-blue-600 px-3 py-2 text-white">Agregar integrante</button>
      </form>
      {members.map((member) => (
        <form key={member.id} action={updateMember} className="card grid gap-2 p-4 md:grid-cols-5">
          <input type="hidden" name="id" value={member.id} />
          <input required name="name" defaultValue={member.name} className="rounded-lg border p-2 dark:bg-zinc-800" />
          <input name="nickname" defaultValue={member.nickname ?? ''} className="rounded-lg border p-2 dark:bg-zinc-800" />
          <input required type="date" name="birthday" defaultValue={member.birthday.slice(0, 10)} className="rounded-lg border p-2 dark:bg-zinc-800" />
          <button className="rounded-lg bg-slate-900 px-3 py-2 text-white dark:bg-white dark:text-black">Guardar</button>
          <button formAction={deleteMember.bind(null, member.id)} className="rounded-lg bg-red-600 px-3 py-2 text-white">Eliminar</button>
        </form>
      ))}
    </div>
  );
}
