import { useEffect, useRef, useState } from "react";
import { Icon } from "../icons.jsx";

function Dialog({ labelledBy, onClose, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const prev = document.activeElement;
    const first = ref.current && ref.current.querySelector("[data-autofocus]");
    if (first) first.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      if (prev && prev.focus) prev.focus();
    };
  }, []);
  return (
    <div className="scrim" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="dialog" role="dialog" aria-modal="true" aria-labelledby={labelledBy} ref={ref}>
        {children}
      </div>
    </div>
  );
}

// Hand-off to Meta (or the widget snippet for live chat). Simulated for this prototype.
export function ConnectDialog({ channel, onClose, onConnected }) {
  const [busy, setBusy] = useState(false);
  const d = channel.dialog;
  const go = () => {
    setBusy(true);
    setTimeout(() => onConnected(channel.id), 1400);
  };
  return (
    <Dialog labelledBy="connect-title" onClose={onClose}>
      <div className="dialog-head">
        <span className={"channel-logo " + channel.id}><Icon name={channel.icon} size={20} /></span>
        <h2 className="t-h3" id="connect-title">{d.title}</h2>
        <button className="icon-btn dialog-close" aria-label="Close" onClick={onClose}><Icon name="x" size={18} /></button>
      </div>
      <p className="t-small muted" style={{ margin: 0 }}>{d.intro}</p>
      {d.steps && (
        <ol className="steps-list">
          {d.steps.map((s) => <li key={s}>{s}</li>)}
        </ol>
      )}
      {d.code && <div className="code">{d.code}</div>}
      {d.note && (
        <p className="fine-print" style={{ margin: 0 }}><strong>Before you start:</strong> {d.note}</p>
      )}
      <div className="dialog-foot">
        <button className="btn btn-secondary" onClick={onClose}>Not now</button>
        <button className="btn btn-primary" data-autofocus onClick={go} disabled={busy}>
          {busy ? <><span className="spinner" /> Connecting…</> : d.cta}
        </button>
      </div>
      <p className="fine-print" style={{ margin: 0 }}>Prototype: this step is simulated. In the product it opens Meta’s login.</p>
    </Dialog>
  );
}

export function HelpDialog({ onClose, onToast }) {
  const options = [
    ["calendar", "Book a 15-minute setup call", "Pick a time and we’ll connect it with you."],
    ["play", "Watch the 2-minute video", "Connecting WhatsApp, step by step."],
    ["whatsapp", "Message Spur support", "We usually reply within a few minutes."],
  ];
  return (
    <Dialog labelledBy="help-title" onClose={onClose}>
      <div className="dialog-head">
        <h2 className="t-h3" id="help-title">Need a hand connecting?</h2>
        <button className="icon-btn dialog-close" aria-label="Close" onClick={onClose}><Icon name="x" size={18} /></button>
      </div>
      <div className="flows">
        {options.map(([icon, title, desc], i) => (
          <button
            key={title}
            className="flow help-option"
            data-autofocus={i === 0 ? true : undefined}
            onClick={() => { onClose(); onToast(title + " would open here."); }}
          >
            <Icon name={icon} size={20} />
            <span className="flow-text">
              <span className="flow-name">{title}</span>
              <span className="flow-desc">{desc}</span>
            </span>
            <Icon name="arrowRight" size={16} />
          </button>
        ))}
      </div>
    </Dialog>
  );
}
