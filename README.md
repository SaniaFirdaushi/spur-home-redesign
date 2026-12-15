# Spur · Home redesign for brands that haven't connected a channel

A working frontend prototype of a redesigned Spur Home page, built for the Spur product design assignment (part 2).

**Design (Figma):** https://www.figma.com/design/ZXb5QMndbQHl6gdYDia2pm/Spur---New-brand-home-redesign?node-id=5-233

## The problem

A new brand landing on Home before connecting a channel is told two different things: the banner says "connect a channel to start your free trial", while a red alert says "Spur is in view-only mode, choose a plan". The most natural click, "Connect" on the WhatsApp card, opens a settings page where Connect is disabled and asks for a paid plan.

## What changed

- One trial message everywhere: free for 14 days, starts when you connect, no card needed.
- One setup card with a single open step and one main action. "Connect WhatsApp" goes straight to the connection.
- Steps 2 and 3 are visible but locked, and say when they unlock.
- A trial panel that answers the money question once, replacing the red view-only alert.
- Previews of real messages customers will receive, instead of empty charts.

**Deliberately not changed yet:** the channel picker and the WhatsApp settings page. Whether a trial brand can connect from settings is a backend and billing decision.

## Try it

Pick a channel → connect (simulated Facebook step) → the trial starts → turn on order flows → send a test message → "You're live". Use **Reset demo** (bottom right) to start again. Works on desktop and mobile.

## Tech

- React 19 (JSX), bundled with esbuild into a single self-contained `dist/index.html`
- Colours copied from Spur's live CSS variables (`styles/tokens.css`), Geist font, Lucide icons
- No backend: the Meta login and messages are simulated

```bash
npm install
npm run build   # writes dist/index.html
```

Deploy: any static host. On Vercel, set build command `npm run build` and output directory `dist`.

## Structure

```
src/
  main.jsx              entry
  App.jsx               page state: channels, trial, flows, dialogs
  data.js               copy: channels, the 8 flows, message previews, nav
  icons.jsx             Lucide icons
  components/
    Shell.jsx           sidebar, top bar, trial notice, toast
    SetupCard.jsx       the 3-step setup card
    Panels.jsx          trial panel, message previews
    Dialogs.jsx         connect and help dialogs
styles/
  tokens.css            design tokens (match the Figma variables)
  app.css               layout and components
```
