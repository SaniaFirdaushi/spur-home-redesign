import { useState, useEffect, useCallback } from "react";
import { CHANNELS, FLOWS } from "./data.js";
import { Sidebar, TopBar, TrialNotice, Toast } from "./components/Shell.jsx";
import { SetupCard } from "./components/SetupCard.jsx";
import { TrialPanel, Previews } from "./components/Panels.jsx";
import { ConnectDialog, HelpDialog } from "./components/Dialogs.jsx";

const greeting = () => {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
};
const trialEnd = () => {
  const d = new Date();
  d.setDate(d.getDate() + 14);
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
};

export function App() {
  const [selected, setSelected] = useState("whatsapp");
  const [connected, setConnected] = useState([]); // channel ids, in the order they were connected
  const [dialog, setDialog] = useState(null); // { type: "connect", channel } | { type: "help" }
  const [flows, setFlows] = useState({});
  const [tested, setTested] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((msg) => setToast(msg), []);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  const trial = { started: connected.length > 0, endsOn: trialEnd() };
  const channelById = (id) => CHANNELS.find((c) => c.id === id);
  const firstConnected = channelById(connected[0]);

  // Keep a sensible default selected: the first channel not yet connected.
  useEffect(() => {
    if (connected.includes(selected)) {
      const next = CHANNELS.find((c) => !connected.includes(c.id));
      if (next) setSelected(next.id);
    }
  }, [connected]);

  const openConnect = (id) => setDialog({ type: "connect", channel: channelById(typeof id === "string" ? id : selected) });
  const onConnected = (id) => {
    setDialog(null);
    setConnected((c) => (c.includes(id) ? c : [...c, id]));
    showToast(
      connected.length === 0
        ? `${channelById(id).name} connected. Your 14-day trial has started.`
        : `${channelById(id).name} connected.`
    );
  };
  const setFlow = (id, on) => setFlows((f) => ({ ...f, [id]: on }));
  const setAllFlows = (on) => setFlows(Object.fromEntries(FLOWS.map((f) => [f.id, on])));
  const reset = () => {
    setConnected([]); setFlows({}); setTested(false); setSelected("whatsapp"); setDialog(null);
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="app">
      <Sidebar
        open={navOpen}
        onNavigate={(item) => {
          setNavOpen(false);
          if (item.id !== "home") showToast(`This prototype covers Home only. ${item.label} is unchanged.`);
        }}
      />
      {navOpen && <div className="scrim" style={{ zIndex: 44 }} onClick={() => setNavOpen(false)} />}
      <div className="main">
        <TopBar onMenu={() => setNavOpen(true)} onHelp={() => setDialog({ type: "help" })} />
        <TrialNotice trial={trial} onPlans={() => showToast("Plans would open here. Nothing is charged during the trial.")} />
        <main className="content">
          <div className="greeting">
            <h1 className="t-display">{greeting()}, Sania</h1>
            <p className="t-body muted" style={{ margin: 0 }}>
              {trial.started
                ? `${firstConnected.name} is connected. Two more steps and your store is fully set up.`
                : "Three steps and your store starts answering customers on WhatsApp. Most brands finish in about 5 minutes."}
            </p>
          </div>
          <div className="columns">
            <SetupCard
              selected={selected}
              onSelect={setSelected}
              connected={connected}
              flows={flows}
              setFlow={setFlow}
              setAllFlows={setAllFlows}
              tested={tested}
              onTested={() => { setTested(true); showToast("Test conversation answered. Everything works."); }}
              onConnect={openConnect}
              onHelp={() => setDialog({ type: "help" })}
              trial={trial}
            />
            <TrialPanel
              trial={trial}
              connectedName={firstConnected ? firstConnected.name : ""}
              onPlans={() => showToast("Plans would open here. Nothing is charged during the trial.")}
              onHelp={() => setDialog({ type: "help" })}
              onToast={showToast}
            />
          </div>
          <Previews flows={flows} connected={connected} />
        </main>
      </div>
      {dialog && dialog.type === "connect" && (
        <ConnectDialog channel={dialog.channel} onClose={() => setDialog(null)} onConnected={onConnected} />
      )}
      {dialog && dialog.type === "help" && <HelpDialog onClose={() => setDialog(null)} onToast={showToast} />}
      <Toast message={toast} />
      <button className="demo-reset" onClick={reset} title="Reset the prototype to a brand-new account">Reset demo</button>
    </div>
  );
}
