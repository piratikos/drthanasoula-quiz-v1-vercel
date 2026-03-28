export const metadata = {
  title: 'Ποια Εξέταση Ταιριάζει σε Εσάς; | Dr. Μαρία Θανάσουλα',
  description: 'Δωρεάν τεστ 2 λεπτών - Μάθετε ποια εξέταση αντιγήρανσης χρειάζεστε.',
}
export const viewport = { width: 'device-width', initialScale: 1, maximumScale: 1 }
export default function RootLayout({ children }) {
  return (<html lang="el"><body style={{ margin: 0, padding: 0 }}>{children}</body></html>)
}
