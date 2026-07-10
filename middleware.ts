import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing'; // Mengimpor dari file routing yang sudah Anda buat

export default createMiddleware(routing);

export const config = {
  // Matcher ini sudah benar
  matcher: ['/', '/(id|en)/:path*']
};