import { ViewerClient } from "./viewer-client";

export const metadata = {
  title: "Rappi Turbo Live",
  description: "Observa en tiempo real la preparación del pedido",
};

/**
 * Formato visual alineado con index.html (Rappi Turbo Live).
 * Sin enlaces al admin.
 */
export default function ViewerPage() {
  return <ViewerClient />;
}
