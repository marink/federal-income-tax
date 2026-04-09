'use client';
import { TaxFormProvider } from '@/context/TaxFormContext';
import Form1040 from '@/components/Form1040';

export default function Home() {
  return (
    <TaxFormProvider>
      <Form1040 />
    </TaxFormProvider>
  );
}
