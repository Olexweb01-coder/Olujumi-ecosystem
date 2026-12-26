/** Every word on the website. Change the text here; the design does not need touching. */
export type World = {
  id: "tmm" | "tpc" | "wr" | "fsh" | "bi";
  path: string;
  name: string;
  title: string;
  description: string;
  alone: [string, string];
  headline: string;
  lead: string;
  facts: [string, string][];
  who: string;
  cost: string;
  cta: [string, string];
  photo: string;
  reel: { shot: string; title: string; text: string }[];
  steps: [string, string][];
  asks: [string, string][];
};

export const worlds: World[] = [
  {
    id: "wr",
    path: "/werecalibrate",
    name: "WeRecalibrate",
    title: "WeRecalibrate. Pray together every night at 9pm",
    description: "A faith community that prays together every night at 9pm Lagos time in The Builders Watch. Everyone is welcome. Keep your streak, one night at a time.",
    alone: ["Praying alone is hard to keep.", "So there are people meeting at 9 every night."],
    headline: "Commune every day.",
    lead: "The Builders Watch. A place to pray, wait and hear what God is saying. 9pm, Lagos time, every night.",
    facts: [["Every single night", "The room opens at 9pm WAT, all week."], ["A streak that keeps you honest", "Stay long enough and the day counts."], ["Never carry it by yourself", "Share a prayer request, with your name or without it."]],
    who: "Everyone",
    cost: "Free.",
    cta: ["Join the prayer", "/app#wr"],
    photo: "flame",
    reel: [
      { shot: "wr-home", title: "It counts down with you.", text: "Open the app any time of day and see how long until we pray." },
      { shot: "wr-room", title: "Stay. We are here.", text: "The prayer point changes as the night goes on. Stay long enough and today counts." },
      { shot: "wr-streak", title: "One night, then another.", text: "Your days light up on the calendar. Miss one, and you simply begin again." },
    ],
    steps: [["Join with your name", "And where we should send your reminder."], ["Come at 9pm", "Lagos time. We remind you before we start."], ["Come again tomorrow", "That is how a habit is built."]],
    asks: [["Do I have to speak or turn on a camera?", "No. Come as you are. You can listen and pray quietly."], ["What if I miss a night?", "Your count starts again, but the nights you came stay on your calendar."], ["Do I need to belong to a church?", "No. Everyone is welcome."]],
  },
  {
    id: "tmm",
    path: "/the-milliporter-maker",
    name: "The Milliporter Maker",
    title: "The Milliporter Maker. A private place to grow yourself",
    description: "Courses on self development, sales, marketing and personal branding, with one-on-one mentorship. Private, at your own speed, inside Olújùmí.",
    alone: ["Growing alone is slow.", "So there is a place to learn, and someone to guide you."],
    headline: "Grow yourself, privately.",
    lead: "Learn at your own speed. Be mentored one-on-one. No member list, no comparing, no audience.",
    facts: [["Courses you keep", "Self development, sales, marketing, branding and business."], ["A mentor who knows your name", "Real tasks, honest feedback, and calls when you need them."], ["Your own private record", "Goals, journal and certificates that only you can open."]],
    who: "Anyone",
    cost: "Free to join. You pay only for the courses you choose.",
    cta: ["Start growing", "/app#tmm"],
    photo: "grow",
    reel: [
      { shot: "tmm-home", title: "Open it and carry on.", text: "Your next lesson is waiting at the top. No searching for where you stopped." },
      { shot: "tmm-courses", title: "Buy once. Keep it.", text: "Choose one course or five. Go back to any lesson whenever you want." },
      { shot: "tmm-growth", title: "Watch yourself change.", text: "Tick off the week, write in your journal, and see where you are growing." },
      { shot: "tmm-mentor", title: "Be guided, not lectured.", text: "Your mentor gives you things to do, then talks with you about how they went." },
    ],
    steps: [["Create your account", "Your name and email are enough."], ["Pick where to start", "Take one course, or ask to be mentored."], ["Do the first small thing", "Every lesson ends with something to do that day."]],
    asks: [["Can other members see me?", "No. The Milliporter Maker has no member list and no group chat. It is only you and, if you choose, your mentor."], ["Do I have to buy a course to join?", "No. Joining is free. You pay only for a course or a session you pick."], ["Can I book a call without taking a course?", "Yes. Choose a day and time that is open and book it."]],
  },
  {
    id: "tpc",
    path: "/the-porters-clan",
    name: "The Porters Clan",
    title: "The Porters Clan. A private community for people who create",
    description: "A private community of creatives with group chat, an accountability partner and a Roundtable every two weeks. Members join with a Porter ID.",
    alone: ["Creating alone is lonely.", "So there is a clan that notices when you go quiet."],
    headline: "Never create alone.",
    lead: "Writers, filmmakers, designers, makers. People who will ask how the work is going, and mean it.",
    facts: [["One partner who checks on you", "You share your goals for the week, and so do they."], ["A Roundtable every two weeks", "One question. Ten seats. Everyone else can listen."], ["A room with a door", "Only people with a Porter ID can come in."]],
    who: "People with a Porter ID",
    cost: "Paid membership. Applications open on set dates.",
    cta: ["Become a Porter", "/app#tpc-ask"],
    photo: "clan",
    reel: [
      { shot: "tpc-home", title: "Come home to your people.", text: "Everything the clan is doing, on one screen." },
      { shot: "tpc-chat", title: "Say it while it is fresh.", text: "The group chat is where drafts get finished and bad days get shorter." },
      { shot: "tpc-partner", title: "Someone is expecting you.", text: "Your accountability partner sees your goals. That changes what you do on a Thursday." },
      { shot: "tpc-roundtable", title: "Take a seat.", text: "Pick your chair at the next Roundtable, or listen from the side." },
    ],
    steps: [["Apply while it is open", "Applications open and close on set dates."], ["Pay and get your Porter ID", "It appears as soon as payment is confirmed, and it belongs to you alone."], ["Enter with your ID", "Add your email and password once. After that, log in with either one."]],
    asks: [["I am already in the WhatsApp group. How do I get in?", "Choose Sign in, then collect your ID with the WhatsApp number the admin has for you. You do not pay again."], ["Applications are closed. What can I do?", "Join The Builder’s Incubator. It is open to people who are not Porters and lasts 90 days."], ["Can I message one person privately?", "Yes. Connect with a Porter and you can write to each other away from the group."]],
  },
  {
    id: "fsh",
    path: "/food-should-heal",
    name: "Food Should Heal",
    title: "Food Should Heal. The truth about our food, checked first",
    description: "Critics research food claims with real evidence before anything is published. Food should heal. Not harm. Not deceive. Join by request.",
    alone: ["Eating blindly is a risk.", "So there are people checking before you believe it."],
    headline: "Food should heal. Not harm. Not deceive.",
    lead: "Critics take one food claim at a time, gather evidence, question it, and only then tell the public.",
    facts: [["You choose the question", "Critics vote on what gets checked next."], ["Evidence before opinion", "Each finding is marked: supports, against, or not clear."], ["Nothing goes out unchecked", "Another Critic must question it first."]],
    who: "Members of WeRecalibrate, by request",
    cost: "Free.",
    cta: ["Become a Critic", "/app#fsh"],
    photo: "greens",
    reel: [
      { shot: "fsh-home", title: "See what is being checked.", text: "The topics in progress, and the one leading the vote." },
      { shot: "fsh-board", title: "Every claim has a place.", text: "Suggested, researching, in review, published. Nothing skips a step." },
      { shot: "fsh-topic", title: "Read the evidence yourself.", text: "A clear label shows how many findings support a claim, and how many do not." },
    ],
    steps: [["Belong to WeRecalibrate", "Food Should Heal grew out of that community."], ["Send your request", "Tell us if you would rather find facts or check them."], ["Take your first question", "Once approved, you are a Critic."]],
    asks: [["Do I need to be a scientist?", "No. Some Critics find the facts and others check them. Care and honesty matter most."], ["Is this medical advice?", "No. We share what we found about food. For your health, speak to a doctor or dietitian."], ["Can I suggest a topic?", "Yes. Every Critic can suggest one and vote for it."]],
  },
  {
    id: "bi",
    path: "/the-builders-incubator",
    name: "The Builder’s Incubator",
    title: "The Builder’s Incubator. Build and launch it in 90 days",
    description: "A room inside The Porters Clan for people who are not Porters yet. 90 days to build a product or community and launch it, for ₦60,000.",
    alone: ["Building alone rarely gets finished.", "So there are 90 days, and people building beside you."],
    headline: "Bring the idea. Leave with it launched.",
    lead: "90 days, one thing to build, and a room full of people building theirs. Test each other’s work. Join up. Launch.",
    facts: [["One brick a day", "Say what you did, lay a brick, and watch the wall go up."], ["Collaborate on real things", "Offer help, ask for help, or connect your product to theirs."], ["A launch with a crowd", "The whole Incubator hears about it on the day."]],
    who: "People who are not Porters yet",
    cost: "₦60,000 for 90 days.",
    cta: ["Join The Builder’s Incubator", "/app#bi"],
    photo: "",
    reel: [
      { shot: "bi-home", title: "Know exactly what day it is.", text: "90 days. No hiding from the calendar, and no guessing how far you have come." },
      { shot: "bi-builds", title: "See who needs what.", text: "Testers, designers, developers, first customers. Find a build you can help." },
      { shot: "bi-collab", title: "Say yes to someone.", text: "Accept an offer and a private workspace opens for the two of you." },
      { shot: "bi-launch", title: "Then let it go.", text: "Launch it, and let the other builders be the first to use it." },
    ],
    steps: [["Pay and get your Builder ID", "₦60,000 for three months."], ["Show your build", "Say what it is, who it is for and what you need."], ["Launch before day 90", "Renew if you want another round. It never renews unless you turn that on."]],
    asks: [["When do my 90 days start?", "The first time you go in, not on the day you pay."], ["What happens after 90 days?", "Your access closes unless you renew. We remind you two weeks, one week and one day before."], ["Do I have to be a Porter?", "No. It is for people who are not Porters yet. The Incubator is a room inside The Porters Clan with its own members and its own chat, so you do not see the clan’s private pages."]],
  },
];

