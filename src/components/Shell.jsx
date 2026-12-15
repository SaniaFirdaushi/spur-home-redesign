import { Icon } from "../icons.jsx";
import { NAV } from "../data.js";

// Left navigation. Unchanged from Spur, so the redesign stays inside the product.
export function Sidebar({ open, onNavigate }) {
  return (
    <nav className={"sidebar" + (open ? " is-open" : "")} aria-label="Main">
      <div className="logo">
        <span className="logo-mark"><Icon name="bag" size={18} /></span>
        Spur
      </div>
      {NAV.map((item, i) => {
        if (item.group) return <div key={"g" + i} className="nav-group t-overline">{item.group}</div>;
        if (item.spacer) return <div key={"s" + i} className="nav-spacer" />;
        const active = item.id === "home";
        return (
          <button
            key={item.id}
            className="nav-item"
            aria-current={active ? "page" : undefined}
            onClick={() => onNavigate(item)}
          >
            <Icon name={item.icon} size={18} />
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}

export function TopBar({ onMenu, onHelp }) {
  return (
    <header className="topbar">
      <button className="icon-btn menu-btn" onClick={onMenu} aria-label="Open menu">
        <Icon name="menu" size={22} />
      </button>
      <label className="search">
        <Icon name="search" size={18} />
        <span className="sr-only">Search</span>
        <input placeholder="Search pages, actions and settings …" />
      </label>
      <div className="topbar-actions">
        <button className="icon-btn" aria-label="Help" onClick={onHelp}><Icon name="help" size={22} /></button>
        <button className="icon-btn" aria-label="Spur AI"><Icon name="sparkles" size={22} /></button>
        <span className="avatar" aria-label="Sania">S</span>
      </div>
    </header>
  );
}

// One message about the trial, the same on every page.
export function TrialNotice({ trial, onPlans }) {
  if (!trial.started) {
    return (
      <div className="notice" role="status">
        <Icon name="gift" size={18} />
        <span>Free 14-day trial</span><span className="dot">·</span>
        <span>starts when you connect a channel</span><span className="dot">·</span>
        <span>no card needed</span>
      </div>
    );
  }
  return (
    <div className="notice is-active" role="status">
      <Icon name="checkCircle" size={18} />
      <span>Trial active</span><span className="dot">·</span>
      <span>14 days left, ends {trial.endsOn}</span>
      <button className="notice-link" onClick={onPlans}>Compare plans</button>
    </div>
  );
}

export function Toast({ message }) {
  if (!message) return null;
  return <div className="toast" role="status" aria-live="polite">{message}</div>;
}
