import React from 'react';
import Navbar from './Navbar/Navbar';
import Footer from './Footer/Footer';
import { useScrollToHash } from '../hooks/useScrollToHash';

interface PageLayoutProps {
  children: React.ReactNode;
}

export default function PageLayout({ children }: PageLayoutProps) {
  useScrollToHash();

  return (
    <>
      <Navbar />
      <main>
        {children}
      </main>
      <Footer />
    </>
  );
}
