// Ganti import-nya dari createSharedPathnamesNavigation ke createNavigation
import { createNavigation } from 'next-intl/navigation';
import { routing } from './i18n/routing';

// Gunakan createNavigation
export const { Link, redirect, usePathname, useRouter, usePathname: useSelectedLayoutSegment } =
  createNavigation(routing);