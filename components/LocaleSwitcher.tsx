'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useTransition } from 'react';

export default function LocaleSwitcher() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const pathname = usePathname();

  function onSelectChange(event: React.ChangeEvent<HTMLSelectElement>) {
    const nextLocale = event.target.value;
    
    // Logika untuk mengganti bahasa di URL
    startTransition(() => {
      const newPath = pathname.replace(/^\/(id|en)/, `/${nextLocale}`);
      router.replace(newPath);
    });
  }

  return (
    <select
      defaultValue={pathname.split('/')[1]}
      disabled={isPending}
      onChange={onSelectChange}
      className="bg-slate-800 text-white border border-slate-700 rounded-md px-2 py-1 text-sm outline-none cursor-pointer hover:bg-slate-700 transition"
    >
      <option value="id">🇮🇩 ID</option>
      <option value="en">🇺🇸 EN</option>
    </select>
  );
}