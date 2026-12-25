import Footer from "@/components/shared/footer/footer";
import { MobileBottomNav } from "@/components/shared/mobile-bottom-nav";
import Navbar from "@/components/shared/navbar/navbar";

const layout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 backdrop-blur-lg">
        <Navbar />
      </header>
      <main className="flex-1 min-h-[calc(100vh-388px)] pb-20 md:pb-0">
        {children}
      </main>
      <footer className="pb-16 md:pb-0">
        <Footer />
      </footer>
      <MobileBottomNav />
    </div>
  );
};

export default layout;
