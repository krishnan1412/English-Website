// src/data/words.js
// Sample content bank. Add more entries here to grow the curriculum.
// Each word has a fill-in-the-blank exercise. Adding a new exercise "type"
// later (e.g. "build-sentence") just means handling it inside SentenceExercise.js

const words = [
  {
    id: "awesome",
    word: "Awesome",
    pronunciation: "/ˈɔː.səm/",
    partOfSpeech: "adjective",
    meaning: "Extremely impressive, great, or excellent. Used very casually in American English to react to almost anything good.",
    examples: [
      "That new restaurant downtown is awesome!",
      "Thanks for the help, you're awesome.",
      "We had an awesome time at the beach."
    ],
    exercise: {
      type: "fill-blank",
      sentence: "This pizza is ___! Can we order it again next week?",
      answer: "awesome",
      options: ["awesome", "boring", "tiny"]
    }
  },
  {
    id: "hang-out",
    word: "Hang out",
    pronunciation: "/hæŋ aʊt/",
    partOfSpeech: "phrasal verb",
    meaning: "To spend relaxed, informal time with someone, often without a specific plan.",
    examples: [
      "Do you want to hang out after school?",
      "We just hung out at my place and watched movies.",
      "I love hanging out with my cousins during the summer."
    ],
    exercise: {
      type: "fill-blank",
      sentence: "Let's ___ at the park this weekend, just to relax.",
      answer: "hang out",
      options: ["hang out", "wake up", "give up"]
    }
  },
  {
    id: "couch-potato",
    word: "Couch potato",
    pronunciation: "/kaʊtʃ pəˈteɪ.toʊ/",
    partOfSpeech: "noun",
    meaning: "A person who spends a lot of time sitting and watching TV instead of being active.",
    examples: [
      "On rainy days, I become a total couch potato.",
      "He's a couch potato on weekends, but he runs every morning.",
      "Don't be a couch potato, come for a walk with us!"
    ],
    exercise: {
      type: "fill-blank",
      sentence: "My brother is such a ___, he hasn't left the sofa all day.",
      answer: "couch potato",
      options: ["couch potato", "early bird", "night owl"]
    }
  },
  {
    id: "piece-of-cake",
    word: "Piece of cake",
    pronunciation: "/piːs əv keɪk/",
    partOfSpeech: "idiom",
    meaning: "Something that is very easy to do.",
    examples: [
      "Don't worry, the test was a piece of cake.",
      "Fixing the bike was a piece of cake for him.",
      "Learning the new software was a piece of cake once I tried it."
    ],
    exercise: {
      type: "fill-blank",
      sentence: "The interview was so easy, it was a ___.",
      answer: "piece of cake",
      options: ["piece of cake", "waste of time", "matter of fact"]
    }
  },
  {
    id: "yall",
    word: "Y'all",
    pronunciation: "/jɒl/",
    partOfSpeech: "pronoun (informal, common in the Southern US)",
    meaning: "A contraction of 'you all', used to address a group of people.",
    examples: [
      "Y'all want some lemonade?",
      "Are y'all coming to the cookout this weekend?",
      "Thanks for visiting, y'all!"
    ],
    exercise: {
      type: "fill-blank",
      sentence: "Hey, ___ ready to head to the game?",
      answer: "y'all",
      options: ["y'all", "myself", "itself"]
    }
  },
  {
    id: "break-a-leg",
    word: "Break a leg",
    pronunciation: "/breɪk ə lɛɡ/",
    partOfSpeech: "idiom",
    meaning: "A way of wishing someone good luck, especially before a performance.",
    examples: [
      "You've got the audition today — break a leg!",
      "Break a leg out there tonight, the audience is going to love you.",
      "She told the actors to break a leg before the show started."
    ],
    exercise: {
      type: "fill-blank",
      sentence: "Before the big game, his coach said, '___, you've got this!'",
      answer: "break a leg",
      options: ["break a leg", "catch a cold", "miss the bus"]
    }
  }
];

export default words;
