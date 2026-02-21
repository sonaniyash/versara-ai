export const QUESTION_SETS = [
  {
    id: "set-1",
    title: "Practice Test 1",
    description: "Complete CELPIP speaking practice with advice, experiences, scene descriptions, predictions, comparisons, difficult situations, opinions, and unusual situations.",
    icon: "📝",
    color: "#06b6d4",
    modules: [
      {
        id: 1,
        title: "Giving Advice",
        description: "Give your friend advice on a personal choice.",
        prepTime: 30,
        speakTime: 90,
        question:
          "Your friend wants to rent a movie tonight. Give your friend advice about which movie to rent and explain why it is a good movie.",
        tips: [
          "Use modal verbs: should, could, might",
          "Give specific movie details (genre, plot, actors)",
          "Explain why your friend would enjoy it",
        ],
      },
      {
        id: 2,
        title: "Talking About a Personal Experience",
        description: "Share a memorable experience with an animal.",
        prepTime: 30,
        speakTime: 60,
        question:
          "Talk about a time when you interacted with an animal. Maybe you can talk about a family pet, a farm or zoo animal, or an animal in the wild. What kind of animal was it, what happened, and why do you remember the experience?",
        tips: [
          "Use past tense consistently",
          "Include specific details about the animal",
          "Explain why the experience was memorable",
        ],
      },
      {
        id: 3,
        title: "Describing a Scene",
        description: "Describe what is happening in the scene shown.",
        prepTime: 30,
        speakTime: 60,
        question:
          "Look at the image and describe what you see. What is happening in the scene? Who are the people and what are they doing? Describe as many details as possible.",
        image: "/images/set1/1_3_4.png",
        tips: [
          "Use present continuous tense",
          "Describe people, actions, and surroundings",
          "Include details about location and mood",
        ],
      },
      {
        id: 4,
        title: "Making Predictions",
        description: "Predict what will happen next in the scene.",
        prepTime: 30,
        speakTime: 60,
        question:
          "Based on the same scene from the previous task, predict what will happen next. What changes do you expect to see? What will the people do? How might the situation develop?",
        image: "/images/set1/1_3_4.png",
        tips: [
          "Use future tense: will, is going to",
          "Make logical predictions based on the scene",
          "Consider multiple possible outcomes",
        ],
      },
      {
        id: 5,
        title: "Comparing and Persuading",
        description: "Compare summer camp options and persuade.",
        prepTime: 60,
        speakTime: 60,
        question:
          "Your niece has a two-week break from school, and to keep her entertained, you are looking at summer camps you could suggest to her. You find suitable options below. Choose the option you prefer and persuade your niece's mother that your choice is the better one.",
        options: [
          {
            title: "Music Camp",
            details: [
              "Teaches children basic music symbols and rhythm",
              "Offers basic lessons for guitar, flute, and piano based on preferences",
              "Practice simple songs together",
              "$150 for 10 days",
            ],
          },
          {
            title: "Track and Field Camp",
            details: [
              "Learn about healthy living and safe exercise techniques",
              "Helps children stay in shape during the holiday",
              "$20 per three-hour day, for a maximum of 8 days",
              "Choose which days you want to attend",
            ],
          },
          {
            title: "Reading and Writing Day Camp",
            details: [
              "Learn about creative writing techniques",
              "Read each other's stories and share ideas",
              "$200 for two weeks, 8 hours a day",
            ],
          },
        ],
        tips: [
          "State your choice clearly at the start",
          "Give specific reasons why your choice is best",
          "Compare advantages over the other options",
        ],
      },
      {
        id: 6,
        title: "Dealing With a Difficult Situation",
        description: "Handle a customer service conflict at work.",
        prepTime: 60,
        speakTime: 60,
        question:
          "You and Mike work in a department store, and Mike is talking to a customer who wants to return a coffeemaker he bought there. The customer doesn't have his receipt, but you remember selling him the coffeemaker the day before. Mike is refusing to refund the coffeemaker, but the customer is getting upset and just wants his money back.\n\nChoose ONE:\n\nEITHER: Explain to Mike that you sold the coffeemaker to the man the day before, and he should give a full refund.\n\nOR: Explain to the customer that the store policy is that you must have the original receipt to return an item, so he cannot get a refund for the coffeemaker.",
        tips: [
          "Pick one side and commit to it",
          "Use polite and professional language",
          "Show empathy while being firm",
        ],
      },
      {
        id: 7,
        title: "Expressing Opinions",
        description: "Share your view on government spending priorities.",
        prepTime: 30,
        speakTime: 90,
        question:
          "Do you think Canada should spend money on preserving its historical sites or spend money on scientific research and advances? Explain your reasons.",
        tips: [
          "State your opinion clearly at the start",
          "Give at least 2 supporting reasons",
          "Acknowledge the other side briefly",
        ],
      },
      {
        id: 8,
        title: "Describing an Unusual Situation",
        description: "Report an unsafe vehicle to 911.",
        prepTime: 30,
        speakTime: 60,
        question:
          "While driving, you see a car that you think is unsafe. You call 911 (you have a hands-free phone), and the police answer your call. Describe in detail what you see, and explain why you think it is unsafe.",
        image: "/images/set1/1_8.png",
        tips: [
          "Use present tense to describe what you see",
          "Be specific about location and details",
          "Explain clearly why the situation is dangerous",
        ],
      },
    ],
  },
];

export function getSetById(id) {
  return QUESTION_SETS.find((s) => s.id === id) ?? null;
}
