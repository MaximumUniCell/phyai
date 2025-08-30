import React from 'react';
import Link from 'next/link';
import { Logo } from './icons';

export default function Footer() {
  return (
    <footer className="bg-muted/50 mt-12">
      <div className="container mx-auto px-4 py-6 flex flex-col sm:flex-row justify-between items-center">
        <div className="flex items-center space-x-2">
          <Logo className="h-6 w-6 text-primary" />
          <p className="text-sm font-medium">
            PhysicsLab &copy; {new Date().getFullYear()}
          </p>
        </div>
        <div className="flex space-x-4 mt-4 sm:mt-0">
          <Link href="/ml" className="text-sm text-muted-foreground hover:text-primary">
            ML Lab
          </Link>
          <Link href="/simulation" className="text-sm text-muted-foreground hover:text-primary">
            Simulation
          </Link>
          <Link href="/ai" className="text-sm text-muted-foreground hover:text-primary">
            AI Tutor
          </Link>
        </div>
      </div>
    </footer>
  );
}
