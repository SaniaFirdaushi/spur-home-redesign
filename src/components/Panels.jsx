import { Icon } from "../icons.jsx";
import { PREVIEWS } from "../data.js";

// Answers the money question once, in plain words. Replaces the red "view-only" alert.
export function TrialPanel({ trial, connectedName, onPlans, onHelp, onToast }) {
  const facts = trial.started
    ? [`Started today when you connected ${connectedName}`, "No card on file", `Pick a plan any time before ${trial.endsOn}`]
    : ["No card needed to start", "Every feature included, AI agent too", "You pick a plan only before day 14"];
  return (
    <aside className="card panel" aria-label="Trial and help">
      <section>
        <span className="t-overline">Your trial</span>
        <h3 className="t-h3">
          {trial.started ? `14 days left, ends on ${trial.endsOn}` : "14 days free, counted from the day you connect"}
        </h3>
        <ul className="facts">
          {facts.map((f) => (
            <li key={f}><Icon name="check" size={16} strokeWidth={2.5} />{f}</li>
          ))}
        </ul>
        <div>
          <button className="btn btn-link" onClick={onPlans}>Compare plans <Icon name="arrowRight" size={16} /></button>
        </div>
      </section>
      <hr className="divider" />
      <section>
        <div className="strong">Need a hand?</div>
        <p className="t-small muted" style={{ margin: 0 }}>
          We’ll connect WhatsApp with you on a 15-minute call, or you can follow the setup video.
        </p>
        <div className="row-actions">
          <button className="btn btn-secondary" onClick={onHelp}>Book a call</button>
          <button className="btn btn-link" onClick={() => onToast("The 2-minute setup video would open here.")}>
            Watch video <Icon name="play" size={16} />
          </button>
        </div>
      </section>
    </aside>
  );
}

// Shows the value of finishing setup, instead of an empty chart.
export function Previews({ flows, connected }) {
  const statusOf = (p) => {
    if (p.flow) return flows[p.flow] ? ["On", "badge-success"] : ["Step 2", "badge-neutral"];
    return connected.includes("instagram") ? ["Ready", "badge-brand"] : ["Needs Instagram", "badge-neutral"];
  };
  return (
    <section aria-labelledby="previews-title">
      <div className="previews-head">
        <h3 className="t-h3" id="previews-title">What your customers get after step 2</h3>
        <span className="t-small muted">Real messages from Spur’s ready-made flows. Each one turns on with a single click.</span>
      </div>
      <div className="previews">
        {PREVIEWS.map((p) => {
          const [label, tone] = statusOf(p);
          return (
            <article className="card preview" key={p.title}>
              <div className="preview-head">
                <span style={{ color: p.channel === "ig" ? "var(--brand-instagram)" : "var(--success)", display: "grid" }}>
                  <Icon name={p.icon} size={18} />
                </span>
                {p.title}
                <span className={"badge " + tone}>{label}</span>
              </div>
              <div className="thread">
                <div className={"bubble" + (p.channel === "ig" ? " ig" : "")}>
                  {p.message}
                  <time>10:42</time>
                </div>
              </div>
              <div className="preview-foot"><Icon name="clock" size={13} />{p.trigger}</div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
