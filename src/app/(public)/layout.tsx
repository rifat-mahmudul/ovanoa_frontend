import Footer from "@/components/shared/footer/footer";
import Navbar from "@/components/shared/navbar/navbar";

const layout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <div>
      <header className="sticky top-0 z-50 backdrop-blur-lg">
        <Navbar />
      </header>
      <main className="min-h-[calc(100vh-388px)]">{children}</main>
      <footer><Footer /></footer>
    </div>
  );
};

export default layout;
