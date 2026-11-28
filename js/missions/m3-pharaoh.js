// Mission data. Text here is spoken by Control and shown on screen.
export default {
  "id": "pharaoh",
  "number": 3,
  "title": "The Secret of the Missing Pharaoh",
  "category": "historical",
  "tagline": "A golden pharaoh's mask vanishes from Giza, and a hundred-year-old secret wakes up.",
  "recap": "The golden mask of the boy-king Nebkheperu vanished from the Grand Egyptian Museum. Our trail leads through a 1923 expedition.",
  "artifact": "The Mask of Nebkheperu",
  "captured": "Lady Imogen Hartley, the Scarab",
  "start": "cai",
  "locations": [
    {
      "id": "cai",
      "name": "Giza",
      "country": "Egypt",
      "lat": 30,
      "lon": 31.2
    },
    {
      "id": "lon",
      "name": "London",
      "country": "United Kingdom",
      "lat": 51.51,
      "lon": -0.13
    },
    {
      "id": "lux",
      "name": "Luxor",
      "country": "Egypt",
      "lat": 25.69,
      "lon": 32.64
    }
  ],
  "cast": {
    "imogen": {
      "name": "Lady Imogen Hartley",
      "short": "Lady Hartley",
      "role": "British Egyptologist and author",
      "voice": {
        "gender": "f",
        "accent": [
          "en-GB"
        ],
        "pitch": 0.95,
        "rate": 0.95
      },
      "dossier": "Great-granddaughter of the explorer Sir Reginald Hartley. Writing a book about the mask."
    },
    "omar": {
      "name": "Omar Farouk",
      "short": "Omar",
      "role": "Museum night guard",
      "voice": {
        "gender": "m",
        "accent": [
          "en-IN",
          "en-AU"
        ],
        "pitch": 0.9,
        "rate": 1
      },
      "dossier": "Fourteen years on night shift. Feeds the museum cats."
    },
    "hassan": {
      "name": "Professor Hassan Nour",
      "short": "Professor Nour",
      "role": "Chief curator",
      "voice": {
        "gender": "m",
        "accent": [
          "en-GB",
          "en-ZA"
        ],
        "pitch": 0.8,
        "rate": 0.95
      },
      "dossier": "Knows every object in the museum by heart. Was in Alexandria on the night of the theft."
    },
    "jack": {
      "name": "Jack Calloway",
      "short": "Jack",
      "role": "American documentary filmmaker",
      "voice": {
        "gender": "m",
        "accent": [
          "en-US"
        ],
        "pitch": 1.1,
        "rate": 1.15
      },
      "dossier": "Filming a documentary about the mask. Always recording."
    },
    "pemberton": {
      "name": "Mr. Pemberton",
      "short": "Mr. Pemberton",
      "role": "Archivist, London",
      "voice": {
        "gender": "m",
        "accent": [
          "en-GB"
        ],
        "pitch": 1.15,
        "rate": 0.9
      }
    }
  },
  "suspects": [
    "imogen",
    "omar",
    "hassan",
    "jack"
  ],
  "briefing": [
    "Good evening, {team}. Control here. Pack sunscreen.",
    "Last night, during an overnight inventory at the Grand Egyptian Museum in Giza, the golden mask of the boy-king Nebkheperu disappeared from a locked gallery. Three thousand years old. Never before stolen.",
    "In the empty case: a small brass chameleon.",
    "Four people had access: the night guard, the chief curator, a British Egyptologist, and an American filmmaker. Somewhere in this case is a secret older than all of them."
  ],
  "callbacks": {
    "first": "Your first case. We're starting you with a three-thousand-year-old mystery. Ambitious, I know.",
    "diamond": "Felix Sorrel is still complaining about you from his cell in Istanbul. Let's give The Chameleon another reason to complain.",
    "train": "Elena Varga sends her regards from Vienna. The Chameleon does not.",
    "tokyo": "After Tokyo, a bit of desert air. Mind the scorpions.",
    "leonardo": "Leonardo, then Egypt. You're becoming quite the historians."
  },
  "chapters": [
    {
      "title": "The Crime",
      "music": "briefing",
      "intro": "Giza. The pyramids glow outside. Inside, an empty case."
    },
    {
      "title": "The Pursuit",
      "music": "pursuit",
      "intro": "Somebody left Egypt at dawn."
    },
    {
      "title": "The Investigation",
      "music": "investigation",
      "intro": "London. Rain, archives, and a hundred-year-old diary."
    },
    {
      "title": "The Twist",
      "music": "tension",
      "intro": "The curator just called. His voice is shaking."
    },
    {
      "title": "The Showdown",
      "music": "showdown",
      "intro": "Back to the desert."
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
      "title": "The Gallery Floor",
      "intro": "The thief knocked over a tray of objects. One is not ancient Egyptian.",
      "prompt": "Which object is the odd one out?",
      "fits": [
        {
          "label": "a blue faience scarab amulet",
          "k": [
            "scarab",
            "amulet",
            "faience",
            "beetle"
          ]
        },
        {
          "label": "an alabaster canopic jar lid, shaped like a jackal",
          "k": [
            "canopic",
            "jar",
            "alabaster",
            "jackal",
            "lid"
          ]
        },
        {
          "label": "a reed pen used by a scribe",
          "k": [
            "reed",
            "pen",
            "scribe"
          ]
        },
        {
          "label": "a fragment of papyrus with hieroglyphs",
          "k": [
            "papyrus",
            "fragment",
            "hieroglyphs"
          ]
        },
        {
          "label": "a string of tiny gold beads",
          "k": [
            "beads",
            "gold beads",
            "string"
          ]
        }
      ],
      "odd": [
        {
          "label": "a British penny, dated 1923",
          "k": [
            "penny",
            "british penny",
            "coin",
            "1923"
          ],
          "why": "Ancient Egyptians did not carry British pennies. That coin is from 1923, the year of a famous British expedition in Egypt."
        },
        {
          "label": "a brass button stamped Hartley Expedition, 1923",
          "k": [
            "button",
            "brass button",
            "hartley",
            "expedition",
            "1923"
          ],
          "why": "A brass button from 1923, stamped with an expedition name. Not ancient. Not even close."
        }
      ],
      "hints": [
        "Three of these are thousands of years old. One is about a hundred.",
        "Which one has a modern date on it?"
      ],
      "success": "Logged. Something from 1923 is tangled up in this theft.",
      "evidence": {
        "id": "1923",
        "name": "Object from 1923",
        "note": "A 1923 British object was found at the scene. Not ancient."
      },
      "brief": "Forensics found a British object dated 1923 at the scene. Not ancient. A clue to an old expedition."
    },
    "c2": {
      "type": "interrogation",
      "chapter": 1,
      "tier": 1,
      "title": "The Night Guard",
      "character": "omar",
      "intro": "Omar, the night guard. A museum cat asleep on his shoulder.",
      "opener": "Fourteen years, and nothing ever goes missing. Except cat food. Ask me.",
      "goal": "find out what was wrong with the cameras, and who visited the gallery at night.",
      "topics": [
        {
          "id": "cameras",
          "key": true,
          "k": [
            "camera",
            "cameras",
            "cctv",
            "video",
            "footage",
            "screen",
            "monitor",
            "recording"
          ],
          "say": "The cameras looked normal. But I watched the same cat walk past the mask three times. Same cat, same step, same yawn. Someone played a recording on a loop.",
          "note": "the cameras were playing a recorded loop",
          "hint": "the security cameras",
          "ask": "Did the cameras show anything?"
        },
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
            "guest",
            "night",
            "midnight",
            "permission",
            "came in",
            "who was there"
          ],
          "say": "Lady Hartley came at midnight. Special permission, to measure the mask for her book. She wore a big ring, shaped like a scarab beetle. She stayed twenty minutes.",
          "note": "Lady Hartley visited the mask at midnight",
          "hint": "who visited the gallery at night",
          "ask": "Did anyone visit at night?"
        },
        {
          "id": "cat",
          "k": [
            "cat",
            "cats",
            "pet",
            "animal"
          ],
          "say": "This is Bastet. Named after the cat goddess. She is the real head of security."
        },
        {
          "id": "hassan",
          "k": [
            "hassan",
            "nour",
            "curator",
            "professor"
          ],
          "say": "Professor Nour was in Alexandria at a conference. He called me at two to ask if everything was fine. I said yes. I was wrong."
        },
        {
          "id": "jack",
          "k": [
            "jack",
            "filmmaker",
            "american",
            "documentary",
            "film"
          ],
          "say": "The American with the camera? He filmed the pyramids at sunrise all week. Very loud man. Very nice teeth."
        },
        {
          "id": "mask",
          "k": [
            "mask",
            "gold",
            "pharaoh",
            "nebkheperu",
            "boy king"
          ],
          "say": "The mask of Nebkheperu. The boy-king. Found by a British explorer in 1923. A Sir Reginald something."
        },
        {
          "id": "lock",
          "k": [
            "lock",
            "door",
            "key",
            "open",
            "case",
            "alarm"
          ],
          "say": "The case was opened with a museum key. Only staff and special guests are given one, for an hour at a time."
        },
        {
          "id": "self",
          "k": [
            "where were you",
            "you",
            "alibi",
            "your shift"
          ],
          "say": "I was at my desk, watching the screens. Watching a cat walk past three times, like a fool."
        }
      ],
      "evasive": [
        "I am a guard, not a professor.",
        "That I do not know. Ask Bastet. She knows everything.",
        "Hmm. Next question."
      ],
      "success": "The cameras were looped. And Lady Hartley visited at midnight.",
      "evidence": [
        {
          "id": "loop",
          "name": "Looped cameras",
          "note": "Someone played a recorded loop on the gallery cameras."
        },
        {
          "id": "midnight",
          "name": "Midnight visit",
          "note": "Lady Imogen Hartley visited the mask at midnight."
        }
      ],
      "brief": "Omar the night guard says the cameras were playing a recorded loop, and Lady Imogen Hartley visited the mask at midnight."
    },
    "c3": {
      "type": "who_am_i",
      "chapter": 1,
      "tier": 3,
      "title": "The Famous Explorer",
      "intro": "Name the most famous explorer of 1920s Egypt.",
      "clues": [
        "I was an English archaeologist who spent years digging in the Valley of the Kings.",
        "My wealthy patron was Lord Carnarvon.",
        "Legend says a cobra ate my pet canary on the day of my greatest discovery.",
        "When I first peered into the tomb by candlelight and was asked what I could see, I said: wonderful things.",
        "In 1922, I discovered the tomb of Tutankhamun."
      ],
      "prompt": "Who am I?",
      "accept": [
        "howard carter",
        "carter",
        "howard"
      ],
      "answer": "Howard Carter",
      "hints": [
        "He discovered Tutankhamun's tomb.",
        "His first name was Howard."
      ],
      "success": "Howard Carter. His rival in the same valley: Sir Reginald Hartley. Lady Hartley's great-grandfather.",
      "evidence": {
        "id": "reginald",
        "name": "Sir Reginald Hartley",
        "note": "Lady Hartley's great-grandfather dug in the Valley of the Kings in the 1920s."
      },
      "brief": "Back in the 1920s, an explorer called Sir Reginald Hartley dug in the Valley of the Kings, at the same time as Howard Carter. He was Lady Hartley's great-grandfather."
    },
    "c4": {
      "type": "where_in_world",
      "chapter": 2,
      "tier": 1,
      "title": "The Dawn Flight",
      "intro": "Lady Hartley's jet left Cairo at dawn. Where to?",
      "clues": [
        [
          "Its famous clock tower is usually called by the name of its biggest bell.",
          "A river called the Thames winds through it."
        ],
        "It's the only city to host the Summer Olympics three times: 1908, 1948, and 2012.",
        "Its biggest museum holds the Rosetta Stone, and plenty of Egyptian mummies.",
        "You can see Big Ben, Tower Bridge, and Buckingham Palace here.",
        "It's the capital of the United Kingdom."
      ],
      "prompt": "Where did Lady Hartley fly to?",
      "accept": [
        "london",
        "londres",
        "lunden"
      ],
      "answer": "London, in the United Kingdom",
      "hints": [
        "It's a European capital.",
        "Big Ben is there."
      ],
      "success": "London. Fog, umbrellas, and the British Museum.",
      "evidence": {
        "id": "london",
        "name": "Flight to London",
        "note": "Lady Hartley flew to London at dawn."
      },
      "brief": "Lady Hartley flew home to London at dawn."
    },
    "c5": {
      "type": "codebreaker",
      "chapter": 2,
      "tier": 2,
      "title": "The Meeting Place",
      "travel": "lon",
      "travelLine": "London. Police intercepted a message on Lady Hartley's phone.",
      "variants": [
        {
          "prompt": [
            "The message reads: Return Our Stolen Egyptian Treasure To Archive."
          ],
          "display": "Return Our Stolen Egyptian Treasure To Archive.",
          "ask": "Take the first letter of each word. What does it spell?",
          "accept": [
            "rosetta",
            "rosetta stone",
            "rosetta stone room"
          ],
          "answer": "ROSETTA, as in the Rosetta Stone",
          "hints": [
            "First letters: R, O, S...",
            "It's a famous stone in the British Museum."
          ],
          "explain": "R, O, S, E, T, T, A."
        },
        {
          "prompt": [
            "The message is spelled backwards. E, N, O, T, S. Then, A, T, T, E, S, O, R."
          ],
          "display": "ENOTS ATTESOR",
          "ask": "Read it the right way round.",
          "accept": [
            "rosetta stone",
            "rosetta",
            "stone"
          ],
          "answer": "ROSETTA STONE",
          "hints": [
            "Read each word from end to start.",
            "The first word starts with R."
          ],
          "explain": "Enots Attesor, reversed, is Rosetta Stone."
        },
        {
          "prompt": [
            "The message is a riddle. I am a broken slab of dark stone. I say the same thing in three scripts. Thanks to me, the world learned to read hieroglyphs. Meet me."
          ],
          "display": "A broken slab. Three scripts. It taught the world to read hieroglyphs.",
          "ask": "What is it?",
          "accept": [
            "rosetta stone",
            "rosetta"
          ],
          "answer": "The Rosetta Stone",
          "hints": [
            "It's in the British Museum.",
            "Its name sounds like a city in Egypt, Rosetta."
          ],
          "explain": "The Rosetta Stone carries one decree in hieroglyphs, Demotic, and Greek."
        }
      ],
      "success": "The Rosetta Stone. She's meeting someone at the British Museum.",
      "evidence": {
        "id": "rosetta",
        "name": "The meeting place",
        "note": "Lady Hartley planned a meeting at the Rosetta Stone in the British Museum."
      },
      "brief": "An intercepted message says Lady Hartley is meeting someone at the Rosetta Stone, in the British Museum."
    },
    "c6": {
      "type": "choose_path",
      "chapter": 3,
      "tier": 1,
      "title": "Two Leads in London",
      "intro": "At the British Museum: an archivist with Sir Reginald's diaries, and a filmmaker who followed Lady Hartley. Who first?",
      "options": [
        {
          "label": "Talk to Mr. Pemberton, the archivist with Sir Reginald's 1923 diaries",
          "k": [
            "archivist",
            "pemberton",
            "diary",
            "diaries",
            "archive"
          ],
          "say": "The archive. Mind the dust. Some of it is older than me.",
          "then": [
            "c7a"
          ]
        },
        {
          "label": "Confront Jack Calloway, the filmmaker who followed Lady Hartley",
          "k": [
            "jack",
            "filmmaker",
            "calloway",
            "american",
            "film",
            "confront"
          ],
          "say": "The filmmaker. He's already filming you. Wave.",
          "then": [
            "c7b"
          ]
        }
      ],
      "brief": "We went to the archive."
    },
    "c7a": {
      "type": "interrogation",
      "chapter": 3,
      "tier": 1,
      "title": "The Archivist",
      "character": "pemberton",
      "intro": "Mr. Pemberton, archivist. White gloves. Whispers.",
      "opener": "Please keep your voices down. The documents are sleeping. What do you wish to know?",
      "goal": "find out what Sir Reginald wrote in his 1923 diary, and who asked to see it recently.",
      "topics": [
        {
          "id": "diary",
          "key": true,
          "k": [
            "diary",
            "wrote",
            "write",
            "say",
            "said",
            "1923",
            "reginald",
            "entry",
            "read",
            "secret",
            "what does it"
          ],
          "say": "The final entry of 1923 reads: I have made a perfect copy of the boy-king's mask. The original sleeps where the jackal guards the door. Nobody ever understood it.",
          "note": "Sir Reginald wrote that he made a perfect copy of the mask",
          "hint": "what Sir Reginald wrote in his diary",
          "ask": "What does the diary say?"
        },
        {
          "id": "whoasked",
          "key": true,
          "k": [
            "who asked",
            "who else",
            "anyone",
            "recently",
            "request",
            "visitor",
            "borrowed",
            "looked",
            "seen it",
            "last week",
            "who has"
          ],
          "say": "Lady Imogen Hartley requested that exact diary last week. She read the last page eleven times. I counted.",
          "note": "Lady Hartley studied that diary last week",
          "hint": "who else has seen the diary",
          "ask": "Has anyone else seen this diary?"
        },
        {
          "id": "jackal",
          "k": [
            "jackal",
            "anubis",
            "door",
            "guards"
          ],
          "say": "The jackal is Anubis, the god of the dead. Many tombs had his image near the entrance. Sir Reginald must have meant one particular tomb."
        },
        {
          "id": "reginald",
          "k": [
            "who was",
            "explorer",
            "great grandfather",
            "family",
            "hartley"
          ],
          "say": "Sir Reginald Hartley. Brilliant, secretive, jealous of Howard Carter. He died in 1931 without publishing anything."
        },
        {
          "id": "self",
          "k": [
            "you",
            "how long",
            "yourself",
            "job"
          ],
          "say": "Forty years in this archive. I have never once sneezed on a document. It is my proudest achievement."
        },
        {
          "id": "jack",
          "k": [
            "jack",
            "filmmaker",
            "american",
            "camera"
          ],
          "say": "An American tried to bring a camera in here. I asked him to leave. He left. Loudly."
        }
      ],
      "evasive": [
        "Shh. That is not an archive question.",
        "I really could not say.",
        "Please, detectives. Focus."
      ],
      "success": "Sir Reginald made a perfect copy of the mask. And Lady Hartley read that page last week.",
      "evidence": [
        {
          "id": "copy",
          "name": "Sir Reginald's diary",
          "note": "1923: I have made a perfect copy of the mask. The original sleeps where the jackal guards the door."
        },
        {
          "id": "imogenread",
          "name": "Lady Hartley read the diary",
          "note": "Lady Hartley studied the diary's last page last week."
        }
      ],
      "brief": "The archivist shows you Sir Reginald's 1923 diary: I have made a perfect copy of the mask. The original sleeps where the jackal guards the door. Lady Hartley read that page last week."
    },
    "c7b": {
      "type": "two_truths_lie",
      "chapter": 3,
      "tier": 1,
      "title": "The Filmmaker",
      "speaker": "jack",
      "intro": "Jack Calloway, filmmaker. He films everything, including you. Remember what the night guard said.",
      "statements": [
        {
          "text": "Lady Hartley showed me her great-grandfather's diary. The last line says: I have made a perfect copy of the mask. The original sleeps where the jackal guards the door.",
          "k": [
            "diary",
            "copy",
            "jackal",
            "perfect copy",
            "great grandfather"
          ],
          "proof": "He has it on film."
        },
        {
          "text": "I followed her to London because I think she knows something about the mask that nobody else does.",
          "k": [
            "followed",
            "london",
            "knows something"
          ],
          "proof": "His plane ticket was booked an hour after hers."
        },
        {
          "text": [
            "Nobody visited the mask at night. The gallery was locked from ten until dawn.",
            "Lady Hartley was at her hotel all night. I saw her there."
          ],
          "lie": true,
          "k": [
            "nobody visited",
            "locked",
            "hotel all night",
            "ten until dawn",
            "at her hotel"
          ],
          "why": "The night guard says Lady Hartley visited the mask at midnight. Jack is protecting his star interview."
        }
      ],
      "hints": [
        "What did the night guard say about midnight?",
        "Omar said someone visited at midnight."
      ],
      "success": "He fibbed for his documentary. But the diary is real: Sir Reginald made a copy.",
      "evidence": [
        {
          "id": "copy",
          "name": "Sir Reginald's diary",
          "note": "1923: I have made a perfect copy of the mask. The original sleeps where the jackal guards the door."
        },
        {
          "id": "imogenread",
          "name": "Lady Hartley read the diary",
          "note": "Lady Hartley studied the diary's last page recently."
        }
      ],
      "brief": "Jack Calloway filmed Sir Reginald's diary: I have made a perfect copy of the mask. The original sleeps where the jackal guards the door."
    },
    "c8": {
      "type": "twenty_questions",
      "chapter": 3,
      "tier": 2,
      "title": "Inside the Mask",
      "intro": "An old x-ray shows something rolled up inside the mask. Twenty questions.",
      "subject": "What is hidden inside the mask's lining?",
      "accept": [
        "map",
        "papyrus map",
        "a map",
        "treasure map",
        "tomb map"
      ],
      "answer": "a papyrus map",
      "facts": [
        {
          "k": [
            "paper",
            "papyrus",
            "parchment",
            "scroll"
          ],
          "a": true,
          "hint": "It's made of papyrus.",
          "label": "Papyrus"
        },
        {
          "k": [
            "gold",
            "metal",
            "jewel",
            "jewellery",
            "jewelry",
            "gem"
          ],
          "a": false,
          "label": "Metal"
        },
        {
          "k": [
            "writing",
            "written",
            "letter",
            "words",
            "hieroglyphs",
            "message"
          ],
          "say": "It has a few words on it, but mostly lines and symbols.",
          "label": "Writing",
          "a": true
        },
        {
          "k": [
            "drawing",
            "picture",
            "drawn",
            "lines",
            "image"
          ],
          "a": true,
          "label": "Drawing"
        },
        {
          "k": [
            "place",
            "location",
            "directions",
            "where",
            "lead",
            "find"
          ],
          "a": true,
          "hint": "It shows you how to find a place.",
          "label": "A place"
        },
        {
          "k": [
            "alive",
            "animal",
            "mummy",
            "body",
            "bone"
          ],
          "a": false,
          "label": "Alive"
        },
        {
          "k": [
            "old",
            "ancient",
            "age",
            "how old"
          ],
          "say": "It's about a hundred years old. Not ancient.",
          "label": "Age",
          "a": true
        },
        {
          "k": [
            "small",
            "big",
            "size",
            "large",
            "fit"
          ],
          "say": "Unrolled, it's about the size of a newspaper page.",
          "label": "Size",
          "a": true
        },
        {
          "k": [
            "valuable",
            "worth",
            "expensive",
            "money"
          ],
          "say": "On its own, not much. What it leads to is priceless.",
          "label": "Value",
          "a": true
        },
        {
          "k": [
            "curse",
            "magic",
            "spell"
          ],
          "say": "Not a curse. Though Lady Hartley might wish it were.",
          "label": "Curse",
          "a": false
        },
        {
          "k": [
            "key",
            "tool",
            "weapon",
            "knife"
          ],
          "a": false,
          "label": "Tool"
        },
        {
          "k": [
            "photo",
            "photograph",
            "camera"
          ],
          "a": false,
          "label": "Photo"
        },
        {
          "k": [
            "rolled",
            "roll",
            "fold",
            "folded"
          ],
          "a": true,
          "label": "Rolled"
        },
        {
          "k": [
            "tomb",
            "pyramid",
            "valley",
            "grave"
          ],
          "a": true,
          "say": "Yes. It's connected to a tomb.",
          "label": "Tomb"
        },
        {
          "k": [
            "food",
            "eat",
            "seed",
            "plant"
          ],
          "a": false,
          "label": "Food"
        },
        {
          "k": [
            "made by",
            "reginald",
            "hartley",
            "explorer"
          ],
          "a": true,
          "say": "Yes. Sir Reginald Hartley made it himself.",
          "label": "Made by Reginald"
        }
      ],
      "hints": [
        "Think about what an explorer would want to leave for his family."
      ],
      "success": "A map. Hidden inside the mask in 1923.",
      "evidence": {
        "id": "map",
        "name": "The hidden map",
        "note": "A 1923 papyrus map was rolled inside the mask's lining."
      },
      "brief": "An old x-ray shows a papyrus map rolled up inside the mask's lining, made by Sir Reginald himself."
    },
    "c9": {
      "type": "codebreaker",
      "chapter": 4,
      "tier": 1,
      "title": "The Lab Report",
      "intro": [
        "The curator tested the gold. He sent his result in code."
      ],
      "variants": [
        {
          "prompt": [
            "His message is four numbers. Three. Fifteen. Sixteen. Twenty-five.",
            "A equals one, B equals two, and so on."
          ],
          "display": "3 · 15 · 16 · 25   (A=1, B=2…)",
          "ask": "What word is it?",
          "accept": [
            "copy",
            "a copy",
            "replica",
            "fake"
          ],
          "answer": "COPY",
          "hints": [
            "Three is C. Fifteen is O.",
            "It means a duplicate."
          ],
          "explain": "3 is C, 15 is O, 16 is P, 25 is Y."
        },
        {
          "prompt": [
            "His message reads: Really Expensive? Probably Lacquered, Imitation Crafted Antique."
          ],
          "display": "Really Expensive? Probably Lacquered, Imitation Crafted Antique.",
          "ask": "Take the first letter of each word.",
          "accept": [
            "replica",
            "a replica",
            "copy",
            "fake"
          ],
          "answer": "REPLICA",
          "hints": [
            "R, E, P...",
            "It means a copy."
          ],
          "explain": "R, E, P, L, I, C, A."
        },
        {
          "prompt": [
            "His message is a riddle. I look exactly like the original. I shine like the original. But I was made in 1923."
          ],
          "display": "I look exactly like the original. But I was made in 1923.",
          "ask": "What am I?",
          "accept": [
            "copy",
            "replica",
            "fake",
            "forgery",
            "imitation",
            "duplicate",
            "counterfeit"
          ],
          "answer": "A COPY",
          "hints": [
            "Sir Reginald's diary talks about one.",
            "The opposite of an original."
          ],
          "explain": "The gold dates from the 1920s."
        }
      ],
      "success": "The museum mask was a 1923 copy. The real one never left its tomb. She stole a map, not a treasure.",
      "evidence": {
        "id": "replica",
        "name": "The mask is a copy",
        "note": "The museum mask was a 1923 replica. The real mask is still in its tomb."
      },
      "brief": "Lab tests prove the museum mask was a copy made in 1923. The real mask never left its tomb."
    },
    "c10": {
      "type": "deduction",
      "chapter": 4,
      "tier": 3,
      "title": "Why Steal a Copy?",
      "question": "If the mask was only a copy, why would Lady Hartley risk everything to steal it?",
      "accept": [
        "map",
        "hidden map",
        "inside",
        "real mask",
        "real tomb",
        "find the tomb",
        "find the real",
        "location",
        "directions",
        "papyrus",
        "where the real",
        "jackal"
      ],
      "answer": "Because the copy hides a map, rolled inside the lining, showing where the real mask and tomb are.",
      "hints": [
        "What did Sir Reginald hide inside the copy?",
        "Where does the real mask still sleep?"
      ],
      "success": "Exactly. She doesn't want the copy. She wants the tomb.",
      "evidence": {
        "id": "motive",
        "name": "Motive",
        "note": "Lady Hartley stole the copy for the map to the real tomb."
      },
      "brief": "Lady Hartley stole the copy because it hides the map to the real tomb."
    },
    "c11": {
      "type": "two_truths_lie",
      "chapter": 4,
      "tier": 4,
      "title": "The Curator's Confession",
      "speaker": "hassan",
      "intro": "The curator wants to clear his name. Three statements. One lie.",
      "statements": [
        {
          "text": "Last month, Lady Hartley asked me whether the mask had ever been x-rayed.",
          "k": [
            "x ray",
            "xray",
            "asked",
            "last month"
          ],
          "proof": "His calendar shows the meeting."
        },
        {
          "text": "I was at a conference in Alexandria on the night of the theft.",
          "k": [
            "alexandria",
            "conference"
          ],
          "proof": "Two hundred archaeologists saw him give a speech."
        },
        {
          "text": [
            "Nobody outside the museum staff went near the mask this year.",
            "Only museum staff have touched that gallery key this year."
          ],
          "lie": true,
          "k": [
            "nobody outside",
            "only museum staff",
            "staff",
            "key",
            "this year"
          ],
          "why": "Lady Hartley, not a staff member, was given a key and visited the mask at midnight."
        }
      ],
      "hints": [
        "Who visited the mask at midnight?",
        "Was Lady Hartley museum staff?"
      ],
      "success": "He admits it. He lent her a key.",
      "evidence": {
        "id": "key",
        "name": "The borrowed key",
        "note": "Professor Nour gave Lady Hartley a gallery key."
      },
      "brief": "Professor Nour admits he gave Lady Hartley a gallery key as a favour."
    },
    "c12": {
      "type": "where_in_world",
      "chapter": 5,
      "tier": 3,
      "title": "Where the Jackal Guards the Door",
      "intro": "Lady Hartley is back in Egypt with the map. Name the place it shows.",
      "clues": [
        "It's on the west bank of the River Nile, where the sun sets.",
        "Ancient Egyptians thought of the west as the land of the dead.",
        "More than sixty royal tombs are carved into the rock here, hidden from robbers.",
        "It sits across the river from the city once called Thebes, now Luxor.",
        "Tutankhamun's tomb was found here in 1922."
      ],
      "prompt": "Where is the real tomb?",
      "accept": [
        "valley of the kings",
        "valley of kings",
        "kings valley",
        "luxor",
        "thebes",
        "west bank"
      ],
      "answer": "The Valley of the Kings, near Luxor",
      "hints": [
        "It's a valley.",
        "It's named after royalty."
      ],
      "success": "The Valley of the Kings.",
      "evidence": {
        "id": "valley",
        "name": "The real tomb",
        "note": "The real tomb is in the Valley of the Kings."
      },
      "brief": "Lady Hartley's map points to the Valley of the Kings, near Luxor."
    },
    "c13": {
      "type": "choose_path",
      "chapter": 5,
      "tier": 4,
      "title": "Into the Valley",
      "travel": "lux",
      "travelLine": "Luxor. Dawn over the Nile.",
      "intro": "How do we beat her to the valley?",
      "options": [
        {
          "label": "By hot-air balloon at sunrise, to spot her jeep from the sky",
          "k": [
            "balloon",
            "hot air",
            "sky",
            "air"
          ],
          "say": "Balloon it is. Spectacular view. Terrible brakes."
        },
        {
          "label": "By camel, along the old donkey path over the cliffs",
          "k": [
            "camel",
            "donkey",
            "path",
            "cliffs",
            "ride"
          ],
          "say": "Camels it is. Yours is named Kevin. He spits."
        }
      ],
      "brief": "You race into the Valley of the Kings."
    },
    "c14": {
      "type": "deduction",
      "chapter": 5,
      "tier": 1,
      "title": "The Tomb Door",
      "final": true,
      "intro": "A stone jackal guards a sealed door. Lady Hartley kneels beside it with a crowbar. Your call.",
      "question": "Name the thief, tell me where we are, and tell me what she really stole the mask for.",
      "parts": [
        {
          "label": "thief",
          "who": true,
          "accept": [
            "imogen",
            "hartley",
            "lady hartley",
            "egyptologist",
            "scarab",
            "imogen hartley"
          ]
        },
        {
          "label": "location",
          "accept": [
            "valley of the kings",
            "valley of kings",
            "luxor",
            "thebes",
            "tomb",
            "valley"
          ]
        },
        {
          "label": "real target",
          "accept": [
            "map",
            "real mask",
            "real tomb",
            "tomb",
            "original",
            "the real one"
          ]
        }
      ],
      "decoys": [
        [
          "omar",
          "guard"
        ],
        [
          "hassan",
          "nour",
          "curator"
        ],
        [
          "jack",
          "calloway",
          "filmmaker"
        ],
        [
          "pemberton",
          "archivist"
        ],
        [
          "reginald"
        ]
      ],
      "hints": [
        "Who visited the mask at midnight with a borrowed key?",
        "What was hidden inside the copy?",
        "Where did the map lead?"
      ],
      "answer": "Lady Imogen Hartley, in the Valley of the Kings. She stole the copy for the map hidden inside it, leading to the real mask.",
      "success": "She drops the crowbar. Scarab ring on her finger. Behind the door: the real golden mask.",
      "evidence": {
        "id": "arrest",
        "name": "Arrest warrant",
        "note": "Lady Imogen Hartley, arrested at the tomb door."
      }
    }
  },
  "finale": [
    "Lady Imogen Hartley is arrested. In The Chameleon's syndicate, she's the Scarab.",
    "In her jeep, a brass chameleon. History repeats itself, detectives. So do I.",
    "Case closed, {team}. Wonderful things."
  ],
  "finaleRevealed": [
    "Police arrest Lady Hartley at the tomb door. I connected a few of the dots for you. The boy-king is safe, and that's what matters."
  ],
  "solution": [
    "The thief was Lady Imogen Hartley, known as the Scarab, working for The Chameleon.",
    "In 1923, her great-grandfather Sir Reginald found the boy-king's tomb. He made a perfect copy of the mask, rolled a map inside its lining, and left the real mask in the tomb, where the jackal guards the door.",
    "Last week, Lady Hartley read his diary and worked out the truth. She borrowed a gallery key, looped the cameras, and took the copy at midnight. She dropped a 1923 object from the old expedition on the way.",
    "She flew to London to meet a buyer for the map at the Rosetta Stone, then raced back to Egypt to open the tomb herself in the Valley of the Kings.",
    "The museum mask was a copy all along. The real treasure was the map inside it."
  ]
};