export const dayReel = [
  { shot: "tmm-growth", at: "6:00", world: "tmm", title: "Up before the noise.", text: "Tick off the first goal of the week in The Milliporter Maker." },
  { shot: "tpc-chat", at: "8:06", world: "tpc", title: "“Read it at the Roundtable please.”", text: "The Porters are already talking about the poem you were scared to finish." },
  { shot: "bi-home", at: "13:20", world: "bi", title: "One more brick.", text: "Lunch break. Write what you built today in The Builder’s Incubator." },
  { shot: "fsh-topic", at: "17:45", world: "fsh", title: "Before you buy it, check it.", text: "Look up the claim on the packet with Food Should Heal." },
  { shot: "wr-room", at: "21:00", world: "wr", title: "The day ends here.", text: "9pm. The room opens, and WeRecalibrate prays." },
];

export const questions: [string, string][] = [
  ["What is Olújùmí?", "Olújùmí is one place that holds four communities: WeRecalibrate, The Milliporter Maker, The Porters Clan and Food Should Heal. The Builder’s Incubator lives inside The Porters Clan. You can belong to one of them or to all of them, with one app."],
  ["Do I have to join everything?", "No. Join the one you need today. The others will still be there when you want them, and you can move between them from the top of the app."],
  ["Is it free?", "The app is free. Joining WeRecalibrate, The Milliporter Maker and Food Should Heal is free. The Porters Clan is a paid membership, The Builder’s Incubator is ₦60,000 for 90 days, and courses are paid for one at a time."],
  ["How do I get the app?", "Open this website on your phone and choose Get the app. It goes on your home screen like any other app. You do not need an app store."],
  ["Does it work on iPhone?", "Yes. Open the website in Safari, tap Share, then Add to Home Screen."],
  ["I am already a member. Where do I sign in?", "Choose Sign in at the top of any page. Use your member ID or your email."],
  ["I am in the Porters WhatsApp group but I have no ID.", "Go to Sign in and choose to collect your ID. You need the WhatsApp number the admin has for you."],
  ["Can people from one community see me in another?", "No. Each community has its own members and its own conversations. The Milliporter Maker has no member list at all."],
];
