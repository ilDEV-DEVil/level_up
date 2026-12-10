import React from 'react';
import Navbar from './Navbar/Navbar';
import Footer from './Footer/Footer';
import { useScrollOnNavigate } from '../hooks/useScrollOnNavigate';

interface PageLayoutProps {
  children: React.ReactNode;
}

export default function PageLayout({ children }: PageLayoutProps) {
  useScrollOnNavigate();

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
