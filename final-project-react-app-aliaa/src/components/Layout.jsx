import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Footer from "./Footer";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function Layout({ children }) {
  const [sbCollapsed, setSbCollapsed] = useState(() => {
    try {
      return localStorage.getItem("sbCollapsed") === "1";
    } catch {
      return false;
    }
  });
  const [openPath, setOpenPath] = useState(null);
  const { pathname } = useLocation();
  const sbOpen = openPath === pathname;

  useEffect(() => {
    document.body.classList.toggle("sb-collapsed", sbCollapsed);
    try {
      localStorage.setItem("sbCollapsed", sbCollapsed ? "1" : "0");
    } catch {
      // ignore storage errors
    }
  }, [sbCollapsed]);

  useEffect(() => {
    document.body.classList.toggle("sb-open", sbOpen);
  }, [sbOpen]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Sidebar
        onToggleCollapse={() => setSbCollapsed((prev) => !prev)}
        onCloseMobile={() => setOpenPath(null)}
      />
      <div className="sb-backdrop" id="backdrop" onClick={() => setOpenPath(null)}></div>
      <div className="app-main">
        <Topbar onOpenMobileMenu={() => setOpenPath(pathname)} />
        <main key={pathname} className="page">{children}</main>
        <Footer />
      </div>
      <div className="demo-pill">
        <i className="bi bi-circle-fill"></i>نموذج تجريبي · لا تُرسل أي معلومات صحية في خدمة فعلية
      </div>
    </>
  );
}
