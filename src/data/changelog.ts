export type ChangelogKind = "new" | "improved" | "fixed";

export type ChangelogEntry = {
  date: string;
  kind: ChangelogKind;
  title: string;
  summary: string;
  details: string[];
  source?: {
    repository: "website";
    commits: string[];
  };
};

export const changelogEntryId = (entry: ChangelogEntry) =>
  `release-${entry.date}-${entry.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;

export const changelogReviewedThrough = "571faeb9f0ebadf52946659c516da791e2332899";

export const changelogEntries: ChangelogEntry[] = [
  {
    date: "2026-12-30",
    kind: "new",
    title: "Quote extra work after handover",
    summary: "Copy a reply from the Freelancer Desk when a client asks for something outside the agreed scope.",
    details: [
      "Fill in the fee and delivery date, then ask for approval before starting. The linked booking-page example shows how a client can ask a question while the quote stays open.",
    ],
    source: {
      repository: "website",
      commits: ["571faeb9f0ebadf52946659c516da791e2332899"],
    },
  },
  {
    date: "2026-12-30",
    kind: "improved",
    title: "Check an alpha upgrade before switching over",
    summary: "The self-hosted guide now explains how to try an upgrade on a restored copy and check client access and quotes.",
    details: [
      "The booking-page example also shows how a client can ask a question while the quote stays open for approval.",
    ],
    source: {
      repository: "website",
      commits: ["c0483a06e04b1eaa5620dde653a71bdc03d3241e"],
    },
  },
  {
    date: "2026-12-29",
    kind: "improved",
    title: "Choose the right self-hosted release for your handover",
    summary: "The installation guide now explains how to find and verify the packaged alpha. Existing portal owners can follow their own release history.",
    details: [
      "Follow a booking-page request from quote to delivery in the public walkthrough, then try the alpha locally with Node.js 24.",
      "Download the release ZIP and SHA256SUMS together and check the archive before extracting it.",
      "Choose the Atom feed for your installation. The current alpha starts with a fresh database and has a separate release history from the earlier portal.",
    ],
    source: {
      repository: "website",
      commits: [
        "c02216234cb1f0a75b2fdfddf913a168f3889f80",
        "2252aee86a9ab3a97adbeeca8c558757181c81c1",
        "500a590768cd45e291c259c3ffb391bd580ee8ec",
        "0ed10cfcc06f0c40ce43d4f8e3905c18d427fdcd",
        "bf10938f680ede71e3a4ab51331dc7abb89fb2b5",
        "5377a1e470e27eff5c9fed21bbb30f6df89cc3df",
        "baddc8897e07149527ec8474f98ad72b275da3cc",
      ],
    },
  },
  {
    date: "2026-12-23",
    kind: "improved",
    title: "Find live service updates and free tools in one place",
    summary: "The app status page checks the live service report and keeps practical client-work resources available while recovery is uncertain.",
    details: [
      "Follow the live status report and see whether the app and API are monitored and reporting availability.",
      "Open the Client Workflow Blueprint or browse all free tools directly from the status page.",
    ],
    source: {
      repository: "website",
      commits: [
        "ce0369f996712c465b92865d5d6aef770cd5a932",
        "37702fb5c502d5451390ae0264a206ae6634a7d3",
        "05247a142c90969dbd1c238d6a3aa687d53f424c",
        "bdb1b5045cfbc7c893e6e6ab9167ced741d89e73",
        "3ead1433625ceb447ec3a031302ed6023685fa74",
        "298b209550a94825513cd5c41b325256cca46f86",
      ],
    },
  },
  {
    date: "2026-12-16",
    kind: "improved",
    title: "Plan a client offer while the app is offline",
    summary: "The homepage and specialist playbooks now point visitors to the free Client Workflow Blueprint while sign-in and new workspaces are unavailable.",
    details: [
      "Use the package and onboarding examples in a specialist playbook to plan your offer, first deliverable, and approvals in the browser.",
    ],
    source: {
      repository: "website",
      commits: ["828765074d7883843396ac34204c7c91dbc8a71a"],
    },
  },
  {
    date: "2026-12-14",
    kind: "improved",
    title: "Reopen a client blueprint and stress-test its scope",
    summary: "Bring a saved blueprint back into the editor and check how the engagement will handle common setbacks.",
    details: [
      "Paste an earlier JSON export to restore the engagement fields and regenerate the plan in your browser.",
      "Prepare rules for late feedback, an unavailable approver, and requests outside the agreed scope.",
    ],
    source: {
      repository: "website",
      commits: ["676235387777d874d44f1c60a35785a69343d8b3"],
    },
  },
  {
    date: "2026-12-13",
    kind: "new",
    title: "A client workflow blueprint that connects the whole engagement",
    summary:
      "A new private browser tool turns one client outcome into a practical operating system instead of another disconnected template.",
    details: [
      "Connect the promise, scope boundary, kickoff inputs, delivery rhythm, decision gates, evidence, and continuation rule in one portable blueprint.",
      "Adapt the result across consulting, creative, technical, growth, and operational work, with project and recurring engagement models.",
      "Copy, download, print, or export a versioned agent-ready JSON blueprint without creating an account or submitting client information to Retainr.",
    ],
    source: {
      repository: "website",
      commits: [
        "8a06083c6da5122a9a5a631a980e571673d0f7cf",
        "3109c5caf617581ce26b8c1d88119beaff2e8a5f",
      ],
    },
  },
  {
    date: "2026-12-13",
    kind: "new",
    title: "A permanent Freelancer Desk and release feed",
    summary:
      "Retainr now gives its practical client scripts a dedicated, shareable home and makes verified updates easier to follow.",
    details: [
      "Open a permanent no-signup page for pricing, kickoff, and retainer conversations instead of finding the scripts through the app status page.",
      "Share a direct link to the exact client conversation, with clearer guidance about adapting the promise and recording the final agreement.",
      "Follow the changelog through a new RSS feed without relying on a social network or repeated site visits.",
    ],
    source: {
      repository: "website",
      commits: ["8973a58541fd0338478e1022ad26d415ecb2f6e1"],
    },
  },
  {
    date: "2026-12-12",
    kind: "new",
    title: "Useful client tools while the app is unavailable",
    summary:
      "Retainr now keeps practical freelancer resources available while sign-in and new workspaces are temporarily offline.",
    details: [
      "Use the Freelancer Desk to price work, start a client, or propose a monthly retainer with a ready-to-adapt script.",
      "Copy a script or share a direct link to the exact conversation you need.",
      "A dedicated status page explains the interruption, while free tools remain available without an account.",
    ],
    source: {
      repository: "website",
      commits: ["e1a1712115db1b1336216d5c3554958c6a97e3a9"],
    },
  },
  {
    date: "2026-09-04",
    kind: "improved",
    title: "A calmer, more accessible homepage",
    summary:
      "The rotating homepage message now gives every visitor control over the movement without losing the product context.",
    details: [
      "Pause or resume the message rotation at any time.",
      "Reduced-motion preferences keep the message static.",
      "Screen readers receive one stable description instead of repeated announcements.",
    ],
    source: {
      repository: "website",
      commits: ["b985f9529442c1864f7d0137683cf4e4404118cf"],
    },
  },
  {
    date: "2026-09-03",
    kind: "improved",
    title: "A clearer first look at what Retainr does",
    summary:
      "The homepage now moves through the core Retainr outcomes, from packaging expertise to keeping successful client work recurring.",
    details: [
      "The opening message explains the full client revenue journey more quickly.",
      "The layout keeps its shape while each outcome changes, so the page stays easy to read.",
    ],
    source: {
      repository: "website",
      commits: ["5a6c07a59253c0470e443be727e6acda8bd30ed5"],
    },
  },
  {
    date: "2026-08-30",
    kind: "new",
    title: "Free tools for practical client work",
    summary:
      "A new free tools area gives independent experts useful resources without requiring an account, email address, or paid export.",
    details: [
      "Build a reusable client onboarding checklist in the browser.",
      "Edit and export images locally without uploading them to Retainr.",
      "Use the freelance skills workbook to shape and validate a clearer offer.",
    ],
    source: {
      repository: "website",
      commits: [
        "44865466e5cb87bf2486605773010525b60bef23",
        "8515bdabdb7d478447c925abe18cc8b70a868128",
        "50bdf0080a91ea3fd29fdf673d8dcf6747c12738",
      ],
    },
  },
  {
    date: "2026-08-29",
    kind: "fixed",
    title: "More reliable mobile orders and sessions",
    summary:
      "The Retainr mobile app now handles returning sessions and client order actions more reliably.",
    details: [
      "Order details and action links behave consistently across supported devices.",
      "Stored sessions recover more safely when authentication data changes.",
      "Additional release checks cover links, storage, workspace access, and ordering.",
    ],
  },
  {
    date: "2026-08-14",
    kind: "improved",
    title: "Stronger mobile delivery and support",
    summary:
      "Mobile order, dashboard, and support flows now stay useful through more real-world connection and upload problems.",
    details: [
      "The mobile dashboard keeps available information visible during partial API failures.",
      "Support messages recover more cleanly when an attachment upload fails.",
      "Native order screens now match current service options and field values more closely.",
    ],
  },
  {
    date: "2026-08-08",
    kind: "improved",
    title: "Sharing real Retainr milestones is simpler",
    summary:
      "Workspace milestones now have clearer, more resilient sharing paths for people who choose to share a genuine result.",
    details: [
      "LinkedIn sharing stays available when clipboard access is blocked.",
      "Milestone captions carry useful context instead of generic promotional copy.",
      "The ambassador path focuses on optional, earned sharing rather than paid-outcome claims.",
    ],
  },
  {
    date: "2026-08-04",
    kind: "new",
    title: "Every Retainr feature is free forever",
    summary:
      "Retainr no longer has platform subscriptions, seat fees, feature tiers, or a Retainr transaction fee.",
    details: [
      "Existing workspaces keep access without choosing a paid plan.",
      "Team members, clients, packages, and core product capabilities are not limited by a Retainr tier.",
      "Connected payment providers may still charge their own processing fees.",
    ],
  },
];
