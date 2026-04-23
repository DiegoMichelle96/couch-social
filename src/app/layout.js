import './globals.css';
import Navbar from './components/navbar/Navbar';

export const metadata = {
  title: 'Couch Social',
  description: 'Simple social web app',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}