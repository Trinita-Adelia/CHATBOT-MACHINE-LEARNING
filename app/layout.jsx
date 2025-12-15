import './globals.css';

export const metadata = {
  title: 'Angelina - Teman Curhat',
  description: 'Chatbot teman curhat yang ekspresif dan hangat',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        {children}
      </body>
    </html>
  );
}