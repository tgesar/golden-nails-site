import '@/styles/globals.css';
import Layout from '@/components/Layout';
import { AnimatePresence, motion } from 'framer-motion';
import { useRouter } from 'next/router';
import localFont from 'next/font/local';

// Fonts are served from our own site and preloaded, with a fallback font sized to
// match, so the text does not jump when the real font arrives.
const inter = localFont({ src: '../fonts/inter-latin-wght-normal.woff2', weight: '100 900', variable: '--font-inter', display: 'swap', adjustFontFallback: 'Arial' });
const playfair = localFont({ src: '../fonts/playfair-display-latin-wght-normal.woff2', weight: '400 900', variable: '--font-playfair', display: 'swap', adjustFontFallback: 'Times New Roman' });

export default function App({ Component, pageProps }) {
  const router = useRouter();

  return (
    <Layout fontClass={`${inter.variable} ${playfair.variable}`}>
      <AnimatePresence initial={false}>
        {/* Short, subtle fade: people click through pages a lot, so it stays quick.
            No exit animation, so the next page starts showing right away. */}
        <motion.div
          key={router.route}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.12, ease: 'easeOut' }}
        >
          <Component {...pageProps} />
        </motion.div>
      </AnimatePresence>
    </Layout>
  );
}
