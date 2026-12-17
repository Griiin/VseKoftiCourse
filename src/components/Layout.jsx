import { Outlet } from 'react-router-dom';
import Header from './Header';
import '../styles/layout.css';

export default function Layout() {
  return (
    <div className="layout">
      <Header />
      <main className="layout_main">
        <Outlet />
      </main>
      <footer className="layout_footer">
        <p>© {new Date().getFullYear()} VseKofti</p>
      </footer>
    </div>
  );
}