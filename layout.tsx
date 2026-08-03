import './globals.css';
export const metadata = { title: 'Futebol de Respeito', description: 'Reserva e pagamento da vaga do futebol.' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="pt"><body>{children}</body></html>;
}
