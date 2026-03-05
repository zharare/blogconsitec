import { BirthdayList } from '@/components/BirthdayList';
import { getBirthdays } from '@/lib/queries';

export default async function CumplesPage() {
  const birthdays = await getBirthdays();
  return <BirthdayList birthdays={birthdays} />;
}
