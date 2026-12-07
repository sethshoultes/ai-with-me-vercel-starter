export const metadata = {
  title: 'My site',
  description: 'A site on Vercel, with a memory that follows you to every AI app.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, sans-serif', maxWidth: '40rem', margin: '4rem auto', padding: '0 1rem', lineHeight: 1.5 }}>
        {children}
      </body>
    </html>
  );
}
