import { Code2 } from "lucide-react";

function Header() {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <a className="brand" href="#top" aria-label="JSX Gym home">
          <span className="brand-icon"><Code2 size={20} /></span>
          <span>React<span className="brand-light">Practice</span></span>
        </a>
        <span className="course-label">WEEK 7 / DAY 2</span>
      </div>
    </header>
  );
}

export default Header;