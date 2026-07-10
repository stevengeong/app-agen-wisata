export const locales = ['id', 'en'] as const;
import {defineRouting} from 'next-intl/routing';
import {createNavigation} from 'next-intl/navigation'; // Tambahkan ini
export const routing = defineRouting({
  locales: ['id', 'en'],
  defaultLocale: 'id'
});

// Tambahkan baris ini agar Link bisa digunakan di komponen Anda
export const {Link, redirect, usePathname, useRouter} = createNavigation(routing);





             