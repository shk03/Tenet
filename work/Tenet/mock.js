// Frozen synthetic benchmark. Only text fields are sent to the model.
const mockLessons=[
 {
  "id": "L001",
  "group": "Direct",
  "expected": "Personal growth",
  "topic": "habits",
  "title": "Tie a new habit to an existing one.",
  "principle": "",
  "notes": "",
  "baseline": "Personal growth"
 },
 {
  "id": "L002",
  "group": "Direct",
  "expected": "Personal growth",
  "topic": "learning",
  "title": "Test yourself after each chapter you read.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L003",
  "group": "Direct",
  "expected": "Personal growth",
  "topic": "mindset",
  "title": "Perfection is an excuse to delay starting.",
  "principle": "",
  "notes": "",
  "baseline": "Personal growth"
 },
 {
  "id": "L004",
  "group": "Direct",
  "expected": "Personal growth",
  "topic": "reflection",
  "title": "A weekly journal keeps my blind spots visible.",
  "principle": "",
  "notes": "",
  "baseline": "Personal growth"
 },
 {
  "id": "L005",
  "group": "Direct",
  "expected": "Personal growth",
  "topic": "learning",
  "title": "Practice a skill in short daily sessions.",
  "principle": "",
  "notes": "",
  "baseline": "Personal growth"
 },
 {
  "id": "L006",
  "group": "Implicit",
  "expected": "Personal growth",
  "topic": "mindset",
  "title": "A clumsy first attempt beats a pristine blank page.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L007",
  "group": "Implicit",
  "expected": "Personal growth",
  "topic": "learning",
  "title": "If I can explain it to a ten-year-old, I finally understand it.",
  "principle": "",
  "notes": "",
  "baseline": "Relationships"
 },
 {
  "id": "L008",
  "group": "Implicit",
  "expected": "Personal growth",
  "topic": "habits",
  "title": "Leave the guitar out of its case.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L009",
  "group": "Implicit",
  "expected": "Personal growth",
  "topic": "reflection",
  "title": "Notice what I envy. It points to what I want.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L010",
  "group": "Implicit",
  "expected": "Personal growth",
  "topic": "habits",
  "title": "Never miss twice.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L011",
  "group": "Expanded",
  "expected": "Personal growth",
  "topic": "learning",
  "title": "Close the book",
  "principle": "Recall the argument from memory before rereading it.",
  "notes": "My highlights looked familiar but I couldn't reconstruct the main idea.",
  "baseline": "Personal growth"
 },
 {
  "id": "L012",
  "group": "Expanded",
  "expected": "Personal growth",
  "topic": "reflection",
  "title": "The Sunday page",
  "principle": "Write down one thing I would do differently each week.",
  "notes": "I kept repeating the same pattern for months before I saw it.",
  "baseline": "Inbox"
 },
 {
  "id": "L013",
  "group": "Expanded",
  "expected": "Personal growth",
  "topic": "mindset",
  "title": "Begin badly",
  "principle": "Give yourself permission to be a beginner.",
  "notes": "I almost quit pottery because my first bowl was lopsided.",
  "baseline": "Inbox"
 },
 {
  "id": "L014",
  "group": "Expanded",
  "expected": "Personal growth",
  "topic": "habits",
  "title": "After the kettle boils",
  "principle": "Attach the new routine to something that happens anyway.",
  "notes": "I now do five minutes of Italian while the tea steeps.",
  "baseline": "Personal growth"
 },
 {
  "id": "L015",
  "group": "Expanded",
  "expected": "Personal growth",
  "topic": "mindset",
  "title": "A useful failure",
  "principle": "Ask what a mistake can teach me before blaming myself.",
  "notes": "I missed a goal and spent a week questioning my ability.",
  "baseline": "Personal growth"
 },
 {
  "id": "L016",
  "group": "Competing",
  "expected": "Personal growth",
  "topic": "mindset",
  "title": "My manager's criticism isn't my identity. Separate my worth from my output.",
  "principle": "",
  "notes": "",
  "baseline": "Work"
 },
 {
  "id": "L017",
  "group": "Competing",
  "expected": "Personal growth",
  "topic": "habits",
  "title": "Don't shop for better equipment until I've shown up ten times.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L018",
  "group": "Competing",
  "expected": "Personal growth",
  "topic": "learning",
  "title": "Skip the expensive course until I've tried teaching myself the basics.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L019",
  "group": "Competing",
  "expected": "Personal growth",
  "topic": "reflection",
  "title": "What an argument taught me",
  "principle": "I need to notice my own triggers before I can change them.",
  "notes": "I wrote down the exact moment my mood shifted.",
  "baseline": "Relationships"
 },
 {
  "id": "L020",
  "group": "Competing",
  "expected": "Personal growth",
  "topic": "habits",
  "title": "Keep the streak alive on business trips with a two-minute version.",
  "principle": "",
  "notes": "",
  "baseline": "Work"
 },
 {
  "id": "L021",
  "group": "Direct",
  "expected": "Work",
  "topic": "teamwork",
  "title": "End every meeting with a named owner.",
  "principle": "",
  "notes": "",
  "baseline": "Work"
 },
 {
  "id": "L022",
  "group": "Direct",
  "expected": "Work",
  "topic": "focus",
  "title": "Mute email notifications during focused work.",
  "principle": "",
  "notes": "",
  "baseline": "Work"
 },
 {
  "id": "L023",
  "group": "Direct",
  "expected": "Work",
  "topic": "career",
  "title": "Negotiate the scope of a job before accepting it.",
  "principle": "",
  "notes": "",
  "baseline": "Work"
 },
 {
  "id": "L024",
  "group": "Direct",
  "expected": "Work",
  "topic": "planning",
  "title": "Build a buffer into every project deadline.",
  "principle": "",
  "notes": "",
  "baseline": "Work"
 },
 {
  "id": "L025",
  "group": "Direct",
  "expected": "Work",
  "topic": "teamwork",
  "title": "Delegate outcomes, not instructions.",
  "principle": "",
  "notes": "",
  "baseline": "Work"
 },
 {
  "id": "L026",
  "group": "Implicit",
  "expected": "Work",
  "topic": "teamwork",
  "title": "If nobody owns the handoff, it will fall through the cracks.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L027",
  "group": "Implicit",
  "expected": "Work",
  "topic": "focus",
  "title": "Keep the first hour free of Slack.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L028",
  "group": "Implicit",
  "expected": "Work",
  "topic": "planning",
  "title": "Estimate in days, then double it before quoting the delivery date.",
  "principle": "",
  "notes": "",
  "baseline": "Money"
 },
 {
  "id": "L029",
  "group": "Implicit",
  "expected": "Work",
  "topic": "career",
  "title": "Bring a portfolio of results to the annual review.",
  "principle": "",
  "notes": "",
  "baseline": "Money"
 },
 {
  "id": "L030",
  "group": "Implicit",
  "expected": "Work",
  "topic": "teamwork",
  "title": "A one-page brief beats another hour around the table.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L031",
  "group": "Expanded",
  "expected": "Work",
  "topic": "teamwork",
  "title": "Write it down",
  "principle": "Document every technical handoff.",
  "notes": "When our colleague was out, no one could deploy the release.",
  "baseline": "Work"
 },
 {
  "id": "L032",
  "group": "Expanded",
  "expected": "Work",
  "topic": "planning",
  "title": "Two dates",
  "principle": "Set an internal deadline before the one I promise the client.",
  "notes": "Last month's delivery left no time for testing.",
  "baseline": "Work"
 },
 {
  "id": "L033",
  "group": "Expanded",
  "expected": "Work",
  "topic": "focus",
  "title": "One window",
  "principle": "Close unrelated tabs while coding.",
  "notes": "I kept switching applications instead of finishing the feature.",
  "baseline": "Inbox"
 },
 {
  "id": "L034",
  "group": "Expanded",
  "expected": "Work",
  "topic": "career",
  "title": "Keep receipts",
  "principle": "Log my professional wins as they happen.",
  "notes": "Before my promotion interview I struggled to remember what I'd accomplished.",
  "baseline": "Work"
 },
 {
  "id": "L035",
  "group": "Expanded",
  "expected": "Work",
  "topic": "teamwork",
  "title": "Show the rough version",
  "principle": "Get feedback from the team before polishing the proposal.",
  "notes": "I spent three days on a draft only to find the brief had changed.",
  "baseline": "Work"
 },
 {
  "id": "L036",
  "group": "Competing",
  "expected": "Work",
  "topic": "teamwork",
  "title": "A friendly office still needs clear responsibilities.",
  "principle": "",
  "notes": "",
  "baseline": "Work"
 },
 {
  "id": "L037",
  "group": "Competing",
  "expected": "Work",
  "topic": "career",
  "title": "A higher salary won't fix a role with no room to grow.",
  "principle": "",
  "notes": "",
  "baseline": "Work"
 },
 {
  "id": "L038",
  "group": "Competing",
  "expected": "Work",
  "topic": "planning",
  "title": "Protect the launch date by cutting features before cutting sleep.",
  "principle": "",
  "notes": "",
  "baseline": "Health"
 },
 {
  "id": "L039",
  "group": "Competing",
  "expected": "Work",
  "topic": "teamwork",
  "title": "A tense conversation with a client needs a written recap.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L040",
  "group": "Competing",
  "expected": "Work",
  "topic": "focus",
  "title": "Meditation helps, but disabling my team's chat alerts is how I get deep work done.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L041",
  "group": "Direct",
  "expected": "Relationships",
  "topic": "listening",
  "title": "Listen to understand before offering advice.",
  "principle": "",
  "notes": "",
  "baseline": "Relationships"
 },
 {
  "id": "L042",
  "group": "Direct",
  "expected": "Relationships",
  "topic": "family",
  "title": "Give each child a little undivided attention.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L043",
  "group": "Direct",
  "expected": "Relationships",
  "topic": "communication",
  "title": "Apologize for the impact before explaining the intent.",
  "principle": "",
  "notes": "",
  "baseline": "Relationships"
 },
 {
  "id": "L044",
  "group": "Direct",
  "expected": "Relationships",
  "topic": "friendship",
  "title": "Friendship requires initiating plans too.",
  "principle": "",
  "notes": "",
  "baseline": "Relationships"
 },
 {
  "id": "L045",
  "group": "Direct",
  "expected": "Relationships",
  "topic": "communication",
  "title": "Bring up a conflict before resentment builds.",
  "principle": "",
  "notes": "",
  "baseline": "Relationships"
 },
 {
  "id": "L046",
  "group": "Implicit",
  "expected": "Relationships",
  "topic": "listening",
  "title": "Let them finish the sentence.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L047",
  "group": "Implicit",
  "expected": "Relationships",
  "topic": "communication",
  "title": "Say the uncomfortable thing while it is still small.",
  "principle": "",
  "notes": "",
  "baseline": "Health"
 },
 {
  "id": "L048",
  "group": "Implicit",
  "expected": "Relationships",
  "topic": "friendship",
  "title": "Check in again a week after the funeral.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L049",
  "group": "Implicit",
  "expected": "Relationships",
  "topic": "family",
  "title": "Put the phone away when my daughter walks in.",
  "principle": "",
  "notes": "",
  "baseline": "Relationships"
 },
 {
  "id": "L050",
  "group": "Implicit",
  "expected": "Relationships",
  "topic": "communication",
  "title": "Replace “you always” with a specific example.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L051",
  "group": "Expanded",
  "expected": "Relationships",
  "topic": "listening",
  "title": "Ask one more question",
  "principle": "When someone opens up, listen before trying to fix things.",
  "notes": "My sister felt dismissed when I immediately suggested solutions.",
  "baseline": "Relationships"
 },
 {
  "id": "L052",
  "group": "Expanded",
  "expected": "Relationships",
  "topic": "family",
  "title": "Just the two of us",
  "principle": "Make regular time for my partner away from the kids.",
  "notes": "We had become experts at logistics and strangers to each other.",
  "baseline": "Relationships"
 },
 {
  "id": "L053",
  "group": "Expanded",
  "expected": "Relationships",
  "topic": "communication",
  "title": "No mind reading",
  "principle": "Tell people clearly what I need.",
  "notes": "I was frustrated that my roommate hadn't picked up on a hint.",
  "baseline": "Personal growth"
 },
 {
  "id": "L054",
  "group": "Expanded",
  "expected": "Relationships",
  "topic": "friendship",
  "title": "Start the thread",
  "principle": "Don't wait for friends to reach out every time.",
  "notes": "The group went quiet when nobody wanted to be the organizer.",
  "baseline": "Relationships"
 },
 {
  "id": "L055",
  "group": "Expanded",
  "expected": "Relationships",
  "topic": "communication",
  "title": "Take a pause",
  "principle": "During an argument, agree on when we'll resume the conversation.",
  "notes": "Walking out without saying when I'd return made it worse.",
  "baseline": "Relationships"
 },
 {
  "id": "L056",
  "group": "Competing",
  "expected": "Relationships",
  "topic": "communication",
  "title": "A disagreement about money calls for curiosity before blame.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L057",
  "group": "Competing",
  "expected": "Relationships",
  "topic": "family",
  "title": "Don't let a work deadline become an excuse to miss my son's birthday.",
  "principle": "",
  "notes": "",
  "baseline": "Work"
 },
 {
  "id": "L058",
  "group": "Competing",
  "expected": "Relationships",
  "topic": "listening",
  "title": "When my partner talks about stress, ask if they want me to listen or help.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L059",
  "group": "Competing",
  "expected": "Relationships",
  "topic": "friendship",
  "title": "Paying for dinner is no substitute for showing up for a friend.",
  "principle": "",
  "notes": "",
  "baseline": "Relationships"
 },
 {
  "id": "L060",
  "group": "Competing",
  "expected": "Relationships",
  "topic": "communication",
  "title": "After a bad night's sleep, postpone the argument until we're both calmer.",
  "principle": "",
  "notes": "",
  "baseline": "Health"
 },
 {
  "id": "L061",
  "group": "Direct",
  "expected": "Health",
  "topic": "rest",
  "title": "Keep a consistent bedtime even on weekends.",
  "principle": "",
  "notes": "",
  "baseline": "Health"
 },
 {
  "id": "L062",
  "group": "Direct",
  "expected": "Health",
  "topic": "exercise",
  "title": "Warm up before lifting weights at the gym.",
  "principle": "",
  "notes": "",
  "baseline": "Health"
 },
 {
  "id": "L063",
  "group": "Direct",
  "expected": "Health",
  "topic": "nutrition",
  "title": "Drink water with every meal.",
  "principle": "",
  "notes": "",
  "baseline": "Health"
 },
 {
  "id": "L064",
  "group": "Direct",
  "expected": "Health",
  "topic": "wellbeing",
  "title": "Recognize early signs of burnout.",
  "principle": "",
  "notes": "",
  "baseline": "Health"
 },
 {
  "id": "L065",
  "group": "Direct",
  "expected": "Health",
  "topic": "exercise",
  "title": "Schedule recovery days between hard workouts.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L066",
  "group": "Implicit",
  "expected": "Health",
  "topic": "rest",
  "title": "Leave my phone outside the bedroom.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L067",
  "group": "Implicit",
  "expected": "Health",
  "topic": "nutrition",
  "title": "Never walk into the supermarket hungry.",
  "principle": "",
  "notes": "",
  "baseline": "Health"
 },
 {
  "id": "L068",
  "group": "Implicit",
  "expected": "Health",
  "topic": "exercise",
  "title": "Take the stairs instead of the elevator.",
  "principle": "",
  "notes": "",
  "baseline": "Health"
 },
 {
  "id": "L069",
  "group": "Implicit",
  "expected": "Health",
  "topic": "wellbeing",
  "title": "Unclench my jaw and slow my breathing when I feel overwhelmed.",
  "principle": "",
  "notes": "",
  "baseline": "Health"
 },
 {
  "id": "L070",
  "group": "Implicit",
  "expected": "Health",
  "topic": "rest",
  "title": "I function better after eight hours under the covers.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L071",
  "group": "Expanded",
  "expected": "Health",
  "topic": "nutrition",
  "title": "Pack lunch",
  "principle": "Prepare balanced meals before the week gets busy.",
  "notes": "I ended up eating vending machine snacks on three afternoons.",
  "baseline": "Health"
 },
 {
  "id": "L072",
  "group": "Expanded",
  "expected": "Health",
  "topic": "rest",
  "title": "The afternoon cutoff",
  "principle": "Avoid caffeine after lunch if I want to sleep well.",
  "notes": "I was still wide awake at midnight.",
  "baseline": "Health"
 },
 {
  "id": "L073",
  "group": "Expanded",
  "expected": "Health",
  "topic": "exercise",
  "title": "Slow miles",
  "principle": "Increase my running distance gradually.",
  "notes": "I pushed too hard and my knees hurt for days.",
  "baseline": "Health"
 },
 {
  "id": "L074",
  "group": "Expanded",
  "expected": "Health",
  "topic": "wellbeing",
  "title": "Notice the warning signs",
  "principle": "Respond to rising anxiety before it gets overwhelming.",
  "notes": "I started tracking how often I was holding my breath.",
  "baseline": "Health"
 },
 {
  "id": "L075",
  "group": "Expanded",
  "expected": "Health",
  "topic": "rest",
  "title": "A quiet landing",
  "principle": "Allow time to wind down before bed.",
  "notes": "Late scrolling turned into an hour of lost sleep.",
  "baseline": "Health"
 },
 {
  "id": "L076",
  "group": "Competing",
  "expected": "Health",
  "topic": "rest",
  "title": "Skip the last email and get a full night's sleep.",
  "principle": "",
  "notes": "",
  "baseline": "Health"
 },
 {
  "id": "L077",
  "group": "Competing",
  "expected": "Health",
  "topic": "exercise",
  "title": "Put workouts on the calendar like client meetings.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L078",
  "group": "Competing",
  "expected": "Health",
  "topic": "wellbeing",
  "title": "A promotion is too expensive if it costs my mental health.",
  "principle": "",
  "notes": "",
  "baseline": "Health"
 },
 {
  "id": "L079",
  "group": "Competing",
  "expected": "Health",
  "topic": "nutrition",
  "title": "Avoid skipping meals to meet a deadline.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L080",
  "group": "Competing",
  "expected": "Health",
  "topic": "wellbeing",
  "title": "Set boundaries with family when the stress becomes physical.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L081",
  "group": "Direct",
  "expected": "Decisions",
  "topic": "judgment",
  "title": "Look for evidence against my first conclusion.",
  "principle": "",
  "notes": "",
  "baseline": "Decisions"
 },
 {
  "id": "L082",
  "group": "Direct",
  "expected": "Decisions",
  "topic": "experiments",
  "title": "Run a small experiment before committing.",
  "principle": "",
  "notes": "",
  "baseline": "Decisions"
 },
 {
  "id": "L083",
  "group": "Direct",
  "expected": "Decisions",
  "topic": "risk",
  "title": "Consider the downside risk before the upside.",
  "principle": "",
  "notes": "",
  "baseline": "Decisions"
 },
 {
  "id": "L084",
  "group": "Direct",
  "expected": "Decisions",
  "topic": "judgment",
  "title": "Separate assumptions from verified facts.",
  "principle": "",
  "notes": "",
  "baseline": "Decisions"
 },
 {
  "id": "L085",
  "group": "Direct",
  "expected": "Decisions",
  "topic": "risk",
  "title": "Think in probabilities instead of certainties.",
  "principle": "",
  "notes": "",
  "baseline": "Decisions"
 },
 {
  "id": "L086",
  "group": "Implicit",
  "expected": "Decisions",
  "topic": "judgment",
  "title": "Ask what would change my mind.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L087",
  "group": "Implicit",
  "expected": "Decisions",
  "topic": "experiments",
  "title": "Try it for a weekend before saying yes for a year.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L088",
  "group": "Implicit",
  "expected": "Decisions",
  "topic": "judgment",
  "title": "A loud consensus can still be wrong.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L089",
  "group": "Implicit",
  "expected": "Decisions",
  "topic": "risk",
  "title": "Imagine the worst plausible outcome and whether I could live with it.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L090",
  "group": "Implicit",
  "expected": "Decisions",
  "topic": "judgment",
  "title": "Ignore how far I've already come when choosing whether to continue.",
  "principle": "",
  "notes": "",
  "baseline": "Decisions"
 },
 {
  "id": "L091",
  "group": "Expanded",
  "expected": "Decisions",
  "topic": "risk",
  "title": "The exit door",
  "principle": "Prefer an option that I can reverse when uncertainty is high.",
  "notes": "I got locked into a path before I understood the consequences.",
  "baseline": "Decisions"
 },
 {
  "id": "L092",
  "group": "Expanded",
  "expected": "Decisions",
  "topic": "judgment",
  "title": "Before I say yes",
  "principle": "Write down three reasons my preferred choice might be wrong.",
  "notes": "I only looked for arguments in its favor.",
  "baseline": "Decisions"
 },
 {
  "id": "L093",
  "group": "Expanded",
  "expected": "Decisions",
  "topic": "experiments",
  "title": "A smaller bet",
  "principle": "Test the assumption on a tiny scale first.",
  "notes": "The pilot revealed a flaw that a bigger rollout would have amplified.",
  "baseline": "Decisions"
 },
 {
  "id": "L094",
  "group": "Expanded",
  "expected": "Decisions",
  "topic": "judgment",
  "title": "Check the denominator",
  "principle": "Find out how often this happens in the general population.",
  "notes": "One vivid anecdote distorted my judgment.",
  "baseline": "Decisions"
 },
 {
  "id": "L095",
  "group": "Expanded",
  "expected": "Decisions",
  "topic": "risk",
  "title": "Plan for being wrong",
  "principle": "Choose an option that still works if my forecast is off.",
  "notes": "My predictions have a much wider margin of error than I admit.",
  "baseline": "Work"
 },
 {
  "id": "L096",
  "group": "Competing",
  "expected": "Decisions",
  "topic": "judgment",
  "title": "When a friend recommends something, ask what evidence would disprove their claim.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L097",
  "group": "Competing",
  "expected": "Decisions",
  "topic": "experiments",
  "title": "Rent before buying to test whether the idea actually fits my life.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L098",
  "group": "Competing",
  "expected": "Decisions",
  "topic": "judgment",
  "title": "Don't decide whether to quit my job at the end of one bad day.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L099",
  "group": "Competing",
  "expected": "Decisions",
  "topic": "risk",
  "title": "Before a team vote, spell out the tradeoffs of each option.",
  "principle": "",
  "notes": "",
  "baseline": "Work"
 },
 {
  "id": "L100",
  "group": "Competing",
  "expected": "Decisions",
  "topic": "judgment",
  "title": "After a sleepless night, defer irreversible decisions.",
  "principle": "",
  "notes": "",
  "baseline": "Decisions"
 },
 {
  "id": "L101",
  "group": "Direct",
  "expected": "Money",
  "topic": "saving",
  "title": "Automate savings on payday.",
  "principle": "",
  "notes": "",
  "baseline": "Money"
 },
 {
  "id": "L102",
  "group": "Direct",
  "expected": "Money",
  "topic": "spending",
  "title": "Compare the total cost before buying.",
  "principle": "",
  "notes": "",
  "baseline": "Money"
 },
 {
  "id": "L103",
  "group": "Direct",
  "expected": "Money",
  "topic": "investing",
  "title": "Diversify my investments across markets.",
  "principle": "",
  "notes": "",
  "baseline": "Money"
 },
 {
  "id": "L104",
  "group": "Direct",
  "expected": "Money",
  "topic": "saving",
  "title": "Keep a separate emergency fund.",
  "principle": "",
  "notes": "",
  "baseline": "Money"
 },
 {
  "id": "L105",
  "group": "Direct",
  "expected": "Money",
  "topic": "spending",
  "title": "Review recurring subscriptions every month for unnecessary expenses.",
  "principle": "",
  "notes": "",
  "baseline": "Money"
 },
 {
  "id": "L106",
  "group": "Implicit",
  "expected": "Money",
  "topic": "spending",
  "title": "Leave the cart alone overnight.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L107",
  "group": "Implicit",
  "expected": "Money",
  "topic": "saving",
  "title": "Live on last year's paycheck after a raise.",
  "principle": "",
  "notes": "",
  "baseline": "Money"
 },
 {
  "id": "L108",
  "group": "Implicit",
  "expected": "Money",
  "topic": "investing",
  "title": "Don't put my entire nest egg into a single company.",
  "principle": "",
  "notes": "",
  "baseline": "Work"
 },
 {
  "id": "L109",
  "group": "Implicit",
  "expected": "Money",
  "topic": "spending",
  "title": "A bargain I never use is still a waste.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L110",
  "group": "Implicit",
  "expected": "Money",
  "topic": "saving",
  "title": "Set aside a little of every invoice for tax season.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L111",
  "group": "Expanded",
  "expected": "Money",
  "topic": "spending",
  "title": "The monthly leak",
  "principle": "Cancel subscriptions I no longer use.",
  "notes": "I found three forgotten charges on my bank statement.",
  "baseline": "Inbox"
 },
 {
  "id": "L112",
  "group": "Expanded",
  "expected": "Money",
  "topic": "saving",
  "title": "Pay myself first",
  "principle": "Transfer part of each paycheck into savings automatically.",
  "notes": "Waiting until the end of the month left me with nothing.",
  "baseline": "Money"
 },
 {
  "id": "L113",
  "group": "Expanded",
  "expected": "Money",
  "topic": "investing",
  "title": "The patient path",
  "principle": "Avoid selling stocks in a panic.",
  "notes": "I regretted reacting to a week of red numbers.",
  "baseline": "Money"
 },
 {
  "id": "L114",
  "group": "Expanded",
  "expected": "Money",
  "topic": "spending",
  "title": "Per use",
  "principle": "Divide the price by how often I'll actually use it.",
  "notes": "The expensive boots lasted longer than four cheap pairs.",
  "baseline": "Money"
 },
 {
  "id": "L115",
  "group": "Expanded",
  "expected": "Money",
  "topic": "saving",
  "title": "A rainy day",
  "principle": "Build a cash reserve for unexpected expenses.",
  "notes": "A sudden repair bill went straight onto my credit card.",
  "baseline": "Money"
 },
 {
  "id": "L116",
  "group": "Competing",
  "expected": "Money",
  "topic": "saving",
  "title": "Build up six months of living expenses before switching careers.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L117",
  "group": "Competing",
  "expected": "Money",
  "topic": "investing",
  "title": "Avoid buying a stock just because a trusted friend owns it.",
  "principle": "",
  "notes": "",
  "baseline": "Relationships"
 },
 {
  "id": "L118",
  "group": "Competing",
  "expected": "Money",
  "topic": "spending",
  "title": "Track the true cost of commuting before taking a new job.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L119",
  "group": "Competing",
  "expected": "Money",
  "topic": "saving",
  "title": "My partner and I need a shared budget for household bills.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L120",
  "group": "Competing",
  "expected": "Money",
  "topic": "spending",
  "title": "Buying a gym membership is a waste of money if I never go.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L121",
  "group": "Abstain",
  "expected": "Inbox",
  "topic": "-",
  "title": "The red one was better.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L122",
  "group": "Abstain",
  "expected": "Inbox",
  "topic": "-",
  "title": "Remember the second door.",
  "principle": "",
  "notes": "",
  "baseline": "Relationships"
 },
 {
  "id": "L123",
  "group": "Abstain",
  "expected": "Inbox",
  "topic": "-",
  "title": "It depends.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L124",
  "group": "Abstain",
  "expected": "Inbox",
  "topic": "-",
  "title": "Some things take longer than expected.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L125",
  "group": "Abstain",
  "expected": "Inbox",
  "topic": "-",
  "title": "Tuesday again.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L126",
  "group": "Abstain",
  "expected": "Inbox",
  "topic": "-",
  "title": "I should have asked sooner.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L127",
  "group": "Abstain",
  "expected": "Inbox",
  "topic": "-",
  "title": "Pack a universal adapter for overseas trips.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L128",
  "group": "Abstain",
  "expected": "Inbox",
  "topic": "-",
  "title": "Always carry a spare house key.",
  "principle": "",
  "notes": "",
  "baseline": "Work"
 },
 {
  "id": "L129",
  "group": "Abstain",
  "expected": "Inbox",
  "topic": "-",
  "title": "Photograph the parking spot before leaving the car.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L130",
  "group": "Abstain",
  "expected": "Inbox",
  "topic": "-",
  "title": "Test the paint on a hidden corner first.",
  "principle": "",
  "notes": "",
  "baseline": "Decisions"
 },
 {
  "id": "L131",
  "group": "Abstain",
  "expected": "Inbox",
  "topic": "-",
  "title": "Label both ends of every cable.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L132",
  "group": "Abstain",
  "expected": "Inbox",
  "topic": "-",
  "title": "A towel under the cutting board keeps it from slipping.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L133",
  "group": "Custom",
  "expected": "Travel",
  "topic": "-",
  "title": "Pack fewer clothes than I think I'll need.",
  "principle": "",
  "notes": "",
  "baseline": "Relationships"
 },
 {
  "id": "L134",
  "group": "Custom",
  "expected": "Travel",
  "topic": "-",
  "title": "Save a copy of the passport offline.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L135",
  "group": "Custom",
  "expected": "Travel",
  "topic": "-",
  "title": "Leave room for delays between connecting flights.",
  "principle": "",
  "notes": "",
  "baseline": "Relationships"
 },
 {
  "id": "L136",
  "group": "Custom",
  "expected": "Travel",
  "topic": "-",
  "title": "Travel with a carry-on whenever possible.",
  "principle": "",
  "notes": "",
  "baseline": "Travel"
 },
 {
  "id": "L137",
  "group": "Custom",
  "expected": "Travel",
  "topic": "-",
  "title": "Book the first night near the station.",
  "principle": "",
  "notes": "",
  "baseline": "Personal growth"
 },
 {
  "id": "L138",
  "group": "Custom",
  "expected": "Travel",
  "topic": "-",
  "title": "Download maps before crossing the border.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L139",
  "group": "Custom",
  "expected": "Creativity",
  "topic": "-",
  "title": "Sketch three alternatives before opening the design software.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L140",
  "group": "Custom",
  "expected": "Creativity",
  "topic": "-",
  "title": "Make space for creativity by allowing ugly first drafts.",
  "principle": "",
  "notes": "",
  "baseline": "Creativity"
 },
 {
  "id": "L141",
  "group": "Custom",
  "expected": "Creativity",
  "topic": "-",
  "title": "A good melody can survive a stripped-down arrangement.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L142",
  "group": "Custom",
  "expected": "Creativity",
  "topic": "-",
  "title": "Write the ending before revising the opening.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L143",
  "group": "Custom",
  "expected": "Creativity",
  "topic": "-",
  "title": "Limit the palette to make the painting more coherent.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L144",
  "group": "Custom",
  "expected": "Creativity",
  "topic": "-",
  "title": "Collect interesting phrases for later poems.",
  "principle": "",
  "notes": "",
  "baseline": "Personal growth"
 },
 {
  "id": "L145",
  "group": "Custom",
  "expected": "Home",
  "topic": "-",
  "title": "Put the keys in the same bowl every evening.",
  "principle": "",
  "notes": "",
  "baseline": "Health"
 },
 {
  "id": "L146",
  "group": "Custom",
  "expected": "Home",
  "topic": "-",
  "title": "Do one load of laundry before it becomes a mountain.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L147",
  "group": "Custom",
  "expected": "Home",
  "topic": "-",
  "title": "A home feels calmer with clear surfaces.",
  "principle": "",
  "notes": "",
  "baseline": "Home"
 },
 {
  "id": "L148",
  "group": "Custom",
  "expected": "Home",
  "topic": "-",
  "title": "Replace the air filter before the seasons change.",
  "principle": "",
  "notes": "",
  "baseline": "Work"
 },
 {
  "id": "L149",
  "group": "Custom",
  "expected": "Home",
  "topic": "-",
  "title": "Give every tool a permanent shelf.",
  "principle": "",
  "notes": "",
  "baseline": "Inbox"
 },
 {
  "id": "L150",
  "group": "Custom",
  "expected": "Home",
  "topic": "-",
  "title": "Clean the kitchen while the oven heats up.",
  "principle": "",
  "notes": "",
  "baseline": "Health"
 }
]
