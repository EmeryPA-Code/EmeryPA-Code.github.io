import type { ReactNode } from 'react';
import AnalyticsProvider from './AnalyticsProvider';

// Antes cargaba un scroll suave con JavaScript (Lenis). Se elimina:
// el scroll nativo es más rápido, más accesible y no penaliza la interacción.
export default function Providers({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <AnalyticsProvider />
    </>
  );
}
