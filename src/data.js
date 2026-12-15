// Content for the redesigned Home. Kept separate so copy can be reviewed on its own.

export const CHANNELS = [
  {
    id: "whatsapp",
    name: "WhatsApp",
    icon: "whatsapp",
    description: "Where most customers already message you",
    badge: "₹100 free credits",
    connectVerb: "Connect WhatsApp",
    helper: "About 2 minutes. You’ll log in with Facebook to link your business number.",
    dialog: {
      title: "Continue with Facebook",
      intro: "Meta handles this part. Spur never sees your Facebook password.",
      steps: [
        "Log in to the Facebook account that manages your business.",
        "Pick your Meta Business account, or create one.",
        "Add your WhatsApp number and confirm it with the code Meta sends.",
      ],
      note: "If the number is on the WhatsApp Business app, turn off two-step verification on it first.",
      cta: "Continue to Facebook",
    },
  },
  {
    id: "instagram",
    name: "Instagram",
    icon: "instagram",
    description: "DMs, comment replies and story mentions",
    connectVerb: "Connect Instagram",
    helper: "About 1 minute. Works with Business and Creator accounts.",
    dialog: {
      title: "Continue with Instagram",
      intro: "Instagram handles this part. Spur never sees your password.",
      steps: [
        "Log in to the Instagram account for your store.",
        "Allow Spur to read and reply to messages and comments.",
      ],
      note: "Personal accounts need to switch to a Business or Creator account first. It takes a minute in Instagram settings.",
      cta: "Continue to Instagram",
    },
  },
  {
    id: "messenger",
    name: "Messenger",
    icon: "messenger",
    description: "Chats from your Facebook Page",
    connectVerb: "Connect Messenger",
    helper: "About 1 minute. You’ll pick the Facebook Page to connect.",
    dialog: {
      title: "Continue with Facebook",
      intro: "Meta handles this part. Spur never sees your Facebook password.",
      steps: ["Log in to Facebook.", "Choose the Page your customers message."],
      note: null,
      cta: "Continue to Facebook",
    },
  },
  {
    id: "livechat",
    name: "Live chat",
    icon: "globe",
    description: "A chat widget on your website",
    connectVerb: "Add live chat",
    helper: "Paste one line of code into your site, or install it from the Shopify app.",
    dialog: {
      title: "Add live chat to your site",
      intro: "Paste this just before </body> on your website. On Shopify, the Spur app adds it for you.",
      steps: null,
      code: '<script src="https://widget.spurnow.com/v1.js" data-store="your-store" async><\/script>',
      note: null,
      cta: "I’ve added it",
    },
  },
];

// Spur's eight “essential” ecommerce flows (from Spur’s own setup guide).
export const FLOWS = [
  { id: "order-confirmation", name: "Order confirmation", desc: "Confirms every new order on WhatsApp." },
  { id: "abandoned-checkout", name: "Abandoned checkout recovery", desc: "Nudges shoppers who left at checkout." },
  { id: "cod-confirmation", name: "COD confirmation", desc: "Asks COD buyers to confirm before you ship." },
  { id: "cod-to-prepaid", name: "COD to prepaid", desc: "Offers a small discount to pay online instead." },
  { id: "shipping-updates", name: "Shipping updates", desc: "Sends tracking when the order ships." },
  { id: "delivery-confirmation", name: "Delivery confirmation", desc: "Lets customers know it has arrived." },
  { id: "track-order", name: "Track order", desc: "Answers “where is my order?” on its own." },
  { id: "review-collection", name: "Review collection", desc: "Asks for a review a few days after delivery." },
];

export const PREVIEWS = [
  {
    flow: "abandoned-checkout",
    title: "Abandoned cart recovery",
    icon: "cart",
    channel: "wa",
    message: "Hi Priya, you left the Indigo block-print kurta in your cart. Finish your order today and delivery is on us.",
    trigger: "Sends 1 hour after a checkout is left",
  },
  {
    flow: "cod-confirmation",
    title: "COD order confirmation",
    icon: "box",
    channel: "wa",
    message: "Your order #1042 is placed. Reply YES to confirm cash on delivery, or tap Pay now to save ₹50.",
    trigger: "Sends as soon as a COD order comes in",
  },
  {
    flow: null,
    title: "Comment to DM",
    icon: "instagram",
    channel: "ig",
    message: "Hey! Here’s the link to the kurta you asked about. Sizes S to XL are in stock.",
    trigger: "Sends when someone comments “price”",
  },
];

export const NAV = [
  { id: "home", label: "Home", icon: "home" },
  { id: "inbox", label: "Inbox", icon: "inbox" },
  { id: "analytics", label: "Analytics", icon: "chart" },
  { group: "Engage" },
  { id: "broadcasts", label: "Broadcasts", icon: "megaphone" },
  { id: "templates", label: "Message Templates", icon: "template" },
  { group: "Automate" },
  { id: "ai", label: "AI Agents", icon: "bot" },
  { id: "workflows", label: "Workflows", icon: "workflow" },
  { id: "comment", label: "Comment to DM", icon: "comment" },
  { group: "Audience" },
  { id: "contacts", label: "Contacts", icon: "users" },
  { id: "segments", label: "Segments & Tags", icon: "filter" },
  { spacer: true },
  { id: "legacy", label: "Switch to legacy", icon: "swap" },
  { id: "settings", label: "Settings", icon: "settings" },
];
