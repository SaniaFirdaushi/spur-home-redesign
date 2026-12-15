import { useState, useEffect } from "react";
import { Icon } from "../icons.jsx";
import { CHANNELS, FLOWS } from "../data.js";

function Step({ n, title, desc, state, statusText, open, onToggle, children }) {
  const locked = state === "locked";
  const cls = "step" + (state === "current" ? " is-current" : state === "done" ? " is-done" : "");
  return (
    <div className={cls}>
      <button
        className="step-header"
        aria-expanded={open}
        aria-disabled={locked}
        onClick={() => !locked && onToggle()}
      >
        <span className="marker">
          {state === "done" ? <Icon name="check" size={16} strokeWidth={2.5} /> : n}
        </span>
        <span>
          <span className="step-title">{title}</span>
          <span className="step-desc">{desc}</span>
        </span>
        <span className="step-status">
          {locked && <Icon name="lock" size={14} />}
          {statusText}
        </span>
      </button>
      {open && !locked && <div className="step-body">{children}</div>}
    </div>
  );
}

function ChannelOptions({ selected, connected, onSelect }) {
  const available = CHANNELS.filter((c) => !connected.includes(c.id));
  return (
    <div className="options" role="radiogroup" aria-label="Channel to connect">
      {available.map((c) => (
        <button
          key={c.id}
          className="option"
          role="radio"
          aria-checked={selected === c.id}
          onClick={() => onSelect(c.id)}
        >
          <span className={"channel-logo " + c.id}><Icon name={c.icon} size={20} /></span>
          <span className="option-text">
            <span className="option-name">
              {c.name}
              {c.badge && <span className="badge badge-success">{c.badge}</span>}
            </span>
            <span className="option-desc">{c.description}</span>
          </span>
          <span className="radio" aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}

function TestMessage({ channelName, onDone }) {
  const [phase, setPhase] = useState("idle"); // idle → received → replied
  if (phase === "idle") {
    return (
      <div className="actions">
        <button className="btn btn-primary" onClick={() => setPhase("received")}>
          I’ve sent a test message <Icon name="send" size={16} />
        </button>
        <span className="helper">Message your {channelName} number from your own phone. It will land here.</span>
      </div>
    );
  }
  return (
    <div className="flows">
      <div className="flow">
        <span className="channel-logo whatsapp" style={{ width: 32, height: 32 }}><Icon name="whatsapp" size={18} /></span>
        <span className="flow-text">
          <span className="flow-name">You · +91 98•••• 4410</span>
          <span className="flow-desc">“Hi, is this working?”</span>
        </span>
        {phase === "received" ? (
          <button className="btn btn-secondary btn-sm" onClick={() => { setPhase("replied"); onDone(); }}>
            Reply from Spur
          </button>
        ) : (
          <span className="badge badge-success">Replied</span>
        )}
      </div>
    </div>
  );
}

export function SetupCard({ selected, onSelect, connected, flows, setFlow, setAllFlows, tested, onTested, onConnect, onHelp, trial }) {
  const hasWhatsApp = connected.includes("whatsapp");
  const done = [connected.length > 0, Object.values(flows).some(Boolean), tested];
  const current = done.indexOf(false); // -1 when everything is done
  const [openOverride, setOpenOverride] = useState(null);
  // When a step is finished, move to the next one automatically.
  useEffect(() => setOpenOverride(null), [current]);
  const open = openOverride ?? current;
  const toggle = (i) => setOpenOverride(open === i ? -2 : i);
  const stateOf = (i) => (done[i] ? "done" : i === current ? "current" : current !== -1 && i > current ? "locked" : "current");
  const onCount = Object.values(flows).filter(Boolean).length;
  const channel = CHANNELS.find((c) => c.id === selected) || CHANNELS[0];
  const firstConnected = CHANNELS.find((c) => c.id === connected[0]);

  if (current === -1 && openOverride === null) {
    return (
      <section className="card" aria-labelledby="done-title">
        <div className="done-banner">
          <span className="done-icon"><Icon name="check" size={22} strokeWidth={2.5} /></span>
          <div style={{ flex: 1 }}>
            <h2 className="t-h2" id="done-title">You’re live</h2>
            <p className="t-body muted" style={{ margin: "6px 0 16px" }}>
              Spur is answering on {firstConnected ? firstConnected.name : "your channel"} and {onCount} order{" "}
              {onCount === 1 ? "flow is" : "flows are"} on. Your trial runs until {trial.endsOn}.
            </p>
            <div className="row-actions">
              <button className="btn btn-primary">Open inbox <Icon name="arrowRight" size={16} /></button>
              <button className="btn btn-link" onClick={() => setOpenOverride(0)}>Review setup</button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="card" aria-labelledby="setup-title">
      <div className="setup-head">
        <div className="setup-title-row">
          <h2 className="t-h2" id="setup-title">Set up Spur</h2>
          <span className="t-caption muted">{done.filter(Boolean).length} of 3 done</span>
        </div>
        <div className="progress" aria-hidden="true">
          {done.map((d, i) => (
            <span key={i} className={d ? "is-done" : i === current ? "is-current" : ""} />
          ))}
        </div>
      </div>
      <hr className="divider" />

      <Step
        n="1"
        title={done[0] ? `${firstConnected.name} connected` : "Connect the channel your customers message you on"}
        desc={
          done[0]
            ? `Your free trial started today and ends on ${trial.endsOn}. Add more channels any time.`
            : "Your 14-day trial starts the moment you connect. No card needed, and nothing is charged."
        }
        state={stateOf(0)}
        statusText={done[0] ? "Done" : "Up next"}
        open={open === 0}
        onToggle={() => toggle(0)}
      >
        <ChannelOptions selected={selected} connected={connected} onSelect={onSelect} />
        <div className="actions">
          <button className="btn btn-primary" onClick={() => onConnect(selected)}>
            {channel.connectVerb} <Icon name="arrowRight" size={16} />
          </button>
          <span className="helper">{channel.helper}</span>
          <button className="btn btn-link" onClick={onHelp}>I need help</button>
        </div>
      </Step>

      <Step
        n="2"
        title="Turn on order updates and cart recovery"
        desc={
          done[1]
            ? `${onCount} of 8 flows on. Change them any time in Workflows.`
            : "Eight ready-made flows, including order confirmation, COD confirmation and abandoned checkout. One click each."
        }
        state={stateOf(1)}
        statusText={done[1] ? "Done" : stateOf(1) === "locked" ? "Unlocks after step 1" : "Up next"}
        open={open === 1}
        onToggle={() => toggle(1)}
      >
        {hasWhatsApp ? (
          <>
            <div className="flows-head">
              <span className="t-small muted">They read orders from your Shopify store. We’ll ask you to link it with the first one.</span>
              <button className="btn btn-secondary btn-sm" onClick={() => setAllFlows(onCount < FLOWS.length)}>
                {onCount < FLOWS.length ? "Turn on all 8" : "Turn all off"}
              </button>
            </div>
            <div className="flows">
              {FLOWS.map((f) => (
                <div className="flow" key={f.id}>
                  <span className="flow-text">
                    <span className="flow-name">{f.name}</span>
                    <span className="flow-desc">{f.desc}</span>
                  </span>
                  <button
                    className="switch"
                    role="switch"
                    aria-checked={!!flows[f.id]}
                    aria-label={f.name}
                    onClick={() => setFlow(f.id, !flows[f.id])}
                  />
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="actions">
            <span className="helper">Order updates go out on WhatsApp. Add your WhatsApp number to turn them on.</span>
            <button className="btn btn-primary" onClick={() => onConnect("whatsapp")}>
              Connect WhatsApp <Icon name="arrowRight" size={16} />
            </button>
          </div>
        )}
      </Step>

      <Step
        n="3"
        title="Reply to your first customer"
        desc="Message your own number and answer it from Spur, so you know it all works."
        state={stateOf(2)}
        statusText={
          done[2] ? "Done" : stateOf(2) === "locked" ? (done[0] ? "Unlocks after step 2" : "Unlocks after step 1") : "Up next"
        }
        open={open === 2}
        onToggle={() => toggle(2)}
      >
        <TestMessage channelName={firstConnected ? firstConnected.name : "WhatsApp"} onDone={onTested} />
      </Step>
    </section>
  );
}
