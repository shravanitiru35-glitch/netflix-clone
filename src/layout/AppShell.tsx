import Navbar from "../components/Navbar";
import Footer from "../components/footer/Footer";
import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export default function AppShell({ children }: Props) {
  return (
    <div className="bg-black min-h-screen text-white flex flex-col">
      {/* Sticky Navbar */}
      <div className="sticky top-0 z-50">
        <Navbar />
      </div>

      {/* Page Content */}
      <main className="flex-1 px-6 md:px-12 lg:px-20">
        {children}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}