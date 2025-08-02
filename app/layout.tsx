"use client";

import  ApolloProviderClient  from '@/ApolloProviderClient';
import client from '@/graphql/client';
import './globals.css';
import { LanguageProvider } from './context/LanguageContext';
import { Metadata } from 'next';


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ApolloProviderClient>
          {children}
        </ApolloProviderClient>
      </body>
    </html>
  );
}
