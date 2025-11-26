import "@/src/app/styles.css";
import Header from "@/src/components/Header.jsx";
import { getAuthenticatedAppForUser } from "@/src/lib/firebase/serverApp";

// Garante que a rota seja dinâmica para a autenticação funcionar
export const dynamic = "force-dynamic";

export const metadata = {
  title: "FriendlyEats",
  description:
    "FriendlyEats is a restaurant review website built with Next.js and Firebase.",
};

export default async function RootLayout({ children }) {
  const { currentUser } = await getAuthenticatedAppForUser();

  return (
    <html lang="en">
      {/* suppressHydrationWarning={true}
        Isso faz o React ignorar atributos estranhos injetados por 
        extensões do navegador (como o erro cz-shortcut-listen que você viu).
      */}
      <body suppressHydrationWarning={true}>
        <Header initialUser={currentUser?.toJSON()} />
        <main>{children}</main>
      </body>
    </html>
  );
}