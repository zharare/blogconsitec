export function BirthdayList({ birthdays }: { birthdays: { id: number; name: string; next_birthday: string; days_until: number }[] }) {
  const todayBirthday = birthdays.find((b) => b.days_until === 0);
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold">🎂 Próximos Cumpleaños</h2>
      {todayBirthday && <div className="rounded-xl bg-emerald-600 p-3 text-white">🎉 Hoy es el cumpleaños de {todayBirthday.name}</div>}
      {birthdays[0] && <p className="text-sm">Faltan {birthdays[0].days_until} días para el cumpleaños de {birthdays[0].name}</p>}
      <ul className="space-y-2">
        {birthdays.map((b) => (
          <li key={b.id} className="card p-3">
            {new Date(b.next_birthday).toLocaleDateString('es-PE', { day: '2-digit', month: 'long' })} — {b.name}
          </li>
        ))}
      </ul>
    </section>
  );
}
