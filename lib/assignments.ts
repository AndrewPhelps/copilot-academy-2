export interface Assignment {
  number: number;
  title: string;
  riddle: string[];
  hint?: string;
  correctAnswers: string[];
  inputLabel: string;
  buttonText: string;
  image: string;
}

export const assignments: Assignment[] = [
  {
    number: 1,
    title: "Windows Copilot",
    riddle: [
      "I'm your co-pilot online, at work or at play, On every Win 11 system, I'm just a click away.",
      "No ticket required, no fee to be paid, Just launch me from Edge — your flight plan is laid.",
      "I'll navigate answers, no need to guess, From takeoff to touchdown, I handle the stress.",
      "So, buckle up, partner, let's soar through the day, With me by your side, you're cleared all the way.",
    ],
    hint: "Hint: This free copilot is an icon found in Microsoft Edge",
    correctAnswers: [
      "windowscopilot",
      "windows copilot",
      "windowcopilot",
      "window copilot",
    ],
    inputLabel: "Enter Your Answer",
    buttonText: "Continue",
    image: "/images/assignment-1.png",
  },
  {
    number: 2,
    title: "Recall",
    riddle: [
      "When your research takes flight and your tabs go astray, And your presentation prep feels like a midair ballet—",
      "Don't worry if key info seems lost in the clouds, I'm your co-pilot, ready to help — no need to shout loud.",
      "I'll scan the skies of your digital trail, Recover what's missing, I'll never fail.",
      "What am I?",
    ],
    correctAnswers: ["recall"],
    inputLabel: "Enter Your Answer",
    buttonText: "Continue",
    image: "/images/assignment-2.png",
  },
  {
    number: 3,
    title: "M365 Copilot",
    riddle: [
      "When folks call for Copilot, they're usually paging me, To boost productivity and set their workflow free.",
      "I chart the course in Word, PowerPoint, and Excel, Even in Outlook or Teams — I navigate them well.",
      "I'm not a free flyer, but I'm worth every dime, Helping you land tasks in record time.",
      "So if your boss loves smooth flights and fast pace, I'm your cockpit companion — let's win the workplace race.",
    ],
    hint: "Hint: This Copilot is embedded across all it's apps.",
    correctAnswers: [
      "m365 copilot",
      "m365copilot",
      "msft 365 copilot",
      "msft365 copilot",
      "msft365copilot",
      "microsoft 365 copilot",
      "microsoft365 copilot",
      "microsoft365copilot",
    ],
    inputLabel: "Enter Your Answer",
    buttonText: "Continue",
    image: "/images/assignment-3.png",
  },
  {
    number: 4,
    title: "Copilot Pricing",
    riddle: [
      "I'm not the pilot, but I help you fly, Through spreadsheets and slides, I'm your AI ally.",
      "I'm built into Office, always on call, Your smart assistant for tasks big and small.",
      "But here's the twist before we land— To board this flight, you must understand: I'm not free, though worth the fare, So tell me, traveler, if you dare: How much per user, per month to fly with me there?",
    ],
    correctAnswers: ["30", "$30", "30.00", "$30.00"],
    inputLabel: "Enter a Cost",
    buttonText: "Continue",
    image: "/images/assignment-4.png",
  },
  {
    number: 5,
    title: "Click to Do",
    riddle: [
      "I'm not your captain, but I sit by your side, Turning turbulence into a smooth, guided ride.",
      "I read your reports, your meetings, your mail, Then chart out your tasks so you're set to prevail.",
      "Like a flight engineer with a keen, watchful eye, I spot what you've missed and help you reply.",
      "I boost your momentum, reduce all the drag — With smart recommendations, you're never off track.",
    ],
    correctAnswers: ["click to do", "click-to-do", "clicktodo", "click todo"],
    inputLabel: "Enter Your Answer",
    buttonText: "Continue",
    image: "/images/assignment-5.png",
  },
  {
    number: 6,
    title: "Live Translation",
    riddle: [
      "I soar through skies without a plane, yet pilots praise me all the same.",
      "I hear your words in native tone, then speak them back as not your own.",
      "In cabins high or meetings wide, I bridge the gap where tongues divide.",
      "No passport needed, no delay — I make your meeting clear as day.",
      "What am I?",
    ],
    correctAnswers: ["live translation", "livetranslation"],
    inputLabel: "Enter Your Answer",
    buttonText: "Complete Mission",
    image: "/images/assignment-6.png",
  },
];
