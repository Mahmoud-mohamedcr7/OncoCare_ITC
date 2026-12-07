import { CareProvider, useCare } from "./context/CareContext.jsx";
import Sidebar from "./components/layout/Sidebar.jsx";
import Topbar from "./components/layout/Topbar.jsx";
import PageHeader from "./components/layout/PageHeader.jsx";
import Footer from "./components/layout/Footer.jsx";
import Toast from "./components/layout/Toast.jsx";
import pages from "./pages";
import { nav } from "./data/nav.js";

function Layout() {
  const { page } = useCare();
  const [, , , title, sub] = nav.find((n) => n[0] === page);
  const Page = pages[page];
  return (
    <div className="shell">
      <Sidebar />
      <div className="d-flex flex-column min-vh-100" style={{ minWidth: 0 }}>
        <Topbar title={title} />
        <main className="p-3 p-lg-4 flex-grow-1">
          <PageHeader title={title} sub={sub} />
          <div key={page} className="page-in"><Page /></div>
        </main>
        <Footer />
      </div>
      <Toast />
    </div>
  );
}

export default function App() {
  return <CareProvider><Layout /></CareProvider>;
}
