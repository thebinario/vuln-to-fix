import './globals.css';
export const metadata = { title: 'Vuln to Fix | Security Workspace', description: 'Security assessment workspace' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}