import { MemberList } from '@/components/MemberList';
import { getMembers } from '@/lib/queries';

export default async function IntegrantesPage() {
  const members = await getMembers();
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold">Integrantes</h2>
      <MemberList members={members} />
    </section>
  );
}
