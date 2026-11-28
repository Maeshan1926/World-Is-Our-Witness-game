// Mission data. Text here is spoken by Control and shown on screen.
export default {
  "id": "diamond",
  "number": 1,
  "title": "The Vanishing Diamond",
  "category": "theft",
  "tagline": "A blue diamond vanishes during a ninety-second blackout at an Amsterdam gala.",
  "recap": "The Aurora Diamond vanished from an Amsterdam gala during a blackout. We are tracking magician Felix Sorrel.",
  "artifact": "The Aurora Diamond",
  "captured": "Felix Sorrel",
  "start": "ams",
  "locations": [
    {
      "id": "ams",
      "name": "Amsterdam",
      "country": "Netherlands",
      "lat": 52.37,
      "lon": 4.9
    },
    {
      "id": "ist",
      "name": "Istanbul",
      "country": "Turkey",
      "lat": 41.01,
      "lon": 28.98
    }
  ],
  "cast": {
    "felix": {
      "name": "Felix Sorrel",
      "short": "Felix",
      "role": "Stage magician, the Great Sorrelli",
      "voice": {
        "gender": "m",
        "accent": [
          "en-GB"
        ],
        "pitch": 1.15,
        "rate": 1.05
      },
      "dossier": "Performs the Houdini Vanish. Charming. Owes money in three countries."
    },
    "valentina": {
      "name": "Countess Valentina Moreau",
      "short": "the Countess",
      "role": "French jewel collector",
      "voice": {
        "gender": "f",
        "accent": [
          "en-GB",
          "en-IE"
        ],
        "pitch": 0.9,
        "rate": 0.95
      },
      "dossier": "Tried to buy the Aurora Diamond last year. Refused. Did not take it well."
    },
    "pieter": {
      "name": "Pieter de Vries",
      "short": "Pieter",
      "role": "Head of gallery security",
      "voice": {
        "gender": "m",
        "accent": [
          "en-ZA",
          "en-GB"
        ],
        "pitch": 0.8,
        "rate": 0.95
      },
      "dossier": "Twenty-two years on the job. Never lost a paperclip. Until now."
    },
    "amara": {
      "name": "Dr. Amara Okafor",
      "short": "Dr. Okafor",
      "role": "Gemologist for the insurers",
      "voice": {
        "gender": "f",
        "accent": [
          "en-GB"
        ],
        "pitch": 1,
        "rate": 1
      },
      "dossier": "Certified the diamond a week before the gala. Wears a loupe on a chain."
    },
    "kemal": {
      "name": "Kemal Aydin",
      "short": "Kemal",
      "role": "Carpet dealer, Grand Bazaar",
      "voice": {
        "gender": "m",
        "accent": [
          "en-IN",
          "en-AU"
        ],
        "pitch": 1,
        "rate": 1.1
      }
    },
    "lotte": {
      "name": "Lotte Jansen",
      "short": "Lotte",
      "role": "The magician's stage assistant",
      "voice": {
        "gender": "f",
        "accent": [
          "en-AU",
          "en-US"
        ],
        "pitch": 1.2,
        "rate": 1.1
      }
    }
  },
  "suspects": [
    "felix",
    "valentina",
    "pieter",
    "amara"
  ],
  "briefing": [
    "Good evening, {team}. This is Control. Sorry to interrupt your drive, but we have a situation.",
    "Ninety minutes ago, at a black-tie gala in Amsterdam, the lights went out for ninety seconds. When they came back on, the Aurora Diamond was gone. Seventy-two carats. Blue as a glacier.",
    "In its place, someone left a small brass chameleon. That's The Chameleon's calling card. Our old friend has struck again.",
    "Four people at that gala interest me: a stage magician, a jewel-hungry countess, the head of security, and the gemologist who certified the stone. Let's find out which one is lying."
  ],
  "callbacks": {
    "first": "This is your first case with the agency. Welcome. Try not to break anything priceless.",
    "train": "After the Vienna train business, I thought you'd enjoy something with fewer timetables.",
    "pharaoh": "You handled Egypt beautifully. Amsterdam has fewer pyramids and more bicycles.",
    "tokyo": "Fresh from Tokyo. Jet-lagged detectives make the best detectives. Allegedly.",
    "leonardo": "After the Leonardo affair, I promised you something simple. I lied."
  },
  "chapters": [
    {
      "title": "The Crime",
      "music": "briefing",
      "intro": "Amsterdam. Canals outside, chaos inside."
    },
    {
      "title": "The Pursuit",
      "music": "pursuit",
      "intro": "Our magician has skipped town."
    },
    {
      "title": "The Investigation",
      "music": "investigation",
      "intro": "Istanbul. Spice, smoke, and secrets."
    },
    {
      "title": "The Twist",
      "music": "tension",
      "intro": "Wait. The timeline doesn't fit."
    },
    {
      "title": "The Showdown",
      "music": "showdown",
      "intro": "Sunset in Istanbul. Felix is moving."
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
      "title": "Crime Scene Sweep",
      "intro": "Forensics bagged everything near the empty case. One item doesn't belong at a black-tie party.",
      "prompt": "Which item is the odd one out?",
      "fits": [
        {
          "label": "a champagne flute with a lipstick mark",
          "k": [
            "champagne",
            "flute",
            "glass",
            "lipstick"
          ]
        },
        {
          "label": "a crumpled gala programme",
          "k": [
            "programme",
            "program",
            "crumpled"
          ]
        },
        {
          "label": "a cloakroom ticket, number forty-seven",
          "k": [
            "cloakroom",
            "ticket",
            "forty seven",
            "47"
          ]
        },
        {
          "label": "a single pearl earring",
          "k": [
            "pearl",
            "earring"
          ]
        },
        {
          "label": "a very sad, half-eaten mini quiche",
          "k": [
            "quiche",
            "food",
            "half eaten"
          ]
        }
      ],
      "odd": [
        {
          "label": "a playing card, the ace of diamonds, scorched at one corner",
          "k": [
            "card",
            "playing card",
            "ace",
            "ace of diamonds",
            "scorched",
            "burnt",
            "burned"
          ],
          "why": "Nobody brings playing cards to a black-tie gala, unless cards are their job. That scorch mark is from flash paper. A stage trick."
        },
        {
          "label": "a singed playing card from a trick deck",
          "k": [
            "card",
            "playing card",
            "singed",
            "trick deck",
            "deck"
          ],
          "why": "A trick-deck card, singed by flash paper. That's stagecraft, not party debris."
        }
      ],
      "hints": [
        "Think about which item belongs to someone's job, not someone's party.",
        "Which item might a magician carry?"
      ],
      "success": "Logged as evidence. Someone connected to stage magic was standing at that case in the dark.",
      "evidence": {
        "id": "card",
        "name": "Scorched playing card",
        "note": "Found by the empty case. Flash-paper scorch, a magician's trick."
      },
      "brief": "Forensics found a scorched playing card beside the case. Flash paper. Stage magic."
    },
    "c2": {
      "type": "who_am_i",
      "chapter": 1,
      "tier": 4,
      "title": "The Name on the Card",
      "intro": "The back of that card hides a name. Someone long dead.",
      "clues": [
        "I was born in Budapest in 1874. My real name was Erik Weisz.",
        "I took my stage name from a famous French magician, Robert-Houdin.",
        "I escaped from handcuffs, jail cells, and straitjackets while hanging upside down above crowds.",
        "My most famous act was the Chinese Water Torture Cell.",
        "I'm the most famous escape artist who ever lived."
      ],
      "prompt": "Who am I?",
      "accept": [
        "houdini",
        "harry houdini",
        "erik weisz",
        "who dini"
      ],
      "answer": "Harry Houdini",
      "hints": [
        "He was an escape artist.",
        "His first name was Harry."
      ],
      "success": "Harry Houdini. And our gala magician, Felix Sorrel, calls his act the Houdini Vanish. Interesting.",
      "evidence": {
        "id": "houdini",
        "name": "Houdini inscription",
        "note": "The card honours Houdini. Felix Sorrel performs the Houdini Vanish."
      },
      "brief": "The lab found the word Houdini written on the back of the card. Felix Sorrel, the gala magician, calls his act the Houdini Vanish."
    },
    "c3": {
      "type": "interrogation",
      "chapter": 1,
      "tier": 2,
      "title": "Interview the Head of Security",
      "character": "pieter",
      "intro": "Pieter de Vries, head of security. He hasn't blinked in two hours.",
      "opener": "Twenty-two years. Never lost so much as a paperclip. Ask your questions, detectives.",
      "goal": "find out what caused the blackout, and who was alone with the diamond before the gala.",
      "topics": [
        {
          "id": "blackout",
          "key": true,
          "k": [
            "blackout",
            "lights",
            "power",
            "dark",
            "electricity",
            "fuse",
            "outage",
            "lights out",
            "went out",
            "cause",
            "caused"
          ],
          "say": "The lights died at eleven sharp, for ninety seconds. Not a cut cable. We found a little timer clipped inside the fuse box. Someone planned this.",
          "note": "a timer in the fuse box caused the blackout",
          "hint": "what caused the blackout",
          "ask": "What caused the blackout?"
        },
        {
          "id": "rehearsal",
          "key": true,
          "k": [
            "rehearsal",
            "rehearse",
            "alone",
            "earlier",
            "magician",
            "felix",
            "sorrel",
            "performer",
            "practice",
            "access",
            "before the gala",
            "visited",
            "near the diamond",
            "who was near"
          ],
          "say": "Three days ago, on Tuesday, the magician Felix Sorrel rehearsed his act right beside the diamond. I went to fetch him a coffee. He was alone with it for about ten minutes. I didn't think anything of it.",
          "note": "Felix Sorrel was alone with the diamond on Tuesday",
          "hint": "who was near the diamond before the gala",
          "ask": "Who was alone with the diamond?"
        },
        {
          "id": "countess",
          "k": [
            "countess",
            "valentina",
            "moreau",
            "french",
            "collector"
          ],
          "say": "The Countess Moreau? She wanted that diamond badly. Tried to buy it last year. She left at five past eleven, by canal boat, in a hurry."
        },
        {
          "id": "cameras",
          "k": [
            "camera",
            "cameras",
            "cctv",
            "video",
            "footage",
            "recording"
          ],
          "say": "The cameras run on the same circuit as the lights. Ninety seconds of black. Convenient, isn't it?"
        },
        {
          "id": "case",
          "k": [
            "case",
            "display",
            "lock",
            "alarm",
            "key",
            "open",
            "opened",
            "smashed",
            "broken"
          ],
          "say": "The case wasn't smashed. It was opened. Clean. Whoever did it had a key, or a copy of one."
        },
        {
          "id": "amara",
          "k": [
            "amara",
            "okafor",
            "gemologist",
            "expert",
            "certified",
            "insurance"
          ],
          "say": "Dr. Okafor examined the diamond for the insurers a week ago. Very serious woman. She was at the bar when the lights went out. The bartender confirms it."
        },
        {
          "id": "guests",
          "k": [
            "guests",
            "people",
            "how many",
            "crowd",
            "party",
            "who was there"
          ],
          "say": "Two hundred guests, eleven waiters, one string quartet, one magician, and an ice sculpture of a swan."
        },
        {
          "id": "diamond",
          "k": [
            "diamond",
            "aurora",
            "worth",
            "value",
            "stone",
            "carat"
          ],
          "say": "The Aurora Diamond. Seventy-two carats. Worth more than this whole building."
        },
        {
          "id": "self",
          "k": [
            "where were you",
            "alibi",
            "yourself",
            "what did you see",
            "see anything",
            "notice"
          ],
          "say": "I was right beside the case when the lights went out. Someone brushed past my elbow. Small, quick. Then the lights came on and the case was empty."
        },
        {
          "id": "stage",
          "k": [
            "stage",
            "show",
            "performing",
            "during the blackout",
            "where was felix"
          ],
          "say": "Felix was on stage when it happened. Two hundred people heard him counting down in the dark. He has the best alibi in Amsterdam."
        },
        {
          "id": "chameleon",
          "k": [
            "chameleon",
            "calling card",
            "brass",
            "lizard"
          ],
          "say": "That brass lizard was sitting in the case where the diamond should be. Mocking me."
        }
      ],
      "evasive": [
        "I've been in security for twenty-two years. Ask me about security.",
        "I don't know anything about that.",
        "Is that relevant, detective?"
      ],
      "success": "Got it. A planned blackout, and Felix alone with the diamond on Tuesday.",
      "evidence": [
        {
          "id": "timer",
          "name": "Fuse box timer",
          "note": "The blackout was planned in advance."
        },
        {
          "id": "rehearsal",
          "name": "Tuesday rehearsal",
          "note": "Felix Sorrel was alone with the diamond three days before the gala."
        },
        {
          "id": "boat",
          "name": "The Countess left early",
          "note": "Countess Moreau left at 11:05 by canal boat."
        }
      ],
      "brief": "Security chief Pieter de Vries reports three things. A timer in the fuse box caused the blackout. On Tuesday, Felix Sorrel was alone with the diamond during rehearsal. And the Countess left at five past eleven by canal boat."
    },
    "c4": {
      "type": "where_in_world",
      "chapter": 2,
      "tier": 1,
      "title": "Follow the Magician",
      "intro": "Felix caught a flight forty minutes after the gala. Where to?",
      "clues": [
        [
          "In this city, you can eat breakfast in Europe and lunch in Asia.",
          "This city sits on two continents at once."
        ],
        [
          "It has been the capital of two great empires, the Byzantine and the Ottoman.",
          "Its very first name was Byzantium."
        ],
        "A narrow strait called the Bosphorus runs right through the middle of it.",
        "Its skyline is full of domes and minarets, including the Hagia Sophia and the Blue Mosque.",
        "Until 1930, most of the world called it Constantinople."
      ],
      "prompt": "Which city did Felix fly to?",
      "accept": [
        "istanbul",
        "constantinople",
        "byzantium",
        "instanbul",
        "stamboul",
        "istambul"
      ],
      "answer": "Istanbul, in Turkey",
      "hints": [
        "It's the biggest city in Turkey.",
        "It used to be called Constantinople."
      ],
      "success": "Istanbul. Felix just landed in a city with a few thousand places to hide a diamond.",
      "evidence": {
        "id": "flight",
        "name": "Flight to Istanbul",
        "note": "Felix flew to Istanbul forty minutes after the gala."
      },
      "brief": "Felix Sorrel flew to Istanbul forty minutes after the gala."
    },
    "c5": {
      "type": "codebreaker",
      "chapter": 2,
      "tier": 3,
      "title": "The Hotel Note",
      "travel": "ist",
      "travelLine": "Istanbul. Police found a note in Felix's hotel bin.",
      "variants": [
        {
          "prompt": [
            "The note says: Bring All Zebras And Alpacas Rapidly.",
            "Nonsense. Unless you take something from each word."
          ],
          "display": "Bring All Zebras And Alpacas Rapidly",
          "ask": "What place is it pointing to?",
          "accept": [
            "bazaar",
            "bazar",
            "grand bazaar",
            "b a z a a r",
            "bizarre"
          ],
          "answer": "BAZAAR, as in the Grand Bazaar",
          "hints": [
            "Take the first letter of each word.",
            "B. A. Z. A. A. R."
          ],
          "explain": "First letters: B, A, Z, A, A, R."
        },
        {
          "prompt": [
            "The note is written backwards. Here are the letters, in the order they appear. R, A, A, Z, A, B. Then, D, N, A, R, G."
          ],
          "display": "RAAZAB DNARG",
          "ask": "Read it the right way round. Where is Felix going?",
          "accept": [
            "grand bazaar",
            "bazaar",
            "bazar",
            "grand bazar",
            "bizarre"
          ],
          "answer": "GRAND BAZAAR",
          "hints": [
            "Read each word from the last letter to the first.",
            "The second word starts with G and means big."
          ],
          "explain": "Backwards: Raazab Dnarg. Forwards: Grand Bazaar."
        },
        {
          "prompt": [
            "The note is a riddle. I am a maze of sixty streets, all under one roof. Four thousand shops. I have sold carpets, spices, and gold since the fourteen hundreds. Where am I?"
          ],
          "display": "A maze of sixty streets under one roof. Four thousand shops. Since the 1400s.",
          "ask": "Where is Felix going?",
          "accept": [
            "grand bazaar",
            "bazaar",
            "bazar",
            "covered market",
            "kapalicarsi",
            "market"
          ],
          "answer": "The Grand Bazaar",
          "hints": [
            "It's a giant covered market.",
            "The Grand something. It rhymes with bizarre."
          ],
          "explain": "Istanbul's Grand Bazaar, one of the oldest covered markets on Earth."
        }
      ],
      "success": "The Grand Bazaar. That's where Felix is meeting someone.",
      "evidence": {
        "id": "bazaar",
        "name": "Hotel note",
        "note": "Felix's note points to the Grand Bazaar."
      },
      "brief": "Felix's hotel note points to Istanbul's Grand Bazaar."
    },
    "c6": {
      "type": "choose_path",
      "chapter": 3,
      "tier": 1,
      "title": "Two Leads",
      "intro": "Two leads. And the Countess just checked into a hotel here. Coincidence? I don't believe in those.",
      "options": [
        {
          "label": "Search the Grand Bazaar for Felix's contact, a carpet dealer named Kemal",
          "k": [
            "bazaar",
            "grand bazaar",
            "kemal",
            "carpet",
            "dealer",
            "market",
            "search"
          ],
          "say": "To the Grand Bazaar. Mind the carpets. They're priced in heartbreak.",
          "then": [
            "c7a"
          ]
        },
        {
          "label": "Confront the Countess at her hotel on the Bosphorus",
          "k": [
            "countess",
            "hotel",
            "valentina",
            "moreau",
            "bosphorus",
            "confront"
          ],
          "say": "The Countess it is. Bring your best poker faces.",
          "then": [
            "c7b"
          ]
        }
      ],
      "brief": "I sent you into the Grand Bazaar."
    },
    "c7a": {
      "type": "interrogation",
      "chapter": 3,
      "tier": 1,
      "title": "The Carpet Dealer",
      "character": "kemal",
      "intro": "Kemal, carpet dealer. He pours you apple tea before you can say no.",
      "opener": "Welcome, welcome! Sit. You are police? No? Detectives! Even better. Ask, ask.",
      "goal": "find out what Felix left with Kemal, and where Felix is meeting his buyer.",
      "topics": [
        {
          "id": "trunk",
          "key": true,
          "k": [
            "leave",
            "left",
            "gave",
            "give",
            "package",
            "box",
            "trunk",
            "bag",
            "store",
            "keep",
            "hold",
            "luggage",
            "prop",
            "props",
            "drop off",
            "dropped"
          ],
          "say": "He left a big black trunk. Stage props, he said. Very heavy for props. He paid me cash to keep it one night.",
          "note": "Felix left a heavy prop trunk",
          "hint": "what Felix left behind",
          "ask": "Did Felix leave anything here?"
        },
        {
          "id": "meeting",
          "key": true,
          "k": [
            "meet",
            "meeting",
            "buyer",
            "where is he",
            "where did he go",
            "going",
            "tonight",
            "sell",
            "sunset",
            "tower",
            "appointment",
            "plan"
          ],
          "say": "He is meeting a buyer at sunset. At the old Genoese tower, the round stone one with the pointed hat. Galata!",
          "note": "Felix meets a buyer at sunset at the Galata Tower",
          "hint": "where Felix is meeting his buyer",
          "ask": "Who is Felix meeting?"
        },
        {
          "id": "felix",
          "k": [
            "felix",
            "magician",
            "sorrel",
            "describe",
            "what does he look like",
            "man"
          ],
          "say": "Tall, thin, moustache like two question marks. He pulled a coin from my ear. Then he kept the coin."
        },
        {
          "id": "diamond",
          "k": [
            "diamond",
            "jewel",
            "stone",
            "gem",
            "aurora"
          ],
          "say": "Diamond? I sell carpets. If I had a diamond, would I be drinking this tea? Actually, yes. It is very good tea."
        },
        {
          "id": "brag",
          "k": [
            "say",
            "said",
            "talk",
            "brag",
            "boast",
            "told",
            "laugh",
            "mention"
          ],
          "say": "He laughed and said, the crowd always watches the wrong hand. Magicians. Always riddles."
        },
        {
          "id": "countess",
          "k": [
            "countess",
            "valentina",
            "woman",
            "lady",
            "french"
          ],
          "say": "A French lady came yesterday asking about him too. Big sunglasses. Bigger handbag. She did not buy a carpet. Rude."
        },
        {
          "id": "carpet",
          "k": [
            "carpet",
            "rug",
            "price",
            "cost",
            "how much"
          ],
          "say": "For you? Special price. Nine thousand lira. It flies. Not really. But it is very nice."
        },
        {
          "id": "self",
          "k": [
            "your shop",
            "how long",
            "family",
            "grandfather"
          ],
          "say": "My grandfather opened this shop in 1952. We have seen everything. Today we see detectives."
        }
      ],
      "evasive": [
        "Ha! Another question, please. A better one.",
        "I don't know that, my friend. More tea?",
        "Ask me about Felix. Or carpets."
      ],
      "success": "A heavy prop trunk, and a sunset meeting at the Galata Tower.",
      "evidence": [
        {
          "id": "trunk",
          "name": "Prop trunk",
          "note": "Felix left a heavy trunk of stage props at the bazaar."
        },
        {
          "id": "galata",
          "name": "Sunset meeting",
          "note": "Felix meets a buyer at sunset near the Galata Tower."
        }
      ],
      "brief": "Kemal the carpet dealer says Felix left a heavy prop trunk, and is meeting a buyer at sunset at the Galata Tower."
    },
    "c7b": {
      "type": "two_truths_lie",
      "chapter": 3,
      "tier": 1,
      "title": "The Countess Talks",
      "speaker": "valentina",
      "intro": "The Countess, on a balcony over the Bosphorus. Three statements, and a glare.",
      "statements": [
        {
          "text": "Someone slipped a fake diamond into my handbag at the gala. I found it on the canal boat.",
          "k": [
            "fake",
            "handbag",
            "slipped",
            "canal boat",
            "fake diamond"
          ],
          "proof": "She shows you the stone. It's glass."
        },
        {
          "text": "I followed Felix here. I overheard him booking a meeting with a buyer at sunset, at the Galata Tower.",
          "k": [
            "followed",
            "galata",
            "sunset",
            "buyer",
            "tower",
            "overheard"
          ],
          "proof": "Her phone has a photo of Felix at the tower gate this morning."
        },
        {
          "text": [
            "I stayed at the gala until well after midnight. I was the last guest to leave.",
            "I never left the main hall all night. Ask anyone."
          ],
          "lie": true,
          "k": [
            "midnight",
            "last guest",
            "stayed",
            "never left",
            "main hall",
            "leave",
            "left"
          ],
          "why": "Pieter's records say she left at five past eleven, by canal boat."
        }
      ],
      "hints": [
        "Which statement clashes with what security said about the Countess?",
        "Security said she left at five past eleven."
      ],
      "success": "She panicked. Someone planted a fake on her. She's not our thief.",
      "evidence": [
        {
          "id": "fake",
          "name": "Planted fake",
          "note": "A glass replica was planted in the Countess's handbag."
        },
        {
          "id": "galata",
          "name": "Sunset meeting",
          "note": "Felix meets a buyer at sunset near the Galata Tower."
        }
      ],
      "brief": "The Countess admits a fake diamond was planted in her handbag, and says Felix is meeting a buyer at sunset at the Galata Tower."
    },
    "c8": {
      "type": "twenty_questions",
      "chapter": 3,
      "tier": 2,
      "title": "The Hidden Compartment",
      "intro": "Customs x-rayed Felix's prop trunk. One prop has a hidden compartment. Which?",
      "subject": "Which of Felix's props has the hidden compartment?",
      "accept": [
        "top hat",
        "hat",
        "silk hat",
        "magicians hat",
        "opera hat",
        "topper",
        "tophat"
      ],
      "answer": "his black silk top hat",
      "facts": [
        {
          "k": [
            "wear",
            "worn",
            "clothing",
            "clothes",
            "put on",
            "dress",
            "outfit"
          ],
          "a": true,
          "say": "Yes. You wear it.",
          "label": "Worn"
        },
        {
          "k": [
            "head",
            "on your head"
          ],
          "a": true,
          "hint": "You wear it on your head.",
          "label": "On the head"
        },
        {
          "k": [
            "foot",
            "feet",
            "shoe",
            "hand",
            "glove",
            "neck",
            "wrist"
          ],
          "a": false,
          "label": "Hands or feet"
        },
        {
          "k": [
            "metal",
            "steel",
            "iron",
            "gold",
            "silver"
          ],
          "a": false,
          "label": "Metal"
        },
        {
          "k": [
            "fabric",
            "cloth",
            "silk",
            "felt",
            "soft"
          ],
          "a": true,
          "label": "Fabric"
        },
        {
          "k": [
            "black",
            "dark",
            "colour",
            "color",
            "white",
            "red"
          ],
          "say": "It's black. Very classic.",
          "label": "Colour",
          "a": true
        },
        {
          "k": [
            "animal",
            "rabbit",
            "bunny",
            "alive",
            "living",
            "pet",
            "dove",
            "bird"
          ],
          "say": "It's not alive. But funny you should ask. Rabbits are known to live in it.",
          "hint": "Magicians famously pull rabbits out of it.",
          "label": "Animals",
          "a": false
        },
        {
          "k": [
            "container",
            "hold things",
            "put things",
            "inside",
            "hollow",
            "store",
            "box"
          ],
          "a": true,
          "say": "Yes. Things go inside it.",
          "label": "Container"
        },
        {
          "k": [
            "big",
            "bigger",
            "small",
            "smaller",
            "size",
            "large",
            "heavy",
            "fit"
          ],
          "say": "About the size of a large cake tin.",
          "label": "Size",
          "a": true
        },
        {
          "k": [
            "card",
            "cards",
            "deck",
            "playing"
          ],
          "a": false,
          "label": "Cards"
        },
        {
          "k": [
            "wand",
            "stick",
            "cane"
          ],
          "a": false,
          "label": "Wand"
        },
        {
          "k": [
            "electronic",
            "battery",
            "electric",
            "machine",
            "plug",
            "light"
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
            "round",
            "circle",
            "cylinder",
            "shape"
          ],
          "a": true,
          "say": "Yes, it's round. A cylinder, more or less.",
          "label": "Round"
        },
        {
          "k": [
            "fold",
            "collapse",
            "flat"
          ],
          "a": true,
          "say": "Some versions fold flat with a pop. So, yes.",
          "label": "Folds"
        },
        {
          "k": [
            "act",
            "show",
            "trick",
            "perform",
            "stage",
            "use it"
          ],
          "a": true,
          "say": "Yes. It's in nearly every act he does.",
          "label": "Used in the act"
        },
        {
          "k": [
            "expensive",
            "valuable",
            "worth"
          ],
          "a": false,
          "say": "Not on its own. Today, it's priceless.",
          "label": "Valuable"
        },
        {
          "k": [
            "cape",
            "cloak",
            "coat",
            "jacket",
            "scarf",
            "bow tie",
            "tie"
          ],
          "a": false,
          "label": "Cape or coat"
        },
        {
          "k": [
            "glass",
            "mirror",
            "plastic",
            "wood",
            "wooden",
            "paper"
          ],
          "a": false,
          "label": "Glass or wood"
        },
        {
          "k": [
            "tall",
            "long"
          ],
          "a": true,
          "label": "Tall"
        },
        {
          "k": [
            "box",
            "chest",
            "cabinet"
          ],
          "a": false,
          "say": "Not a box. But it does hold things.",
          "label": "A box"
        }
      ],
      "hints": [
        "Picture a classic stage magician from head to toe."
      ],
      "success": "The top hat. A false bottom, just big enough for a diamond.",
      "evidence": {
        "id": "hat",
        "name": "Top hat with a false bottom",
        "note": "Felix's top hat hides a diamond-sized compartment."
      },
      "brief": "Customs x-rayed Felix's prop trunk. One prop has a hidden compartment: his black silk top hat."
    },
    "c9": {
      "type": "codebreaker",
      "chapter": 4,
      "tier": 1,
      "title": "The Rehearsal Notebook",
      "intro": [
        "Lab news: the stone in the Countess's bag is glass. And Felix's notebook has a coded entry. Crack it."
      ],
      "variants": [
        {
          "prompt": [
            "The entry is a row of numbers. Twenty. Twenty-one. Five. Nineteen. Four. One. Twenty-five.",
            "A equals one, B equals two, and so on."
          ],
          "display": "20 · 21 · 5 · 19 · 4 · 1 · 25   (A=1, B=2…)",
          "ask": "What word is it?",
          "accept": [
            "tuesday",
            "tues",
            "choose day"
          ],
          "answer": "TUESDAY",
          "hints": [
            "Twenty is T. Twenty-one is U.",
            "It's a day of the week."
          ],
          "explain": "20 is T, 21 is U, 5 is E, 19 is S, 4 is D, 1 is A, 25 is Y."
        },
        {
          "prompt": [
            "The entry reads: Took Unusual Exit. Swapped Diamond. Admired Yawning guard."
          ],
          "display": "Took Unusual Exit. Swapped Diamond. Admired Yawning guard.",
          "ask": "Take the first letter of every word. What does it spell?",
          "accept": [
            "tuesday",
            "tues",
            "choose day"
          ],
          "answer": "TUESDAY",
          "hints": [
            "First letters: T, U, E...",
            "It's a day of the week."
          ],
          "explain": "T, U, E, S, D, A, Y."
        },
        {
          "prompt": [
            "The entry is a riddle. I'm named after Tyr, the one-handed Norse god of war. I come after Monday and before Wednesday."
          ],
          "display": "Named for Tyr, the one-handed Norse god of war. After Monday, before Wednesday.",
          "ask": "What am I?",
          "accept": [
            "tuesday",
            "tues",
            "choose day"
          ],
          "answer": "TUESDAY",
          "hints": [
            "It's a day of the week.",
            "Monday, blank, Wednesday."
          ],
          "explain": "Tyr's day became Tuesday."
        }
      ],
      "success": "Tuesday. Rehearsal day. The real diamond was swapped three days before the gala. The theft was a show.",
      "evidence": {
        "id": "tuesday",
        "name": "The Tuesday swap",
        "note": "The real diamond was swapped for a replica at Tuesday's rehearsal."
      },
      "brief": "Felix's notebook points to Tuesday, his rehearsal day. The real diamond was swapped for a fake three days before the gala."
    },
    "c10": {
      "type": "deduction",
      "chapter": 4,
      "tier": 3,
      "title": "Why Stage a Theft?",
      "question": "Here's the puzzle. If Felix swapped the real diamond on Tuesday, why stage a dramatic blackout and theft at the gala on Friday? Give me a reason.",
      "accept": [
        "alibi",
        "frame",
        "framed",
        "framing",
        "blame",
        "countess",
        "cover",
        "distraction",
        "distract",
        "suspicion",
        "on stage",
        "nobody would",
        "no one would",
        "throw off",
        "misdirection",
        "trick everyone",
        "fake theft",
        "pretend",
        "confuse",
        "make it look",
        "wrong time",
        "wrong hand",
        "look innocent",
        "get away",
        "not suspected",
        "witnesses",
        "fool"
      ],
      "answer": "To give Felix a perfect alibi. When the lights went out, he was on stage in front of two hundred witnesses. The planted fake pointed everyone at the Countess.",
      "hints": [
        "Where was Felix standing when the lights went out?",
        "Who got blamed because of the fake in her handbag?"
      ],
      "success": "Misdirection. Felix was on stage when the lights went out. Perfect alibi. And the fake framed the Countess.",
      "evidence": {
        "id": "alibi",
        "name": "Staged theft",
        "note": "The gala theft gave Felix an alibi and framed the Countess."
      },
      "brief": "The gala theft was staged. Felix was on stage in front of two hundred witnesses, a perfect alibi, while the planted fake framed the Countess."
    },
    "c11": {
      "type": "two_truths_lie",
      "chapter": 4,
      "tier": 4,
      "title": "The Nervous Assistant",
      "speaker": "lotte",
      "intro": "Felix's assistant, Lotte, is calling. Nervous. Three statements. Catch the lie.",
      "statements": [
        {
          "text": "Felix was on stage for the whole blackout. Everyone heard him counting down.",
          "k": [
            "on stage",
            "counting",
            "whole blackout",
            "everyone heard"
          ],
          "proof": "Two hundred guests confirm it."
        },
        {
          "text": "Last week I found a little electrical timer in Felix's toolbox. He said it was for a trick.",
          "k": [
            "timer",
            "toolbox",
            "electrical"
          ],
          "proof": "It matches the timer in the fuse box."
        },
        {
          "text": [
            "I stood beside Felix on stage the entire time the lights were out.",
            "I never left the stage during the blackout. Not for a second."
          ],
          "lie": true,
          "k": [
            "stood beside",
            "never left",
            "entire time",
            "beside felix",
            "stage the entire",
            "not for a second"
          ],
          "why": "Someone small and quick brushed past Pieter at the case, and dropped a magician's flash-paper card. Lotte slipped off stage in the dark."
        }
      ],
      "hints": [
        "Remember the scorched card found beside the case. Who in the act handles flash paper?",
        "Pieter felt someone small and quick brush past him."
      ],
      "success": "She cracks. She was the hand in the dark. She'll testify.",
      "evidence": {
        "id": "lotte",
        "name": "Lotte's confession",
        "note": "Lotte was the hand in the dark during the blackout."
      },
      "brief": "Felix's assistant Lotte confesses. During the blackout she opened the case with a copied key, left the brass chameleon, and planted the replica on the Countess."
    },
    "c12": {
      "type": "where_in_world",
      "chapter": 5,
      "tier": 3,
      "title": "Change of Plan",
      "intro": "Felix changed plans. He's carrying a hat box into the old city. Where is he going?",
      "clues": [
        "It's underground, and it was built in the five hundreds for the Emperor Justinian.",
        "It's an enormous ancient water reservoir, beneath the streets of the old city.",
        "Three hundred and thirty-six marble columns rise out of the water in the dark.",
        "Two of those columns stand on huge carved heads of Medusa.",
        "Locals call it the Sunken Palace. In English, it's the Basilica something."
      ],
      "prompt": "Where in Istanbul is Felix meeting the buyer?",
      "accept": [
        "basilica cistern",
        "cistern",
        "yerebatan",
        "sunken palace",
        "underground reservoir",
        "water reservoir",
        "reservoir"
      ],
      "answer": "The Basilica Cistern",
      "hints": [
        "It stores water.",
        "A cistern is an underground water tank."
      ],
      "success": "The Basilica Cistern. Dark, echoing, very theatrical. Very Felix.",
      "evidence": {
        "id": "cistern",
        "name": "Final meeting point",
        "note": "Felix is meeting the buyer in the Basilica Cistern."
      },
      "brief": "Felix changed the plan at the last minute. He's meeting his buyer underground, in the Basilica Cistern."
    },
    "c13": {
      "type": "choose_path",
      "chapter": 5,
      "tier": 4,
      "title": "The Approach",
      "intro": "One minute until Felix meets the buyer. How do we play it?",
      "options": [
        {
          "label": "Blend in as tourists with selfie sticks",
          "k": [
            "tourist",
            "tourists",
            "selfie",
            "blend",
            "disguise"
          ],
          "say": "Tourists it is. Nobody ever suspects a selfie stick."
        },
        {
          "label": "Send the Countess in as the buyer, wearing a wire",
          "k": [
            "countess",
            "wire",
            "buyer",
            "bait",
            "valentina"
          ],
          "say": "The Countess agrees, with a smile that frightens even me."
        }
      ],
      "brief": "Turkish police take their positions."
    },
    "c14": {
      "type": "deduction",
      "chapter": 5,
      "tier": 1,
      "title": "The Arrest",
      "final": true,
      "intro": "Felix steps out from the columns, hat box in hand. Police are waiting on your call.",
      "question": "Name the thief, tell me where we are, and tell me exactly where the Aurora Diamond is hidden.",
      "parts": [
        {
          "label": "thief",
          "who": true,
          "accept": [
            "felix",
            "sorrel",
            "magician",
            "great sorrelli",
            "sorrelli",
            "felix sorrel"
          ]
        },
        {
          "label": "location",
          "accept": [
            "basilica cistern",
            "cistern",
            "yerebatan",
            "sunken palace",
            "reservoir",
            "underground"
          ]
        },
        {
          "label": "hiding place",
          "accept": [
            "top hat",
            "hat",
            "false bottom",
            "hat box",
            "hatbox"
          ]
        }
      ],
      "decoys": [
        [
          "countess",
          "valentina",
          "moreau"
        ],
        [
          "pieter",
          "de vries",
          "security"
        ],
        [
          "amara",
          "okafor",
          "gemologist"
        ],
        [
          "kemal",
          "carpet"
        ]
      ],
      "hints": [
        "Who was alone with the diamond on Tuesday?",
        "Which prop had a hidden compartment?",
        "Where did Felix go at the last minute?"
      ],
      "answer": "Felix Sorrel, in the Basilica Cistern. The diamond is in the false bottom of his top hat.",
      "success": "Police move in. They lift the hat, press the false bottom, and out rolls the Aurora Diamond.",
      "evidence": {
        "id": "arrest",
        "name": "Arrest warrant",
        "note": "Felix Sorrel, arrested in the Basilica Cistern."
      }
    }
  },
  "finale": [
    "Felix Sorrel is in handcuffs. He tries to escape them. Houdini, he is not.",
    "In the hat box: another brass chameleon, and a note. Better luck next time, detectives.",
    "Case closed, {team}. Excellent work."
  ],
  "finaleRevealed": [
    "Turkish police arrest Felix Sorrel and recover the diamond from his hat. We got him, though I had to fill in a few blanks. Next time, the credit is all yours."
  ],
  "solution": [
    "The thief was Felix Sorrel, a stage magician working for The Chameleon.",
    "On Tuesday, during rehearsal, he swapped the real Aurora Diamond for a glass replica, copied the case key, and hid a timer in the fuse box.",
    "On gala night the timer killed the lights at eleven. Felix was on stage in front of two hundred witnesses. A perfect alibi.",
    "In the dark, his assistant Lotte opened the case, left the brass chameleon, and slipped the replica into the Countess's handbag to frame her. She dropped a flash-paper card on the way.",
    "Felix flew to Istanbul with the real diamond in the false bottom of his top hat, and tried to sell it in the Basilica Cistern. The crowd watched the wrong hand. You didn't."
  ]
};
