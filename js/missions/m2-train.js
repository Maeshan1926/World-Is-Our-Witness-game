// Mission data. Text here is spoken by Control and shown on screen.
export default {
  "id": "train",
  "number": 2,
  "title": "The Midnight Train to Vienna",
  "category": "missing",
  "tagline": "A famous violinist vanishes from a night train, along with a lost Mozart manuscript.",
  "recap": "Violinist Elena Varga vanished from the Paris to Vienna night train, and a lost Mozart score vanished with her.",
  "artifact": "The Salzburg Score",
  "captured": "Bruno Kaltenbach, the Signalman",
  "start": "par",
  "locations": [
    {
      "id": "par",
      "name": "Paris",
      "country": "France",
      "lat": 48.86,
      "lon": 2.35
    },
    {
      "id": "muc",
      "name": "Munich",
      "country": "Germany",
      "lat": 48.14,
      "lon": 11.58
    },
    {
      "id": "szg",
      "name": "Salzburg",
      "country": "Austria",
      "lat": 47.8,
      "lon": 13.04
    },
    {
      "id": "vie",
      "name": "Vienna",
      "country": "Austria",
      "lat": 48.21,
      "lon": 16.37
    }
  ],
  "cast": {
    "elena": {
      "name": "Elena Varga",
      "short": "Elena",
      "role": "Hungarian violinist, the missing person",
      "voice": {
        "gender": "f",
        "accent": [
          "en-GB",
          "en-IE"
        ],
        "pitch": 1.05,
        "rate": 1
      },
      "dossier": "Carrying the only copy of a lost Mozart symphony to its Vienna premiere."
    },
    "greta": {
      "name": "Greta Hofmann",
      "short": "Greta",
      "role": "Elena's assistant",
      "voice": {
        "gender": "f",
        "accent": [
          "en-AU",
          "en-GB"
        ],
        "pitch": 1.15,
        "rate": 1.1
      },
      "dossier": "Worked for Elena six years. Shared the next compartment."
    },
    "ashby": {
      "name": "Professor Julian Ashby",
      "short": "the Professor",
      "role": "British musicologist",
      "voice": {
        "gender": "m",
        "accent": [
          "en-GB"
        ],
        "pitch": 0.9,
        "rate": 0.95
      },
      "dossier": "Authenticated the score. Wants his name on the discovery."
    },
    "kessler": {
      "name": "Maestro Anton Kessler",
      "short": "the Maestro",
      "role": "Orchestra conductor",
      "voice": {
        "gender": "m",
        "accent": [
          "en-ZA",
          "en-GB"
        ],
        "pitch": 0.75,
        "rate": 0.9
      },
      "dossier": "Wanted to premiere the symphony himself. Lost the job to Elena's orchestra."
    },
    "viktor": {
      "name": "Viktor Lang",
      "short": "the conductor",
      "role": "Train conductor, twenty years on this route",
      "voice": {
        "gender": "m",
        "accent": [
          "en-US",
          "en-GB"
        ],
        "pitch": 1,
        "rate": 1
      },
      "dossier": "Checked tickets in Elena's carriage all night."
    },
    "marco": {
      "name": "Marco Bellini",
      "short": "Marco",
      "role": "Dining car waiter",
      "voice": {
        "gender": "m",
        "accent": [
          "en-AU",
          "en-IN"
        ],
        "pitch": 1.1,
        "rate": 1.15
      }
    }
  },
  "suspects": [
    "greta",
    "ashby",
    "kessler",
    "viktor"
  ],
  "briefing": [
    "Good evening, {team}. Control here. A missing-person case, and the clock is ticking.",
    "Last night, the famous violinist Elena Varga boarded the night train from Paris to Vienna. She was carrying the only copy of a lost Mozart symphony, discovered in a Paris attic. The world premiere is tomorrow night.",
    "This morning the train pulled into Vienna. Elena's compartment was empty. The score was gone. On her pillow: a small brass chameleon.",
    "Four people were in her carriage: her assistant, a professor, a rival conductor, and the train conductor. Let's find her."
  ],
  "callbacks": {
    "first": "Your first case. A missing violinist. No pressure.",
    "diamond": "You caught Felix Sorrel in Istanbul. The Chameleon has a new operative on the board. Let's catch this one too.",
    "pharaoh": "After the desert, a nice warm train. Mostly warm. Mostly a train.",
    "tokyo": "Back from Tokyo, and straight onto a night train. The glamorous life.",
    "leonardo": "You cracked the Leonardo case. Mozart should be easy. Famous last words."
  },
  "chapters": [
    {
      "title": "The Crime",
      "music": "briefing",
      "intro": "Vienna. Carriage nine. An empty compartment."
    },
    {
      "title": "The Pursuit",
      "music": "pursuit",
      "intro": "The train stopped four times overnight. Elena got off at one."
    },
    {
      "title": "The Investigation",
      "music": "investigation",
      "intro": "Back to the train. Somebody is lying."
    },
    {
      "title": "The Twist",
      "music": "tension",
      "intro": "Munich police just called. Brace yourselves."
    },
    {
      "title": "The Showdown",
      "music": "showdown",
      "intro": "Vienna. Midnight. A buyer is waiting. So is Elena."
    }
  ],
  "flow": [
    "c1",
    "c2",
    "c3",
    "c4",
    "c5",
    "c6",
    "c8",
    "c9",
    "c10",
    "c11",
    "c12",
    "c13",
    "c14"
  ],
  "challenges": {
    "c1": {
      "type": "odd_one_out",
      "chapter": 1,
      "tier": 1,
      "title": "The Empty Compartment",
      "intro": "Elena's compartment. One detail doesn't fit a kidnapping.",
      "prompt": "Which detail is the odd one out?",
      "fits": [
        {
          "label": "her passport, on the little table",
          "k": [
            "passport",
            "table"
          ]
        },
        {
          "label": "her phone, still charging",
          "k": [
            "phone",
            "charging",
            "charger"
          ]
        },
        {
          "label": "a cup of cold chamomile tea",
          "k": [
            "tea",
            "chamomile",
            "cup"
          ]
        },
        {
          "label": "her violin, safe in its case under the bunk",
          "k": [
            "violin",
            "bunk",
            "under the bunk"
          ]
        },
        {
          "label": "her reading glasses, folded on the pillow",
          "k": [
            "glasses",
            "reading glasses",
            "pillow"
          ]
        }
      ],
      "odd": [
        {
          "label": "her winter coat and boots are gone from the hook",
          "k": [
            "coat",
            "boots",
            "winter coat",
            "hook",
            "gone"
          ],
          "why": "Kidnappers don't wait while you put on your coat and boots. Elena dressed for the cold. She left on her own."
        },
        {
          "label": "her gloves, scarf, and coat are gone",
          "k": [
            "gloves",
            "scarf",
            "coat",
            "gone"
          ],
          "why": "Kidnappers don't let you wrap up warm. Elena chose to leave, and dressed for a cold night."
        }
      ],
      "hints": [
        "Think about what a kidnapper would allow, and what they wouldn't.",
        "Which detail suggests Elena had time to get ready?"
      ],
      "success": "Elena left by choice, dressed for the cold. In a hurry.",
      "evidence": {
        "id": "coat",
        "name": "Missing coat",
        "note": "Elena dressed for the cold and left on her own."
      },
      "brief": "Elena's coat and boots are gone, but her passport and phone were left behind. She left by choice, in a hurry."
    },
    "c2": {
      "type": "interrogation",
      "chapter": 1,
      "tier": 1,
      "title": "The Assistant",
      "character": "greta",
      "intro": "Greta, Elena's assistant. She hasn't stopped pacing.",
      "opener": "Please, you have to find her. Elena never misses a rehearsal. Never. Ask me anything.",
      "goal": "find out when Greta last saw Elena, and what was bothering Elena that night.",
      "topics": [
        {
          "id": "lastseen",
          "key": true,
          "k": [
            "last see",
            "last saw",
            "last time",
            "when did you see",
            "see her",
            "saw her",
            "when",
            "what time",
            "last seen"
          ],
          "say": "Half past one, just after Munich. She was awake, practising with her bow without making a sound. She does that when she's nervous.",
          "note": "Greta last saw Elena at 1:30, after Munich",
          "hint": "when Greta last saw Elena",
          "ask": "When did you last see Elena?"
        },
        {
          "id": "worried",
          "key": true,
          "k": [
            "worried",
            "bother",
            "bothering",
            "nervous",
            "scared",
            "afraid",
            "upset",
            "strange",
            "weird",
            "odd",
            "suspicious",
            "wrong",
            "concern"
          ],
          "say": "She said the conductor checked our tickets twice. Conductors don't do that. And she said his hands were too soft for a railwayman. She laughed. But she wasn't laughing.",
          "note": "Elena was suspicious of the train conductor",
          "hint": "what was bothering Elena",
          "ask": "Was Elena worried about anything?"
        },
        {
          "id": "score",
          "k": [
            "score",
            "manuscript",
            "mozart",
            "symphony",
            "music",
            "sheet"
          ],
          "say": "She kept the score in a leather case beside her pillow. She wouldn't put it in the baggage car. She didn't trust anyone with it."
        },
        {
          "id": "kessler",
          "k": [
            "kessler",
            "maestro",
            "rival",
            "orchestra conductor"
          ],
          "say": "Maestro Kessler? He was furious that Elena's orchestra got the premiere. He was in the dining car all night, complaining to anyone who would listen."
        },
        {
          "id": "ashby",
          "k": [
            "ashby",
            "professor",
            "musicologist",
            "british"
          ],
          "say": "The Professor snores. Loudly. I heard him through the wall all night. If he's a criminal, he's a very sleepy one."
        },
        {
          "id": "enemies",
          "k": [
            "enemies",
            "enemy",
            "hate",
            "who would",
            "motive",
            "want to hurt"
          ],
          "say": "Enemies? She's a violinist. The worst thing anyone ever did to her was cough during a slow movement."
        },
        {
          "id": "self",
          "k": [
            "where were you",
            "you",
            "alibi",
            "your compartment"
          ],
          "say": "I was in the next compartment, writing her schedule for Vienna. I fell asleep around two."
        },
        {
          "id": "noise",
          "k": [
            "noise",
            "hear",
            "heard",
            "sound",
            "door"
          ],
          "say": "Around three, I heard a door slide. I thought it was the conductor again."
        }
      ],
      "evasive": [
        "I don't know. I'm sorry. I just want her back.",
        "Does that help find her?",
        "I really couldn't say."
      ],
      "success": "Last seen at half past one. And Elena didn't trust the conductor.",
      "evidence": [
        {
          "id": "lastseen",
          "name": "Last sighting",
          "note": "Elena was last seen at 1:30, after Munich."
        },
        {
          "id": "softhands",
          "name": "Soft hands",
          "note": "Elena noticed the conductor checked tickets twice, with hands too soft for a railwayman."
        }
      ],
      "brief": "Greta, Elena's assistant, last saw her at half past one after Munich. Elena said the conductor checked tickets twice, and his hands were too soft for a railwayman."
    },
    "c3": {
      "type": "who_am_i",
      "chapter": 1,
      "tier": 3,
      "title": "The Composer",
      "intro": "The stolen score is by a very famous composer. Name him.",
      "clues": [
        "I wrote my first symphony when I was eight years old.",
        "As children, my sister Nannerl and I toured the royal courts of Europe as musical prodigies.",
        "I wrote the operas The Magic Flute and The Marriage of Figaro.",
        "My middle name, Amadeus, means loved by God.",
        "I wrote Eine kleine Nachtmusik, and I died at thirty-five with my Requiem unfinished."
      ],
      "prompt": "Who am I?",
      "accept": [
        "mozart",
        "wolfgang",
        "amadeus",
        "wolfgang amadeus mozart"
      ],
      "answer": "Wolfgang Amadeus Mozart",
      "hints": [
        "He was Austrian and lived in the seventeen hundreds.",
        "His middle name was Amadeus."
      ],
      "success": "Mozart. A lost Mozart symphony is worth more than most castles. The Chameleon knows it.",
      "evidence": {
        "id": "mozart",
        "name": "The Salzburg Score",
        "note": "A lost Mozart symphony. Priceless."
      },
      "brief": "The missing score is a lost Mozart symphony. Priceless."
    },
    "c4": {
      "type": "where_in_world",
      "chapter": 2,
      "tier": 1,
      "title": "The Station Stop",
      "intro": "One train door opened at ten past three, at a station stop. Where did Elena get off?",
      "clues": [
        [
          "This city's name means salt castle. It grew rich from salt mines.",
          "This city got rich on white gold. Not silver. Salt."
        ],
        "It sits on the Salzach river, below a huge white fortress on a hill.",
        "Every summer it hosts one of the most famous music festivals in the world.",
        "The film The Sound of Music was shot here.",
        "Mozart was born here, in 1756."
      ],
      "prompt": "Where did Elena get off the train?",
      "accept": [
        "salzburg",
        "saltsburg",
        "salzberg",
        "salt castle",
        "salts burg"
      ],
      "answer": "Salzburg, in Austria",
      "hints": [
        "It's in Austria, close to the German border.",
        "Its name starts with the word for salt."
      ],
      "success": "Salzburg. Mozart's hometown.",
      "evidence": {
        "id": "salzburg",
        "name": "Salzburg stop",
        "note": "Elena got off the train at Salzburg at 3:10 a.m."
      },
      "brief": "The door log shows Elena got off at Salzburg, at ten past three in the morning."
    },
    "c5": {
      "type": "codebreaker",
      "chapter": 2,
      "tier": 2,
      "title": "The Voicemail",
      "travel": "szg",
      "travelLine": "Salzburg. Greta just got a voicemail from Elena.",
      "variants": [
        {
          "speaker": "elena",
          "prompt": [
            "It's me. I can't talk. Very Important. East, Not North. Now. Again.",
            "Then the line goes dead."
          ],
          "display": "Very Important. East, Not North. Now. Again.",
          "ask": "Elena hid a city in that message. Which city?",
          "accept": [
            "vienna",
            "wien",
            "veena"
          ],
          "answer": "VIENNA",
          "hints": [
            "Take the first letter of each word she said.",
            "V. I. E. N. N. A."
          ],
          "explain": "First letters: V, I, E, N, N, A."
        },
        {
          "speaker": "elena",
          "prompt": [
            "It's me. I can't talk. I'm following him back to the city of waltzes and coffee houses. The capital, on the Danube. Where the Ferris wheel is."
          ],
          "display": "City of waltzes and coffee houses. The capital, on the Danube.",
          "ask": "Which city is she heading to?",
          "accept": [
            "vienna",
            "wien",
            "veena"
          ],
          "answer": "VIENNA",
          "hints": [
            "It's the capital of Austria.",
            "The train was going there too."
          ],
          "explain": "Waltzes, coffee houses, the Danube: Vienna."
        },
        {
          "speaker": "elena",
          "prompt": [
            "It's me. I can't talk. A, N, N, E, I, V. Read me backwards."
          ],
          "display": "A · N · N · E · I · V",
          "ask": "Which city is she heading to?",
          "accept": [
            "vienna",
            "wien",
            "veena"
          ],
          "answer": "VIENNA",
          "hints": [
            "Reverse the letters.",
            "It starts with V."
          ],
          "explain": "A-N-N-E-I-V backwards is Vienna."
        }
      ],
      "success": "Vienna. Elena isn't a victim. She's hunting the thief.",
      "evidence": {
        "id": "voicemail",
        "name": "Elena's voicemail",
        "note": "Elena is following the thief back to Vienna."
      },
      "brief": "Elena left a voicemail at three fifteen. She's following someone back to Vienna."
    },
    "c6": {
      "type": "choose_path",
      "chapter": 3,
      "tier": 1,
      "title": "Back on the Train",
      "travel": "vie",
      "travelLine": "Vienna Central Station. The night train is still on platform nine.",
      "intro": "Two witnesses were awake at ten past three. Who first?",
      "options": [
        {
          "label": "Marco, the dining car waiter, who served coffee all night",
          "k": [
            "marco",
            "waiter",
            "dining",
            "coffee",
            "dining car"
          ],
          "say": "The dining car. If anyone saw something, it's the man holding the coffee pot.",
          "then": [
            "c7a"
          ]
        },
        {
          "label": "Professor Ashby, who claims he was awake reading",
          "k": [
            "professor",
            "ashby",
            "reading",
            "musicologist"
          ],
          "say": "The Professor. He says he was awake. Greta says he snores. Let's see who's right.",
          "then": [
            "c7b"
          ]
        }
      ],
      "brief": "We went to the dining car."
    },
    "c7a": {
      "type": "interrogation",
      "chapter": 3,
      "tier": 1,
      "title": "The Waiter",
      "character": "marco",
      "intro": "Marco, dining car waiter. Still polishing the same glass.",
      "opener": "Ah, detectives. Espresso? No? You will regret it. Go ahead.",
      "goal": "find out what Marco saw at three in the morning, and what's strange about the conductor.",
      "topics": [
        {
          "id": "saw",
          "key": true,
          "k": [
            "three",
            "saw",
            "see",
            "night",
            "what happened",
            "morning",
            "platform",
            "salzburg",
            "station",
            "stop",
            "anything",
            "notice"
          ],
          "say": "At Salzburg, I was smoking on the platform. The conductor got off carrying a big cello case. Then a lady in a long coat followed him, very quietly. I thought, romance!",
          "note": "The conductor left at Salzburg with a cello case, and Elena followed",
          "hint": "what Marco saw at the Salzburg stop",
          "ask": "What did you see at Salzburg?"
        },
        {
          "id": "conductor",
          "key": true,
          "k": [
            "conductor",
            "viktor",
            "lang",
            "inspector",
            "ticket",
            "tickets",
            "know him",
            "strange",
            "weird",
            "odd",
            "uniform"
          ],
          "say": "This is the strange thing. Viktor Lang has worked this route for twenty years. I know him like my brother. That man was not Viktor. Same uniform, same hat, different face.",
          "note": "The man in the conductor's uniform was not the real Viktor Lang",
          "hint": "whether Marco knows the conductor",
          "ask": "Do you know the conductor?"
        },
        {
          "id": "kessler",
          "k": [
            "kessler",
            "maestro",
            "complain",
            "dining car all night"
          ],
          "say": "The Maestro sat here until five in the morning, complaining. Six espressos. He did not leave this car. I wish he had."
        },
        {
          "id": "coffee",
          "k": [
            "coffee",
            "espresso",
            "menu",
            "drink",
            "order"
          ],
          "say": "The conductor ordered tea with milk and seven sugars. Viktor drinks black coffee. Always."
        },
        {
          "id": "elena",
          "k": [
            "elena",
            "violinist",
            "lady",
            "woman",
            "coat"
          ],
          "say": "The lady? Long coat, boots, no luggage. She moved like a cat. Very determined face."
        },
        {
          "id": "self",
          "k": [
            "you",
            "where were you",
            "yourself"
          ],
          "say": "Me? I serve coffee. I see everything. Nobody ever looks at the waiter."
        }
      ],
      "evasive": [
        "Ha. Next question.",
        "I only know coffee and gossip, detective.",
        "That I did not see."
      ],
      "success": "The conductor left at Salzburg with a cello case. Elena followed. And that wasn't the real conductor.",
      "evidence": [
        {
          "id": "cello",
          "name": "The cello case",
          "note": "The conductor left the train at Salzburg with a large cello case."
        },
        {
          "id": "notviktor",
          "name": "Wrong face",
          "note": "A witness says the conductor was not the real Viktor Lang."
        }
      ],
      "brief": "Marco the waiter saw the conductor leave at Salzburg with a cello case, followed by Elena. And he swears the conductor wasn't the real Viktor Lang."
    },
    "c7b": {
      "type": "two_truths_lie",
      "chapter": 3,
      "tier": 1,
      "title": "The Professor's Story",
      "speaker": "ashby",
      "intro": "Professor Ashby claims he was awake all night. Remember what Greta heard through the wall.",
      "statements": [
        {
          "text": "At Salzburg, I saw the conductor step off the train carrying a large cello case. Elena followed him a moment later.",
          "k": [
            "salzburg",
            "cello",
            "followed",
            "cello case",
            "step off"
          ],
          "proof": "Marco the waiter saw exactly the same thing."
        },
        {
          "text": "The conductor who checked my ticket was not Viktor Lang. I've taken this train for years. Viktor has a scar on his chin. This man didn't.",
          "k": [
            "not viktor",
            "scar",
            "chin",
            "ticket"
          ],
          "proof": "Viktor Lang's staff photo shows a scar on his chin."
        },
        {
          "text": [
            "I was awake all night reading. I never closed my eyes once.",
            "I didn't sleep a wink. I read until we reached Vienna."
          ],
          "lie": true,
          "k": [
            "awake",
            "reading",
            "never closed",
            "sleep",
            "wink",
            "read"
          ],
          "why": "Greta heard him snoring through the wall. He dozed off, and he's too proud to admit it."
        }
      ],
      "hints": [
        "Which statement clashes with what Greta heard through the wall?",
        "Greta said the Professor snores."
      ],
      "success": "He dozed. But he saw it: a cello case, Elena following, and a fake conductor.",
      "evidence": [
        {
          "id": "cello",
          "name": "The cello case",
          "note": "The conductor left the train at Salzburg with a large cello case."
        },
        {
          "id": "notviktor",
          "name": "Wrong face",
          "note": "A witness says the conductor was not the real Viktor Lang."
        }
      ],
      "brief": "Professor Ashby saw the conductor leave at Salzburg with a cello case, followed by Elena. And that conductor wasn't the real Viktor Lang."
    },
    "c8": {
      "type": "twenty_questions",
      "chapter": 3,
      "tier": 2,
      "title": "What Elena Left Behind",
      "intro": "Elena hid something in her violin case for us. Twenty questions.",
      "subject": "What did Elena hide in her violin case?",
      "accept": [
        "ticket",
        "train ticket",
        "tickets",
        "his ticket",
        "conductors ticket",
        "ticket stub",
        "stub"
      ],
      "answer": "a train ticket, punched by the fake conductor",
      "facts": [
        {
          "k": [
            "paper",
            "card",
            "cardboard"
          ],
          "a": true,
          "hint": "It's made of paper.",
          "label": "Paper"
        },
        {
          "k": [
            "music",
            "sheet",
            "score",
            "note",
            "notes"
          ],
          "a": false,
          "label": "Music"
        },
        {
          "k": [
            "letter",
            "message",
            "writing",
            "written",
            "words"
          ],
          "say": "It has printing on it, but it isn't a letter.",
          "label": "Writing",
          "a": true
        },
        {
          "k": [
            "metal",
            "key",
            "gold",
            "jewel",
            "ring"
          ],
          "a": false,
          "label": "Metal"
        },
        {
          "k": [
            "small",
            "smaller",
            "big",
            "size",
            "large",
            "fit",
            "hand"
          ],
          "say": "It fits in the palm of your hand.",
          "label": "Size",
          "a": true
        },
        {
          "k": [
            "train",
            "travel",
            "railway",
            "journey"
          ],
          "a": true,
          "hint": "It's connected to the train journey.",
          "label": "Train"
        },
        {
          "k": [
            "money",
            "cash",
            "euro",
            "buy",
            "pay",
            "paid"
          ],
          "say": "Someone paid for it. But it isn't money.",
          "label": "Money",
          "a": false
        },
        {
          "k": [
            "hole",
            "holes",
            "punch",
            "punched",
            "stamp",
            "stamped"
          ],
          "a": true,
          "say": "Yes. It has a hole punched in it.",
          "label": "Punched",
          "hint": "Someone punched a hole in it."
        },
        {
          "k": [
            "photo",
            "picture",
            "photograph",
            "image"
          ],
          "a": false,
          "label": "Photo"
        },
        {
          "k": [
            "electronic",
            "phone",
            "device",
            "battery"
          ],
          "a": false,
          "label": "Electronic"
        },
        {
          "k": [
            "eat",
            "food",
            "edible"
          ],
          "a": false,
          "label": "Edible"
        },
        {
          "k": [
            "clothing",
            "wear",
            "fabric",
            "glove"
          ],
          "a": false,
          "label": "Clothing"
        },
        {
          "k": [
            "instrument",
            "violin",
            "bow",
            "string",
            "rosin"
          ],
          "a": false,
          "label": "Violin part"
        },
        {
          "k": [
            "valuable",
            "expensive",
            "worth"
          ],
          "say": "It cost about ninety euros. As evidence, it's priceless.",
          "label": "Value",
          "a": false
        },
        {
          "k": [
            "passport",
            "id",
            "document",
            "identity"
          ],
          "say": "It's a kind of travel document. Not a passport.",
          "label": "Document",
          "a": true
        },
        {
          "k": [
            "colour",
            "color",
            "red",
            "white",
            "blue"
          ],
          "say": "White and red.",
          "label": "Colour",
          "a": true
        },
        {
          "k": [
            "fingerprint",
            "fingerprints",
            "clue",
            "evidence"
          ],
          "a": true,
          "say": "Yes. It carries the fake conductor's fingerprints.",
          "label": "Fingerprints"
        }
      ],
      "hints": [
        "Think about what a conductor hands back to you."
      ],
      "success": "A train ticket, with the fake conductor's fingerprints.",
      "evidence": {
        "id": "ticket",
        "name": "Punched ticket",
        "note": "Elena saved a ticket with the fake conductor's fingerprints."
      },
      "brief": "Elena hid a train ticket in her violin case. The fake conductor punched it barehanded. It has his fingerprints."
    },
    "c9": {
      "type": "codebreaker",
      "chapter": 4,
      "tier": 1,
      "title": "Notes in the Margin",
      "intro": [
        "Munich police found the real conductor tied up in a supply room. And Elena left notes in her sheet music margin."
      ],
      "variants": [
        {
          "prompt": [
            "Five notes, written in pencil. B. A. D. G. E.",
            "Musical notes only use the letters A to G."
          ],
          "display": "♪ B · A · D · G · E",
          "ask": "What word do the notes spell?",
          "accept": [
            "badge",
            "fake badge",
            "bad g"
          ],
          "answer": "BADGE",
          "hints": [
            "Read the note names as letters.",
            "Something a conductor wears on his chest."
          ],
          "explain": "B, A, D, G, E spells badge. The conductor's badge was fake.",
          "success": "Badge. Elena spotted the fake badge on the conductor's uniform. The man on the train was an impostor wearing Viktor Lang's stolen uniform."
        },
        {
          "prompt": [
            "Four notes, written in pencil. F. A. C. E.",
            "Then, underneath: not his."
          ],
          "display": "♪ F · A · C · E — \"not his\"",
          "ask": "What word do the notes spell?",
          "accept": [
            "face",
            "not his face",
            "wrong face"
          ],
          "answer": "FACE",
          "hints": [
            "Read the note names as letters.",
            "It's on the front of your head."
          ],
          "explain": "F, A, C, E spells face. Not his face.",
          "success": "Face. Not his face. Elena knew the man wearing the conductor's uniform was an impostor."
        }
      ],
      "success": "The man on the train was an impostor in Viktor Lang's stolen uniform.",
      "evidence": {
        "id": "impostor",
        "name": "The impostor",
        "note": "The real conductor was tied up in Munich. The man on the train was an impostor."
      },
      "brief": "Munich police found the real Viktor Lang tied up in a supply room. The conductor on the train was an impostor."
    },
    "c10": {
      "type": "deduction",
      "chapter": 4,
      "tier": 3,
      "title": "Why Didn't She Call for Help?",
      "question": "Elena saw the score being stolen. Why didn't she raise the alarm on the train? Why follow the thief herself?",
      "accept": [
        "conductor was the thief",
        "he was the conductor",
        "conductor",
        "no one to tell",
        "nobody to tell",
        "didnt trust",
        "trust",
        "he was in charge",
        "the person you report to",
        "follow",
        "lose him",
        "keep him in sight",
        "get the score back",
        "track him",
        "impostor"
      ],
      "answer": "On a train, you report a theft to the conductor. But the conductor was the thief. So she followed him herself.",
      "hints": [
        "On a train, who do you normally tell when something is stolen?",
        "Who was the thief pretending to be?"
      ],
      "success": "Exactly. You can't report a theft to the conductor when he's the thief.",
      "evidence": {
        "id": "nobody",
        "name": "No one to tell",
        "note": "Elena couldn't report the theft, because the thief was dressed as the conductor."
      },
      "brief": "Elena couldn't raise the alarm, because the person you report a theft to, the conductor, was the thief. So she followed him."
    },
    "c11": {
      "type": "two_truths_lie",
      "chapter": 4,
      "tier": 4,
      "title": "The Maestro Protests",
      "speaker": "kessler",
      "intro": "Maestro Kessler wants to make a statement. Three claims. One lie.",
      "statements": [
        {
          "text": "I was furious that Elena's orchestra got the premiere. I told everyone on the train.",
          "k": [
            "furious",
            "premiere",
            "told everyone"
          ],
          "proof": "Half the dining car heard him."
        },
        {
          "text": "A man in a grey coat approached me in Paris and offered to sell me the score for one million euros. I refused.",
          "k": [
            "grey coat",
            "paris",
            "million",
            "refused",
            "offered"
          ],
          "proof": "He reported it to Paris police. There's a record."
        },
        {
          "text": [
            "I went to bed early and slept straight through to Vienna.",
            "I never set foot in the dining car all night."
          ],
          "lie": true,
          "k": [
            "bed early",
            "slept",
            "never set foot",
            "dining car",
            "straight through"
          ],
          "why": "Witnesses put him in the dining car until five in the morning, drinking espresso and complaining."
        }
      ],
      "hints": [
        "Where did witnesses say the Maestro spent the night?",
        "He was in the dining car."
      ],
      "success": "He lied out of embarrassment. His alibi holds.",
      "evidence": {
        "id": "greycoat",
        "name": "The offer",
        "note": "The impostor tried to sell the score to Maestro Kessler in Paris."
      },
      "brief": "Maestro Kessler admits a man in a grey coat tried to sell him the score in Paris. He refused. His alibi holds."
    },
    "c12": {
      "type": "where_in_world",
      "chapter": 5,
      "tier": 3,
      "title": "The Midnight Meeting",
      "intro": "Elena texts three clues to the midnight meeting place.",
      "clues": [
        "It turns, but it never goes anywhere.",
        "It was built in 1897 in the Prater, Vienna's old amusement park.",
        "Its red wooden gondolas look like little cabins hanging in the sky.",
        "It starred in a famous 1949 spy film, The Third Man.",
        "In German it's the Riesenrad, the giant wheel."
      ],
      "prompt": "Where is the midnight meeting?",
      "accept": [
        "riesenrad",
        "ferris wheel",
        "giant wheel",
        "big wheel",
        "prater",
        "wheel",
        "the wheel"
      ],
      "answer": "The Riesenrad, Vienna's giant Ferris wheel in the Prater",
      "hints": [
        "It's a fairground ride.",
        "You ride it in a circle, high above the park."
      ],
      "success": "The giant Ferris wheel. Nowhere to run at the top.",
      "evidence": {
        "id": "wheel",
        "name": "Midnight meeting point",
        "note": "The buyer meets the impostor at the giant Ferris wheel in the Prater."
      },
      "brief": "Elena texts: the thief meets his buyer at midnight on the Riesenrad, the giant Ferris wheel in the Prater."
    },
    "c13": {
      "type": "choose_path",
      "chapter": 5,
      "tier": 4,
      "title": "Positions",
      "intro": "Where do you want to be when the wheel turns?",
      "options": [
        {
          "label": "In the gondola right behind his",
          "k": [
            "behind",
            "gondola",
            "ride",
            "on the wheel",
            "in the wheel"
          ],
          "say": "Gondola eleven, directly behind him. Try not to look down."
        },
        {
          "label": "On the ground, at the exit platform",
          "k": [
            "ground",
            "exit",
            "platform",
            "bottom",
            "wait"
          ],
          "say": "The exit platform. Whatever goes up must come down."
        }
      ],
      "brief": "Police surround the wheel."
    },
    "c14": {
      "type": "deduction",
      "chapter": 5,
      "tier": 1,
      "title": "The Arrest",
      "final": true,
      "intro": "Midnight. A man in a grey coat steps off the wheel with a cello case. Elena steps out of the shadows. Your call.",
      "question": "Who is the thief, where are we, and what is the score hidden in?",
      "parts": [
        {
          "label": "thief",
          "who": true,
          "accept": [
            "impostor",
            "fake conductor",
            "the conductor",
            "train conductor",
            "signalman",
            "kaltenbach",
            "bruno",
            "fake viktor",
            "ticket inspector",
            "man in the uniform",
            "grey coat",
            "gray coat"
          ]
        },
        {
          "label": "location",
          "accept": [
            "riesenrad",
            "ferris wheel",
            "giant wheel",
            "big wheel",
            "prater",
            "wheel"
          ]
        },
        {
          "label": "hiding place",
          "accept": [
            "cello case",
            "cello",
            "case"
          ]
        }
      ],
      "decoys": [
        [
          "greta",
          "assistant"
        ],
        [
          "ashby",
          "professor"
        ],
        [
          "kessler",
          "maestro"
        ],
        [
          "marco",
          "waiter"
        ],
        [
          "elena"
        ]
      ],
      "hints": [
        "It's the man who was pretending to be someone else on the train.",
        "What did he carry off the train at Salzburg?",
        "Where did Elena say the meeting was?"
      ],
      "answer": "The impostor who posed as the train conductor, at the Riesenrad Ferris wheel. The score is in the cello case.",
      "success": "Elena trips him with a violin bow. The case pops open. The Mozart score is safe.",
      "evidence": {
        "id": "arrest",
        "name": "Arrest warrant",
        "note": "The impostor, arrested at the giant Ferris wheel."
      }
    }
  },
  "finale": [
    "The impostor is Bruno Kaltenbach. In The Chameleon's syndicate, he's the Signalman.",
    "In his pocket, a brass chameleon. The music is never over, detectives.",
    "Case closed, {team}. Bravo."
  ],
  "finaleRevealed": [
    "Police arrest the impostor at the Ferris wheel and recover the score from the cello case. I filled in a few blanks for you. Next time, you get the standing ovation."
  ],
  "solution": [
    "The thief was Bruno Kaltenbach, known as the Signalman, an operative working for The Chameleon.",
    "In Munich, he tied up the real conductor, Viktor Lang, stole his uniform, and boarded the train as the conductor.",
    "He checked Elena's ticket twice to learn where the score was. Elena noticed his soft hands, and that his face and badge were wrong.",
    "At Salzburg, he slipped off the train with the score in a cello case. Elena couldn't report a theft to the conductor, because he was the thief. So she followed him, leaving clues: a punched ticket with his fingerprints, a coded note, and a voicemail.",
    "He doubled back to Vienna to sell the score at midnight on the giant Ferris wheel in the Prater. Elena was waiting. So were you."
  ]
};
