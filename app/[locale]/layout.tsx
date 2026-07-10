import WhatsAppButton from "@/components/WhatsAppButton";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import "../globals.css";
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageTransition from '@/components/PageTransition';

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body className="flex flex-col min-h-screen">
        <NextIntlClientProvider messages={messages}>
          <Navbar /> 
          
          <main className="flex-grow">
            <PageTransition>
              {children}
            </PageTransition>
          </main>

          {/* Letakkan di luar main agar posisinya tetap di pojok kanan bawah */}
          <WhatsAppButton />
          
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}