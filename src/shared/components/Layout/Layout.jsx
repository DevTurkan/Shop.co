import Header from "@/shared/components/Header";
import Footer from "@/shared/components/Footer";
import AnnouncementBar from "@/shared/components/AnnouncementBar";
import Breadcrumb from "@/shared/components/Breadcrumb";

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black antialiased">
      <header className="w-full sticky top-0 z-40 bg-white">
        <Header />
      </header>
      <div className="px-6 md:px-24 flex flex-col my-3">
        <Breadcrumb />
      </div>

      <main className="w-full mx-auto">{children}</main>

      <footer className="w-full mt-auto">
        <Footer />
      </footer>
    </div>
  );
};

export default Layout;
