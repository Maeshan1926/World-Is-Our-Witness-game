// Mission data. Text here is spoken by Control and shown on screen.
export default {
  "id": "leonardo",
  "number": 5,
  "title": "The Mystery of the Lost Leonardo",
  "category": "conspiracy",
  "tagline": "A lost Leonardo da Vinci notebook vanishes from Florence. A secret society wants it back.",
  "recap": "The Codex Aquila, a lost notebook of Leonardo da Vinci, was stolen from a Florence restoration lab. A secret society is involved.",
  "artifact": "The Codex Aquila",
  "captured": "Countess Valentina Moreau",
  "start": "flr",
  "locations": [
    {
      "id": "flr",
      "name": "Florence",
      "country": "Italy",
      "lat": 43.77,
      "lon": 11.26
    },
    {
      "id": "mil",
      "name": "Milan",
      "country": "Italy",
      "lat": 45.46,
      "lon": 9.19
    },
    {
      "id": "amb",
      "name": "Amboise",
      "country": "France",
      "lat": 47.41,
      "lon": 0.98
    }
  ],
  "cast": {
    "valentina": {
      "name": "Countess Valentina Moreau",
      "short": "the Countess",
      "role": "French collector",
      "voice": {
        "gender": "f",
        "accent": [
          "en-GB",
          "en-IE"
        ],
        "pitch": 0.9,
        "rate": 0.95
      },
      "dossier": "Wealthy collector of Renaissance art. Was in Florence the day of the theft."
    },
    "luca": {
      "name": "Father Luca Bellini",
      "short": "Father Luca",
      "role": "Vatican archivist",
      "voice": {
        "gender": "m",
        "accent": [
          "en-GB",
          "en-ZA"
        ],
        "pitch": 0.75,
        "rate": 0.9
      },
      "dossier": "Reported the theft. Reads mirror writing as easily as you read a cereal box."
    },
    "sofia": {
      "name": "Sofia Ricci",
      "short": "Sofia",
      "role": "Restorer at the Florence lab",
      "voice": {
        "gender": "f",
        "accent": [
          "en-AU",
          "en-GB"
        ],
        "pitch": 1.1,
        "rate": 1.1
      },
      "dossier": "Spent two years restoring the codex page by page."
    },
    "ravi": {
      "name": "Dr. Ravi Menon",
      "short": "Dr. Menon",
      "role": "Engineer building Leonardo's machines",
      "voice": {
        "gender": "m",
        "accent": [
          "en-IN",
          "en-GB"
        ],
        "pitch": 1,
        "rate": 1.05
      },
      "dossier": "Building a working copy of Leonardo's flying machine. Needs the codex drawings."
    }
  },
  "suspects": [
    "valentina",
    "luca",
    "sofia",
    "ravi"
  ],
  "briefing": [
    "{team}, Control here. Get comfortable. This one goes back five hundred years.",
    "Two years ago, workers in Florence found a notebook sealed inside a wall. Leonardo da Vinci's handwriting. Inventions nobody had ever seen. We call it the Codex Aquila.",
    "Last night it vanished from a locked restoration lab. In its place, a small brass chameleon, and a slip of paper with a single word, written backwards.",
    "Four suspects: a collector, a priest, a restorer, and an engineer. And whispers of a secret society that has guarded Leonardo's secrets for five centuries."
  ],
  "callbacks": {
    "first": "Your first case. Leonardo, secret societies, and The Chameleon. We don't do easy.",
    "diamond": "You may remember a certain Countess from the Amsterdam case. Keep your eyes open.",
    "train": "Elena Varga is playing in Florence next month. Let's make sure the city still has its treasures by then.",
    "pharaoh": "After the Scarab, a Renaissance mystery. Different century, same Chameleon.",
    "tokyo": "You unmasked a double agent in Tokyo. This one has older masks."
  },
  "chapters": [
    {
      "title": "The Crime",
      "music": "briefing",
      "intro": "Florence. A lab that smells of old paper."
    },
    {
      "title": "The Pursuit",
      "music": "pursuit",
      "intro": "A car with French plates left at dawn, heading north."
    },
    {
      "title": "The Investigation",
      "music": "investigation",
      "intro": "Milan. Leonardo's home for seventeen years."
    },
    {
      "title": "The Twist",
      "music": "tension",
      "intro": "Father Luca wants a private word."
    },
    {
      "title": "The Showdown",
      "music": "showdown",
      "intro": "Over the Alps into France. Leonardo's road."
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
      "title": "The Restoration Lab",
      "intro": "The restorer's workbench. One item doesn't belong in a lab.",
      "prompt": "Which item is the odd one out?",
      "fits": [
        {
          "label": "a tiny steel scalpel",
          "k": [
            "scalpel",
            "steel",
            "blade"
          ]
        },
        {
          "label": "a magnifying lamp",
          "k": [
            "magnifying",
            "lamp",
            "magnifier"
          ]
        },
        {
          "label": "a pair of white cotton gloves",
          "k": [
            "white",
            "cotton",
            "white gloves",
            "cotton gloves"
          ]
        },
        {
          "label": "a sheet of thin Japanese tissue paper, for repairs",
          "k": [
            "tissue",
            "japanese",
            "tissue paper"
          ]
        },
        {
          "label": "a soft brush made of goat hair",
          "k": [
            "brush",
            "goat",
            "goat hair"
          ]
        }
      ],
      "odd": [
        {
          "label": "a single long black silk evening glove, smelling of expensive perfume",
          "k": [
            "black",
            "silk",
            "evening glove",
            "black glove",
            "perfume",
            "long"
          ],
          "why": "Restorers wear white cotton gloves. A black silk evening glove belongs to someone who dresses for galas, not labs."
        },
        {
          "label": "a black silk glove with a tiny embroidered crown",
          "k": [
            "black",
            "silk",
            "crown",
            "embroidered",
            "black glove"
          ],
          "why": "Restorers wear white cotton. A silk glove with a crown belongs to someone with a title."
        }
      ],
      "hints": [
        "Two of these items are gloves. Which glove doesn't belong?"
      ],
      "success": "Logged. Somebody fancy was in this lab.",
      "evidence": {
        "id": "glove",
        "name": "Black silk glove",
        "note": "An evening glove was left in the lab. Not a restorer's."
      },
      "brief": "A black silk evening glove was found in the lab. It doesn't belong to any restorer."
    },
    "c2": {
      "type": "who_am_i",
      "chapter": 1,
      "tier": 3,
      "title": "The Genius",
      "intro": "Whose notebook is this? Prove you know him.",
      "clues": [
        "I was born in 1452 in a small Tuscan town, and the town is part of my name.",
        "I filled thousands of pages with notes, written backwards, in mirror writing.",
        "I designed a flying machine, a diving suit, an armoured vehicle, and a mechanical knight.",
        "I painted The Last Supper on the wall of a convent in Milan.",
        "I painted the Mona Lisa."
      ],
      "prompt": "Who am I?",
      "accept": [
        "leonardo",
        "da vinci",
        "leonardo da vinci",
        "davinci"
      ],
      "answer": "Leonardo da Vinci",
      "hints": [
        "He was a painter and an inventor in the Renaissance.",
        "He painted the Mona Lisa."
      ],
      "success": "Leonardo da Vinci. He wrote backwards, partly to keep his ideas from curious eyes. Remember that.",
      "evidence": {
        "id": "mirror",
        "name": "Mirror writing",
        "note": "Leonardo wrote his notes backwards, in mirror writing."
      },
      "brief": "Remember: Leonardo wrote his notes backwards, in mirror writing."
    },
    "c3": {
      "type": "interrogation",
      "chapter": 1,
      "tier": 2,
      "title": "The Restorer",
      "character": "sofia",
      "intro": "Sofia, the restorer. Two years on this codex. No sleep.",
      "opener": "Two years. Page by page. And somebody walks in and takes it. Ask whatever you need.",
      "goal": "find out who visited the lab recently, and what was special about the codex.",
      "topics": [
        {
          "id": "visitor",
          "key": true,
          "k": [
            "visit",
            "visitor",
            "visited",
            "who came",
            "anyone",
            "someone",
            "recently",
            "yesterday",
            "stranger",
            "insurance",
            "guest"
          ],
          "say": "Yesterday a woman came from the insurance company. French accent. Very elegant. Sunglasses indoors. She asked which pages had the mirror machine.",
          "note": "an elegant French woman visited, asking about the mirror machine",
          "hint": "who visited the lab recently",
          "ask": "Did anyone visit the lab?"
        },
        {
          "id": "special",
          "key": true,
          "k": [
            "special",
            "machine",
            "inside",
            "what is in",
            "pages",
            "designs",
            "inventions",
            "contain",
            "important",
            "secret"
          ],
          "say": "Most pages show flying machines and water pumps. But in the middle, the stitching is cut. Pages are missing. Leonardo called them the mirror machine. Someone removed them long ago.",
          "note": "the codex's mirror machine pages were cut out long ago",
          "hint": "what was special about the codex",
          "ask": "What's special about the codex?"
        },
        {
          "id": "luca",
          "k": [
            "luca",
            "father",
            "priest",
            "vatican",
            "archivist"
          ],
          "say": "Father Luca reads mirror writing like a newspaper. He came every week. He always asked about the missing pages. Always."
        },
        {
          "id": "ravi",
          "k": [
            "ravi",
            "menon",
            "engineer",
            "flying machine"
          ],
          "say": "Dr. Menon is building Leonardo's flying machine in Milan. He photographed every page with flying machines on it. He's harmless. Mostly."
        },
        {
          "id": "lock",
          "k": [
            "lock",
            "door",
            "key",
            "alarm",
            "break in",
            "open"
          ],
          "say": "The lab lock wasn't forced. It was picked. Expertly."
        },
        {
          "id": "self",
          "k": [
            "where were you",
            "you",
            "alibi",
            "last night"
          ],
          "say": "At home, asleep. For the first time in a month. That will teach me."
        },
        {
          "id": "word",
          "k": [
            "word",
            "note",
            "backwards",
            "slip of paper",
            "paper"
          ],
          "say": "The slip of paper said: oiznerof. Read it backwards. Forzanio. It means nothing. Or it means something only a few people know."
        }
      ],
      "evasive": [
        "I restore paper. I don't know about that.",
        "Sorry. I can't help with that.",
        "Is that important?"
      ],
      "success": "A fake insurer asked about the mirror machine. And those pages were cut out long ago.",
      "evidence": [
        {
          "id": "insurer",
          "name": "The fake insurer",
          "note": "An elegant French woman asked about the mirror machine pages."
        },
        {
          "id": "missingpages",
          "name": "Missing pages",
          "note": "The mirror machine pages were cut out of the codex long ago."
        }
      ],
      "brief": "Restorer Sofia Ricci says a French woman posing as an insurer asked about the mirror machine pages. And those pages were cut out of the codex long ago."
    },
    "c4": {
      "type": "where_in_world",
      "chapter": 2,
      "tier": 1,
      "title": "The Car with French Plates",
      "intro": "A car with French plates left Florence at four a.m. Where did it stop?",
      "clues": [
        [
          "It's one of the fashion capitals of the world.",
          "It's Italy's centre of business, banking, and fashion."
        ],
        "Its giant white cathedral, the Duomo, took nearly six hundred years to finish.",
        "Its opera house, La Scala, is one of the most famous in the world.",
        "Leonardo worked here for seventeen years, for the Duke Ludovico Sforza.",
        "The Last Supper is painted on a convent wall here."
      ],
      "prompt": "Where did the car stop?",
      "accept": [
        "milan",
        "milano",
        "mila no"
      ],
      "answer": "Milan",
      "hints": [
        "It's in northern Italy.",
        "Its football clubs are AC and Inter."
      ],
      "success": "Milan. Leonardo's home for seventeen years.",
      "evidence": {
        "id": "milan",
        "name": "Car in Milan",
        "note": "The French-plated car drove to Milan."
      },
      "brief": "The car with French plates drove north to Milan."
    },
    "c5": {
      "type": "codebreaker",
      "chapter": 2,
      "tier": 2,
      "title": "Mirror Message",
      "travel": "mil",
      "travelLine": "Milan. The driver left a note at the hotel desk. In mirror writing.",
      "variants": [
        {
          "prompt": [
            "Read in a mirror, the note says: R, E, P, P, U, S. Then, T, S, A, L."
          ],
          "display": "REPPUS TSAL",
          "ask": "Read it the right way round. Where is the meeting?",
          "accept": [
            "last supper",
            "the last supper",
            "supper"
          ],
          "answer": "THE LAST SUPPER",
          "hints": [
            "Reverse each word.",
            "It's a famous Leonardo painting in Milan."
          ],
          "explain": "Reppus Tsal, reversed: Last Supper."
        },
        {
          "prompt": [
            "The note is a riddle. Thirteen at one table, painted on a convent wall. One of them is about to betray his friend. Meet me there at noon."
          ],
          "display": "Thirteen at one table, on a convent wall. One is about to betray his friend.",
          "ask": "What is the meeting place?",
          "accept": [
            "last supper",
            "the last supper",
            "supper",
            "santa maria delle grazie",
            "convent"
          ],
          "answer": "THE LAST SUPPER",
          "hints": [
            "It's a famous Leonardo painting.",
            "It shows a meal."
          ],
          "explain": "Leonardo's Last Supper, in the convent of Santa Maria delle Grazie."
        }
      ],
      "success": "The Last Supper. A painting about betrayal. How fitting.",
      "evidence": {
        "id": "supper",
        "name": "Noon meeting",
        "note": "The thief has a noon meeting at The Last Supper in Milan."
      },
      "brief": "The note sets a noon meeting at Leonardo's Last Supper in Milan. A painting about betrayal."
    },
    "c6": {
      "type": "choose_path",
      "chapter": 3,
      "tier": 1,
      "title": "Two Leads in Milan",
      "intro": "At the convent: the engineer, and Father Luca. Who first?",
      "options": [
        {
          "label": "Question Dr. Ravi Menon, the engineer",
          "k": [
            "ravi",
            "menon",
            "engineer",
            "doctor"
          ],
          "say": "The engineer. He's got grease on his sleeves and a model helicopter in his bag.",
          "then": [
            "c7a"
          ]
        },
        {
          "label": "Question Father Luca, the archivist",
          "k": [
            "luca",
            "father",
            "priest",
            "archivist"
          ],
          "say": "Father Luca. Careful. He answers questions with questions.",
          "then": [
            "c7b"
          ]
        }
      ],
      "brief": "We questioned Dr. Menon."
    },
    "c7a": {
      "type": "interrogation",
      "chapter": 3,
      "tier": 1,
      "title": "The Engineer",
      "character": "ravi",
      "intro": "Dr. Menon, sketching a wing on the convent steps.",
      "opener": "I know how this looks. I swear I came for the painting. Ask me anything.",
      "goal": "find out who Dr. Menon saw at noon, and where the missing pages might be.",
      "topics": [
        {
          "id": "noon",
          "key": true,
          "k": [
            "noon",
            "saw",
            "see",
            "meet",
            "meeting",
            "who was",
            "woman",
            "anyone",
            "today",
            "painting"
          ],
          "say": "At noon, a woman in sunglasses stood in front of The Last Supper and handed a man a leather notebook. She wore one black silk glove. Only one. I remember thinking, where's the other?",
          "note": "a woman with one black glove showed the codex at noon",
          "hint": "who Dr. Menon saw at noon",
          "ask": "Who did you see at noon?"
        },
        {
          "id": "pages",
          "key": true,
          "k": [
            "pages",
            "missing pages",
            "mirror machine",
            "where",
            "hidden",
            "cut out",
            "machine"
          ],
          "say": "The buyer refused. He said, without the mirror machine pages, it's incomplete. She said: then I'll fetch them from the house where the old man died. He gave her two days.",
          "note": "she's going to fetch the missing pages from the house where Leonardo died",
          "hint": "where the missing pages might be",
          "ask": "Did they talk about the missing pages?"
        },
        {
          "id": "flying",
          "k": [
            "flying machine",
            "fly",
            "wings",
            "helicopter",
            "build"
          ],
          "say": "Leonardo's flying machine! I've built three. Two crashed. One crashed less."
        },
        {
          "id": "why",
          "k": [
            "why are you here",
            "why",
            "reason",
            "came"
          ],
          "say": "I come every month. I just stand and stare at it. It's the best drawing class in the world."
        },
        {
          "id": "luca",
          "k": [
            "luca",
            "father",
            "priest"
          ],
          "say": "Father Luca? He was here too, at the back, watching the woman very closely. Not praying."
        }
      ],
      "evasive": [
        "Sorry, I think about machines all day. Ask me again?",
        "No idea.",
        "Hmm? I was sketching."
      ],
      "success": "A woman with one black glove offered the codex. She's fetching the missing pages from where Leonardo died.",
      "evidence": [
        {
          "id": "oneglove",
          "name": "One black glove",
          "note": "The woman at The Last Supper wore a single black silk glove."
        },
        {
          "id": "deathhouse",
          "name": "The house where he died",
          "note": "The missing pages are at the house where Leonardo died."
        }
      ],
      "brief": "Dr. Menon saw a woman with a single black silk glove offer the codex at noon. The buyer wants the missing pages, and she's gone to fetch them from the house where Leonardo died."
    },
    "c7b": {
      "type": "two_truths_lie",
      "chapter": 3,
      "tier": 1,
      "title": "The Archivist",
      "speaker": "luca",
      "intro": "Father Luca. Calm smile. Three statements. One lie.",
      "statements": [
        {
          "text": "At noon, a woman in sunglasses offered the codex to a buyer, in front of The Last Supper. She wore a single black silk glove.",
          "k": [
            "noon",
            "sunglasses",
            "buyer",
            "black glove",
            "single glove"
          ],
          "proof": "A guard confirms it."
        },
        {
          "text": "The buyer refused. He wanted the missing pages. She said she would fetch them from the house where Leonardo died.",
          "k": [
            "buyer refused",
            "missing pages",
            "house",
            "died",
            "fetch"
          ],
          "proof": "Our listeners caught the same conversation."
        },
        {
          "text": [
            "I have never asked anyone about the missing pages.",
            "I have no interest at all in the missing pages."
          ],
          "lie": true,
          "k": [
            "never asked",
            "no interest",
            "missing pages",
            "asked anyone"
          ],
          "why": "The restorer says Father Luca asked about the missing pages every single week."
        }
      ],
      "hints": [
        "What did the restorer say Father Luca asked about every week?"
      ],
      "success": "He does care about the pages. More later. The thief wore one black glove, and she's heading where Leonardo died.",
      "evidence": [
        {
          "id": "oneglove",
          "name": "One black glove",
          "note": "The woman at The Last Supper wore a single black silk glove."
        },
        {
          "id": "deathhouse",
          "name": "The house where he died",
          "note": "The missing pages are at the house where Leonardo died."
        }
      ],
      "brief": "Father Luca saw a woman with a single black glove offer the codex at noon. The buyer wants the missing pages, and she's gone to fetch them from the house where Leonardo died."
    },
    "c8": {
      "type": "twenty_questions",
      "chapter": 3,
      "tier": 2,
      "title": "The Disguise",
      "intro": "She left Milan with something large, wrapped in a blanket. The codex is inside. Twenty questions.",
      "subject": "What is the codex hidden inside?",
      "accept": [
        "mirror",
        "a mirror",
        "looking glass",
        "antique mirror",
        "mirror frame"
      ],
      "answer": "an antique mirror, with the codex behind the glass",
      "facts": [
        {
          "k": [
            "glass"
          ],
          "a": true,
          "hint": "It's partly made of glass.",
          "label": "Glass"
        },
        {
          "k": [
            "frame",
            "wood",
            "wooden",
            "gold",
            "gilded"
          ],
          "a": true,
          "say": "It has a carved, gilded wooden frame.",
          "label": "Frame"
        },
        {
          "k": [
            "painting",
            "picture",
            "art",
            "canvas",
            "portrait"
          ],
          "a": false,
          "say": "Not a painting. Though you might see a face in it.",
          "label": "Painting"
        },
        {
          "k": [
            "see yourself",
            "reflect",
            "reflection",
            "reflects",
            "shiny"
          ],
          "a": true,
          "hint": "When you look into it, you see yourself.",
          "label": "Reflects"
        },
        {
          "k": [
            "flat",
            "thin"
          ],
          "a": true,
          "label": "Flat"
        },
        {
          "k": [
            "big",
            "size",
            "large",
            "small",
            "heavy"
          ],
          "say": "About as big as a car door. Heavy.",
          "label": "Size",
          "a": true
        },
        {
          "k": [
            "furniture",
            "wall",
            "hang",
            "hanging"
          ],
          "a": true,
          "say": "Yes. You hang it on a wall.",
          "label": "Hangs on a wall"
        },
        {
          "k": [
            "window",
            "door"
          ],
          "a": false,
          "label": "Window or door"
        },
        {
          "k": [
            "instrument",
            "music",
            "lute",
            "lyre"
          ],
          "a": false,
          "label": "Instrument"
        },
        {
          "k": [
            "machine",
            "invention",
            "moving parts",
            "move"
          ],
          "a": false,
          "label": "Machine"
        },
        {
          "k": [
            "alive",
            "animal"
          ],
          "a": false,
          "label": "Alive"
        },
        {
          "k": [
            "old",
            "antique",
            "old fashioned",
            "age"
          ],
          "a": true,
          "say": "Yes. It's an antique.",
          "label": "Antique"
        },
        {
          "k": [
            "electronic",
            "screen",
            "tv",
            "television",
            "battery"
          ],
          "a": false,
          "label": "Electronic"
        },
        {
          "k": [
            "box",
            "chest",
            "case",
            "trunk",
            "suitcase"
          ],
          "a": false,
          "label": "Box"
        },
        {
          "k": [
            "bathroom",
            "bedroom",
            "dressing",
            "vanity"
          ],
          "a": true,
          "say": "You'd often find one in a bedroom or a dressing room.",
          "label": "Room"
        },
        {
          "k": [
            "clock",
            "watch",
            "time"
          ],
          "a": false,
          "label": "Clock"
        }
      ],
      "hints": [
        "Think about the name of the mysterious machine. And Leonardo's writing style."
      ],
      "success": "A mirror. The codex is behind the glass.",
      "evidence": {
        "id": "mirrorhide",
        "name": "Hidden in a mirror",
        "note": "The codex is hidden behind the glass of an antique mirror."
      },
      "brief": "The codex is hidden behind the glass of a large antique mirror."
    },
    "c9": {
      "type": "codebreaker",
      "chapter": 4,
      "tier": 1,
      "title": "Father Luca's Secret",
      "intro": [
        "Father Luca says Leonardo's students formed a secret society. He gives you its name, in code."
      ],
      "variants": [
        {
          "prompt": [
            "In mirror writing, the name reads: R. O. R. R. I. M."
          ],
          "display": "R · O · R · R · I · M",
          "ask": "Read it the right way round.",
          "accept": [
            "mirror",
            "order of the mirror",
            "the mirror"
          ],
          "answer": "MIRROR, the Order of the Mirror",
          "hints": [
            "Read it backwards.",
            "It's something you look into."
          ],
          "explain": "R-O-R-R-I-M, reversed, is Mirror."
        },
        {
          "prompt": [
            "As numbers: Thirteen. Nine. Eighteen. Eighteen. Fifteen. Eighteen.",
            "A equals one, B equals two."
          ],
          "display": "13 · 9 · 18 · 18 · 15 · 18   (A=1, B=2…)",
          "ask": "What word is it?",
          "accept": [
            "mirror",
            "order of the mirror",
            "the mirror"
          ],
          "answer": "MIRROR, the Order of the Mirror",
          "hints": [
            "Thirteen is M.",
            "It's something you look into."
          ],
          "explain": "13 M, 9 I, 18 R, 18 R, 15 O, 18 R."
        }
      ],
      "success": "The Order of the Mirror. Guarding Leonardo's dangerous ideas for five hundred years. Its leader: Father Luca. They hid the missing pages where Leonardo died.",
      "evidence": {
        "id": "order",
        "name": "The Order of the Mirror",
        "note": "Father Luca leads a secret society that hid the missing pages centuries ago."
      },
      "brief": "Father Luca confesses: he leads the Order of the Mirror, a secret society that cut out and hid the dangerous pages centuries ago."
    },
    "c10": {
      "type": "deduction",
      "chapter": 4,
      "tier": 3,
      "title": "Why Hide the Pages?",
      "question": "Why would Leonardo's own students cut pages out of his notebook and hide them?",
      "accept": [
        "dangerous",
        "danger",
        "protect",
        "too powerful",
        "weapon",
        "wrong hands",
        "keep it secret",
        "secret",
        "hide it",
        "misuse",
        "so nobody",
        "so no one",
        "bad people",
        "harm",
        "safe"
      ],
      "answer": "Because the mirror machine was too dangerous. They hid it so it could never fall into the wrong hands.",
      "hints": [
        "What does the Order protect the world from?",
        "What would happen if a villain got the plans?"
      ],
      "success": "Right. Some ideas are too dangerous to share.",
      "evidence": {
        "id": "dangerous",
        "name": "Too dangerous",
        "note": "The mirror machine pages were hidden because they were dangerous."
      },
      "brief": "The pages were hidden because the mirror machine was too dangerous to fall into the wrong hands."
    },
    "c11": {
      "type": "two_truths_lie",
      "chapter": 4,
      "tier": 4,
      "title": "The Restorer's Slip",
      "speaker": "sofia",
      "intro": "Sofia calls back. Three statements. One lie.",
      "statements": [
        {
          "text": "The lab lock wasn't forced. It was picked by an expert.",
          "k": [
            "lock",
            "picked",
            "forced",
            "expert"
          ],
          "proof": "Police found fresh scratches inside the lock."
        },
        {
          "text": "The fake insurer wore sunglasses indoors and spoke with a French accent.",
          "k": [
            "sunglasses",
            "french",
            "accent",
            "insurer"
          ],
          "proof": "The lab visitor log has her signature: V. M."
        },
        {
          "text": [
            "I never let anyone outside the lab see the codex.",
            "No visitor ever saw the codex pages."
          ],
          "lie": true,
          "k": [
            "never let",
            "no visitor",
            "anyone outside",
            "saw the codex"
          ],
          "why": "She showed the codex to the fake insurer, and Dr. Menon photographed its pages."
        }
      ],
      "hints": [
        "Who visited the lab and saw the codex?"
      ],
      "success": "And that visitor log signature, V. M., looks very familiar.",
      "evidence": {
        "id": "vm",
        "name": "Initials V. M.",
        "note": "The fake insurer signed the visitor log V. M."
      },
      "brief": "The fake insurer signed the lab visitor log with the initials V. M."
    },
    "c12": {
      "type": "where_in_world",
      "chapter": 5,
      "tier": 3,
      "title": "The House Where He Died",
      "intro": "Name the town where Leonardo died.",
      "clues": [
        "This French town sits on the River Loire, in a valley famous for castles.",
        "Leonardo crossed the Alps to get here, at the invitation of the French king, Francis the First.",
        "Legend says a secret tunnel connects Leonardo's house to the king's royal château.",
        "Leonardo lived his last three years here, in a manor house called Clos Lucé.",
        "He died here in 1519, and he is buried in the château chapel."
      ],
      "prompt": "Where is the house where Leonardo died?",
      "accept": [
        "amboise",
        "clos luce",
        "close lucy",
        "loire",
        "loire valley",
        "ambwaz",
        "am bwaz"
      ],
      "answer": "Amboise, in France, at the manor of Clos Lucé",
      "hints": [
        "It's in France.",
        "It starts with Am."
      ],
      "success": "Amboise. Clos Lucé, Leonardo's last home.",
      "evidence": {
        "id": "amboise",
        "name": "Clos Lucé, Amboise",
        "note": "The hidden pages are at Clos Lucé in Amboise, where Leonardo died."
      },
      "brief": "The house where Leonardo died is Clos Lucé, in Amboise, France."
    },
    "c13": {
      "type": "choose_path",
      "chapter": 5,
      "tier": 4,
      "title": "The Way In",
      "travel": "amb",
      "travelLine": "Amboise. The Loire glitters under the château walls.",
      "intro": "Two ways into Clos Lucé. Which?",
      "options": [
        {
          "label": "The legendary secret tunnel from the royal château",
          "k": [
            "tunnel",
            "secret",
            "chateau",
            "underground"
          ],
          "say": "The tunnel. Damp, dark, and five hundred years old. Mind your heads."
        },
        {
          "label": "The front door, disguised as a school tour group",
          "k": [
            "front door",
            "tour",
            "school",
            "disguise",
            "group"
          ],
          "say": "A school tour. Clipboards, matching caps, and very loud questions. Nobody suspects a school tour."
        }
      ],
      "brief": "You slip into Clos Lucé."
    },
    "c14": {
      "type": "deduction",
      "chapter": 5,
      "tier": 1,
      "title": "The Arrest",
      "final": true,
      "travel": "amb",
      "travelLine": "Amboise. The manor house of Clos Lucé.",
      "intro": "In Leonardo's bedroom, a woman in sunglasses pulls pages from the fireplace. An antique mirror leans on the wall. Your call.",
      "question": "Name the thief, tell me where we are, and tell me where the codex is hidden.",
      "parts": [
        {
          "label": "thief",
          "who": true,
          "accept": [
            "valentina",
            "moreau",
            "countess",
            "valentina moreau",
            "the countess",
            "v m"
          ]
        },
        {
          "label": "location",
          "accept": [
            "amboise",
            "clos luce",
            "close lucy",
            "leonardos house",
            "house where he died",
            "loire"
          ]
        },
        {
          "label": "hiding place",
          "accept": [
            "mirror",
            "behind the glass",
            "antique mirror",
            "looking glass"
          ]
        }
      ],
      "decoys": [
        [
          "luca",
          "father",
          "priest"
        ],
        [
          "sofia",
          "ricci",
          "restorer"
        ],
        [
          "ravi",
          "menon",
          "engineer"
        ]
      ],
      "hints": [
        "Who wears black silk evening gloves, speaks with a French accent, and signs her initials V. M.?",
        "What did she carry out of Milan?",
        "Where did Leonardo die?"
      ],
      "answer": "Countess Valentina Moreau, at Clos Lucé in Amboise. The codex is hidden behind the glass of the antique mirror.",
      "success": "The sunglasses come off. Countess Valentina Moreau. Behind the mirror glass: the Codex Aquila.",
      "evidence": {
        "id": "arrest",
        "name": "Arrest warrant",
        "note": "Countess Valentina Moreau, arrested at Clos Lucé."
      }
    }
  },
  "finale": [
    "Countess Valentina Moreau is in handcuffs. Framed once in Amsterdam. Guilty this time.",
    "In her purse, a brass chameleon. Every reflection lies, detectives.",
    "Case closed, {team}. Leonardo would be proud."
  ],
  "finaleRevealed": [
    "Police arrest the Countess at Clos Lucé and recover the codex from the mirror. I filled in a few gaps, but the Order of the Mirror owes you a favour."
  ],
  "solution": [
    "The thief was Countess Valentina Moreau, working for The Chameleon.",
    "She posed as an insurer to learn about the codex, then picked the lab lock and took it, leaving a black silk glove behind.",
    "In Milan, she offered the codex to a buyer at The Last Supper. He refused, because the most dangerous pages, the mirror machine, had been cut out centuries ago.",
    "Those pages were hidden by the Order of the Mirror, a secret society of Leonardo's students, led today by Father Luca. They hid them at Clos Lucé in Amboise, where Leonardo died.",
    "The Countess smuggled the codex out of Italy behind the glass of an antique mirror, and went to Amboise to steal the pages too. You got there first."
  ]
};
