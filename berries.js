const berries = [

    {
        id: "pomeg",

        name: "Pomeg Berry",

        image: "images/Pomeg_Berry.png",

        description:
            "Lowers the Pokemon's HP EVs by 10 while raising friendship. Cannot be eaten during battles.",

        flavors: [
            { name: "bitter", value: 10 },
            { name: "spicy", value: 10 },
            { name: "sweet", value: 10 }
        ],

        bait: {
            category: "EV",
            target: "HP",
            chance: 100
        },

        mutation: {
            parents: [
                "Sitrus Berry",
                "Haban Berry"
            ],
             mulch: {
                name: "Peat Mulch",
                image: "images/Peat_Mulch.png"
            } 
        }
    },

    {
        id: "wepear",

        name: "Wepear Berry",

        image: "images/Wepear_Berry.png",

        description:
            "Cannot be eaten during battles.",

        flavors: [
            { name: "bitter", value: 10 },
            { name: "sour", value: 5 }
        ],

        bait: {
            category: "Nature",
            target: "Sp. Def",
            chance: 25
        }
    },

    {
        id: "yache",

        name: "Yache Berry",

        image: "images/Yache_Berry.png",

        description:
            "Halves damage taken from a supereffective Ice-type attack.",

        flavors: [
            { name: "dry", value: 10 },
            { name: "sour", value: 15 }
        ],

        bait: {
            category: "Type",
            target: "Ice",
            chance: 100,
            multiplier: 10
        }
    },

    {
        id: "occa",

        name: "Occa Berry",

        image: "images/Occa_Berry.png",

        description:
            "Halves damage taken from a supereffective Fire-type attack",

        flavors: [
            { name: "spicy", value: 15 },
            { name: "sweet", value: 10 }
        ],

        bait: {
            category: "Type",
            target: "Fire",
            chance: 100,
            multiplier: 10
        }
    },

    {
        id: "nomel",

        name: "Nomel Berry",

        image: "images/Nomel_Berry.png",

        description:
            "Cannot be eaten during battles.",

        flavors: [
            { name: "sour", value: 20 },
            { name: "spicy", value: 10 }
        ],

        bait: {
            category: "Nature",
            target: "Defense",
            chance: 75,
        },
        
        mutation: {
            parents: [
                "Iapapa Berry",
                "Pinap Berry"
            ],
             mulch: {
                name: "Coarse Mulch",
                image: "images/Coarse_Mulch.png"
            } 
        }
    },

    {
        id: "rowap",

        name: "Rowap Berry",

        image: "images/Rowap_Berry.png",

        description:
            "If holder is hit by a special move, attacker loses 1/8 of its max HP.",

        flavors: [
            { name: "sour", value: 40 },
            { name: "spicy", value: 10 }
        ],

        bait: {
            category: "Size",
            amount: -0.5,
            chance: 100,
        },
        
        mutation: {
            parents: [
                "Belue Berry",
                "Coba Berry"
            ],
             mulch: {
                name: "Coarse Mulch",
                image: "images/Coarse_Mulch.png"
            } 
        }
    },

    {
        id: "babiri",

        name: "Babiri Berry",

        image: "images/Babiri_Berry.png",

        description:
            "Halves damage taken from a supereffective Steel-type attack.",

        flavors: [
            { name: "dry", value: 10 },
            { name: "spicy", value: 20 }
        ],

        bait: {
            category: "Type",
            target: "Steel",
            multiplier: 10,
            chance: 100,
        }
    },
    {
        id: "haban",

        name: "Haban Berry",

        image: "images/Haban_Berry.png",

        description:
            "Halves damage taken from a supereffective Dragon-type attack.",

        flavors: [
            { name: "bitter", value: 20 },
            { name: "sweet", value: 10 }
        ],

        bait: {
            category: "Type",
            target: "Dragon",
            multiplier: 10,
            chance: 100,
        }
    },
    {
        id: "liechi",

        name: "Liechi Berry",

        image: "images/Liechi_Berry.png",

        description:
            "Raises holder's attack by 1 stage when at 1/4 max HP or less.",

        flavors: [
            { name: "dry", value: 10 },
            { name: "spicy", value: 30 },
            { name: "sweet", value: 30 }
        ],

        bait: {
            category: "IV",
            target: "Attack",
            chance: 100,
            amount: 5,
        },

        mutation: {
            parents: [
                "Pamtre Berry",
                "Kelpsy Berry"
            ],
             mulch: {
                name: "Humid Mulch",
                image: "images/Humid_Mulch.png"
            } 
        }
    },
    {
        id: "watmel",

        name: "Watmel Berry",

        image: "images/Watmel_Berry.png",

        description:
            "Cannot be eaten during battles.",

        flavors: [
            { name: "bitter", value: 10 },
            { name: "sweet", value: 30 }
        ],

        bait: {
            category: "Nature",
            target: "Speed",
            chance: 100,
        },

        mutation: {
            parents: [
                "Magost Berry",
                "Tanga Berry"
            ],
             mulch: {
                name: "Humid Mulch",
                image: "images/Humid_Mulch.png"
            } 
        }
    },

    {
        id: "kasib",

        name: "Kasib Berry",

        image: "images/Kasib_Berry.png",

        description:
            "Halves damage taken from a supereffective Ghost-type attack.",

        flavors: [
            { name: "dry", value: 10 },
            { name: "sweet", value: 20 }
        ],

        bait: {
            category: "Type",
            target: "Ghost",
            multiplier: 10,
            chance: 100,
        }
    },

    {
        id: "jaboca",

        name: "Jaboca Berry",

        image: "images/Jaboca_Berry.png",

        description:
            "If holder is hit by a physical move, attacker loses 1/8 of its max HP.",

        flavors: [
            { name: "bitter", value: 40 },
            { name: "sour", value: 10 }
        ],

        bait: {
            category: "Size",
            amount: +0.5,
            chance: 100,
        },
        
        mutation: {
            parents: [
                "Durin Berry",
                "Charti Berry"
            ],
             mulch: {
                name: "Loamy Mulch",
                image: "images/Loamy_Mulch.png"
            } 
        }
    },

    {
        id: "lansat",

        name: "Lansat Berry",

        image: "images/Lansat_Berry.png",

        description:
            "Holder gains the Focus Energy effect when at 1/4 max HP or less.",

        flavors: [
            { name: "bitter", value: 10 },
            { name: "dry", value: 10 },
            { name: "sour", value: 30 },
            { name: "spicy", value: 30 },
            { name: "sweet", value: 30 }
        ],

        bait: {
            category: "IV",
            target: "HP",
            chance: 100,
            amount: 5
        },

        mutation: {
            parents: [
                "Spelon Berry",
                "Chople Berry"
            ],
             mulch: {
                name: "Coarse Mulch",
                image: "images/Coarse_Mulch.png"
            } 
        }
    },

    {
        id: "maranga",

        name: "Maranga Berry",

        image: "images/Maranga_Berry.png",

        description:
            "Raises holder's Sp. Def. by 1 stage after being hit by a special move.",

        flavors: [
            { name: "bitter", value: 30 },
            { name: "dry", value: 10 },
            { name: "sour", value: 10 },
            { name: "spicy", value: 10 },
            { name: "sweet", value: 30 }
        ],

        bait: {
            category: "Gender",
            target: "Male",
            chance: 25,
        },

        mutation: {
            parents: [
                "Enigma Berry",
                "Wacan Berry"
            ],
             mulch: {
                name: "Humid Mulch",
                image: "images/Humid_Mulch.png"
            } 
        }
    },

    {
        id: "hopo",

        name: "Hopo Berry",

        image: "images/Hopo_Berry.png",

        description:
            "Restores 10 PP to the selected move when fed to a Pokemon.",

        flavors: [
            { name: "bitter", value: 10 },
            { name: "dry", value: 10 },
            { name: "sour", value: 10 },
            { name: "spicy", value: 10 },
            { name: "sweet", value: 10 }
        ],

        bait: {
            category: "Alpha",
            chance: 2
        },

        mutation: {
            parents: [
                "Lum Berry",
                "Leppa Berry"
            ],
             mulch: {
                name: "Coarse Mulch",
                image: "images/Coarse_Mulch.png"
            } 
        }
    },

    {
        id: "spelon",

        name: "Spelon Berry",

        image: "images/Spelon_Berry.png",

        description:
            "Cannot be eaten during battles.",

        flavors: [
            { name: "dry", value: 10 },
            { name: "spicy", value: 30 }
        ],

        bait: {
            category: "Nature",
            target: "Attack",
            chance: 100
        },

        mutation: {
            parents: [
                "Touga Berry",
                "Colbur Berry"
            ],
             mulch: {
                name: "Sandy Mulch",
                image: "images/Sandy_Mulch.png"
            } 
        }
    },

    {
        id: "iapapa",

        name: "Iapapa Berry",

        image: "images/Iapapa_Berry.png",

        description:
            "Restores 1/3 Max HP at 1/4 max HP or less; confuses if -Def Nature.",

        flavors: [
            { name: "sour", value: 15 }
        ],

        bait: {
            category: "Nature",
            target: "Defense",
            chance: 50
        },
        
        mutation: {
            parents: [
                "Persim Berry",
                "Aspear Berry"
            ],
             mulch: {
                name: "Sandy Mulch",
                image: "images/Sandy_Mulch.png"
            } 
        }
    },

    {
        id: "custap",

        name: "Custap Berry",

        image: "images/Custap_Berry.png",

        description:
            "Holder moves first in its priority bracket when at 1/4 max HP or less.",

        flavors: [
            { name: "bitter", value: 10 },
            { name: "sweet", value: 30 },
        ],

        bait: {
            category: "Reroll",
            target: "Drops",
            chance: 100,
            multiplier: 1
        },
        
        mutation: {
            parents: [
                "Watmel Berry",
                "Chilan Berry"
            ],
             mulch: {
                name: "Peat Mulch",
                image: "images/Peat_Mulch.png"
            } 
        }
    },

    {
        id: "pecha",

        name: "Pecha Berry",

        image: "images/Pecha_Berry.png",

        description:
            "Holder is cured if it is poisoned.",

        flavors: [
            { name: "sweet", value: 10 },
        ],

        bait: {
            category: "EggGroup",

            entries: [
                {
                    target: "Water 3",
                    chance: 100,
                    multiplier: 10
                },

                {
                    target: "Bug",
                    chance: 100,
                    multiplier: 10
                }
            ]
        }
    },

    {
        id: "colbur",

        name: "Colbur Berry",

        image: "images/Colbur_Berry.png",

        description:
            "Halves damage taken from a supereffective Dark-type attack.",

        flavors: [
            { name: "bitter", value: 10 },
            { name: "sour", value: 20 }
        ],

        bait: {
            category: "Type",
            target: "Dark",
            multiplier: 10,
            chance: 100,
        }
    },
      
    {
        id: "razz",

        name: "Razz Berry",

        image: "images/Razz_Berry.png",

        description:
            "Cannot be eaten during battles.",

        flavors: [
            { name: "dry", value: 5 },
            { name: "spicy", value: 10 }
        ],

        bait: {
            category: "Nature",
            target: "Attack",
            chance: 25,
        }
    },

    {
        id: "chesto",

        name: "Chesto Berry",

        image: "images/Chesto_Berry.png",

        description:
            "Holder wakes up if its asleep",

        flavors: [
            { name: "dry", value: 10 }
        ],

        bait: {
            category: "EggGroup",

            entries: [
                {
                    target: "Human-like",
                    chance: 100,
                    multiplier: 10
                },
                {
                    target: "Flying",
                    chance: 100,
                    multiplier: 10
                }
            ]
        }
    },

     {
        id: "chople",

        name: "Chople Berry",

        image: "images/Chople_Berry.png",

        description:
            "Halves taken damage from a supereffective Fighting-type attack.",

        flavors: [
            { name: "bitter", value: 10 },
            { name: "spicy", value: 15}
        ],

        bait: {
            category: "Type",
            target: "Fighting",
            multiplier: 10,
            chance: 100,
        }
    },

    {
        id: "ganlon",

        name: "Ganlon Berry",

        image: "images/Ganlon_Berry.png",

        description:
            "Raises holder's defense by 1 stage when at 1/4 max HP or less.",

        flavors: [
            { name: "bitter", value: 30 },
            { name: "dry", value: 30 },
            { name: "sweet", value: 10}
        ],

        bait: {
            category: "IV",
            target: "Defense",
            amount: 5,
            chance: 100,
        },
        
        mutation: {
            parents: [
                "Watmel Berry",
                "Qualot Berry"
            ],
             mulch: {
                name: "Loamy Mulch",
                image: "images/Loamy_Mulch.png"
            } 
        }
    },

    {
        id: "persim",

        name: "Persim Berry",

        image: "images/Persim_Berry.png",

        description:
            "Holder is cured if it is confused",

        flavors: [
            { name: "dry", value: 10 },
            { name: "sour", value: 10 },
            { name: "spicy", value: 10 },
            { name: "sweet", value: 10}
        ],

        bait: {
            category: "eggGroup",

            entries: [
                {
                    target: "Mineral",
                    chance: 100,
                    multiplier: 10
                },
                {
                    target: "Amorphous",
                    chance: 100,
                    multiplier: 10
                }                
            ]
        }
    },

    {
        id: "bluk",

        name: "Bluk Berry",

        image: "images/Bluk_Berry.png",

        description:
            "Cannot be eaten during battles.",

        flavors: [
            { name: "dry", value: 10 },
            { name: "sweet", value: 5}
        ],

        bait: {
            category: "Nature",
            target: "Sp. Atk",
            chance: 25,
        }
    },

    {
        id: "rindo",

        name: "Rindo Berry",

        image: "images/Rindo_Berry.png",

        description:
            "Halves damage taken from a supereffective Grass-type attack.",

        flavors: [
            { name: "bitter", value: 15 },
            { name: "spicy", value: 10}
        ],

        bait: {
            category: "Type",
            target: "Grass",
            multiplier: 10,
            chance: 100,
        }
    },

    {
        id: "cheri",

        name: "Cheri Berry",

        image: "images/Cheri_Berry.png",

        description:
            "Holder cures itself if it is paralyzed.",

        flavors: [
            { name: "spicy", value: 10 }
        ],

        bait: {
            category: "eggGroup",
            entries: [
                {
                    target: "Fairy",
                    chance: 100,
                    multiplier: 10
                },
                {
                    target: "Grass",
                    chance: 100,
                    multiplier: 10
                }
            ]
        }
    },

    {
        id: "chilan",

        name: "Chilan Berry",

        image: "images/Chilan_Berry.png",

        description:
            "Halves damage taken from a Normal-type attack.",

        flavors: [
            { name: "dry", value: 25 },
            { name: "sweet", value: 10}
        ],

        bait: {
            category: "Type",
            target: "Normal",
            multiplier: 10,
            chance: 100,
        }
    },

    {
        id: "roseli",

        name: "Roseli Berry",

        image: "images/Roseli_Berry.png",

        description:
            "Halves damage taken from a supereffective Fairy-type attack.",

        flavors: [
            { name: "bitter", value: 10},
            { name: "sweet", value: 25}
        ],

        bait: {
            category: "Type",
            target: "Fairy",
            multiplier: 10,
            chance: 100,
        }
    },

     {
        id: "tanga",

        name: "Tanga Berry",

        image: "images/Tanga_Berry.png",

        description:
            "Halves damage taken from a supereffective Bug-type attack.",

        flavors: [
            { name: "sour", value: 10},
            { name: "spicy", value: 20}
        ],

        bait: {
            category: "Type",
            target: "Bug",
            multiplier: 10,
            chance: 100,
        }
    },

    
     {
        id: "payapa",

        name: "Payapa Berry",

        image: "images/Payapa_Berry.png",

        description:
            "Halves damage taken from a supereffective Psychic-type attack.",

        flavors: [
            { name: "sour", value: 15},
            { name: "sweet", value: 10}
        ],

        bait: {
            category: "Type",
            target: "Psychic",
            multiplier: 10,
            chance: 100,
        }
    },

    {
        id: "hondew",

        name: "Hondew Berry",

        image: "images/Hondew_Berry.png",

        description:
            "Lowers the Pokemon's Sp. Atk EVs by 10, while raising friendship. Cannot be eaten during battles.",

        flavors: [
            { name: "bitter", value: 10},
            { name: "dry", value: 10},
            { name: "spicy", value: 10}
        ],

        bait: {
            category: "EV",
            target: "Sp. Atk",
            chance: 100,
        },
        
        mutation: {
            parents: [
                "Rabuta Berry",
                "Shuca Berry"
            ],
             mulch: {
                name: "Sandy Mulch",
                image: "images/Sandy_Mulch.png"
            } 
        }
    },

    {
        id: "belue",

        name: "Belue Berry",

        image: "images/Belue_Berry.png",

        description:
            "Cannot be eaten during battles.",

        flavors: [
            { name: "sour", value: 30},
            { name: "spicy", value: 10}
        ],

        bait: {
            category: "Nature",
            target: "Defense",
            chance: 100,
        },
        
        mutation: {
            parents: [
                "Nomel Berry",
                "Payapa Berry"
            ],
             mulch: {
                name: "Coarse Mulch",
                image: "images/Coarse_Mulch.png"
            } 
        }
    },

    {
        id: "wiki",

        name: "Wiki Berry",

        image: "images/Wiki_Berry.png",

        description:
            "Restores 1/3 Max HP at 1/4 max HP or less; confuses if -SpA Nature.",

        flavors: [
            { name: "dry", value: 15}
        ],

        bait: {
            category: "Nature",
            target: "Sp. Atk",
            chance: 50,
        },

        mutation: {
            parents: [
                "Persim Berry",
                "Chesto Berry"
            ],
             mulch: {
                name: "Sandy Mulch",
                image: "images/Sandy_Mulch.png"
            } 
        }
    },

    {
        id: "enigma",

        name: "Enigma Berry",

        image: "images/Enigma_Berry.png",

        description:
            "Restores 1/4 max HP after holder is hit by a supereffective move.",

        flavors: [
            { name: "dry", value: 10},
            { name: "spicy", value: 40}
        ],

        bait: {
            category: "Hidden Ability",
            chance: 5,
        },

        mutation: {
            groups: [
                {
                    type: "required",
                    berries: [
                        "Hopo Berry"
                    ]
                },
                {
                    type: "oneOf",
                    berries: [
                        "Yache Berry",
                        "Chople Berry",
                        "Kebia Berry",
                        "Shuca Berry",
                        "Coba Berry",
                        "Payapa Berry",
                        "Tanga Berry",
                        "Charti Berry",
                        "Kasib Berry",
                        "Haban Berry",
                        "Colbur Berry",
                        "Babiri Berry",
                        "Chilan Berry",
                        "Roseli Berry"
                    ]
                }
            ],

            mulch: {
                name: "Peat Mulch",
                image: "images/peat_mulch.png"
            }
        }
    },

    {
        id: "kebia",

        name: "Kebia Berry",

        image: "images/Kebia_Berry.png",

        description:
            "Halves damage taken from a supereffective Poison-type attack.",

        flavors: [
            { name: "dry", value: 15},
            { name: "sour", value: 10}
        ],

        bait: {
            category: "Type",
            target: "Poison",
            multiplier: 10,
            chance: 100,
        }
    },

 {
        id: "coba",

        name: "Coba Berry",

        image: "images/Coba_Berry.png",

        description:
            "Halves damage taken from a supereffective Flying-type attack.",

        flavors: [
            { name: "bitter", value: 15},
            { name: "dry", value: 10}
        ],

        bait: {
            category: "Type",
            target: "Flying",
            multiplier: 10,
            chance: 100,
        }
    },

    {
        id: "oran",

        name: "Oran Berry",

        image: "images/Oran_Berry.png",

        description:
            "Restores 10 HP when at 1/2 max HP or less.",

        flavors: [
            { name: "bitter", value: 10 },
            { name: "dry", value: 10 },
            { name: "spicy", value: 10 },
            { name: "sweet", value: 10 }
        ],

        bait: {
            category: "Misc",
            effect: "Bite Time",
            chance: 100,
            amount: 100
        }
    },

    {
        id: "salac",

        name: "Salac Berry",

        image: "images/Salac_Berry.png",

        description:
            "Raises holder's speed by 1 stage when at 1/4 max HP or less.",

        flavors: [
            { name: "bitter", value: 10},
            { name: "sour", value: 30},
            { name: "sweet", value: 30}
        ],

        bait: {
            category: "IV",
            target: "Speed",
            amount: 5,
            chance: 100,
        },

        mutation: {
            parents: [
                "Spelon Berry",
                "Tamato Berry"
            ],
             mulch: {
                name: "Sandy Mulch",
                image: "images/Sandy_Mulch.png"
            } 
        }
    },

    {
        id: "magost",

        name: "Magost Berry",

        image: "images/Magost_Berry.png",

        description:
            "Cannot be eaten during battles.",

        flavors: [
            { name: "bitter", value: 10},
            { name: "sweet", value: 20}
        ],

        bait: {
            category: "Nature",
            target: "Speed",
            chance: 75,
        },

        mutation: {
            parents: [
                "Mago Berry",
                "Nanab Berry"
            ],
             mulch: {
                name: "Humid Mulch",
                image: "images/Humid_Mulch.png"
            } 
        }
    },

    {
        id: "mago",

        name: "Mago Berry",

        image: "images/Mago_Berry.png",

        description:
            "Restores 1/3 max HP at 1/4 max HP or less; confuses if -Spe Nature.",

        flavors: [
            { name: "sweet", value: 15}
        ],

        bait: {
            category: "Nature",
            target: "Speed",
            chance: 50,
        },

        mutation: {
            parents: [
                "Persim Berry",
                "Pecha Berry"
            ],
             mulch: {
                name: "Peat Mulch",
                image: "images/Peat_Mulch.png"
            } 
        }
    },

    {
        id: "tamato",

        name: "Tamato Berry",

        image: "images/Tamato_Berry.png",

        description:
            "Lowers the Pokemon's Speed EVs by 10, while raising friendship.",

        flavors: [
            { name: "dry", value: 10},
            { name: "spicy", value: 20}
        ],

        bait: {
            category: "EV",
            target: "Speed",
            chance: 100,
        },

        mutation: {
            parents: [
                "Touga Berry",
                "Occa Berry"
            ],
             mulch: {
                name: "Loamy Mulch",
                image: "images/Loamy_Mulch.png"
            } 
        }
    },

    {
        id: "wacan",

        name: "Wacan Berry",

        image: "images/Wacan_Berry.png",

        description:
            "Halves damage taken from a supereffective Electric-type attack.",

        flavors: [
            { name: "sour", value: 10 },
            { name: "sweet", value: 15}
        ],

        bait: {
            category: "Type",
            target: "Electric",
            multiplier: 10,
            chance: 100,
        }
    },

    {
        id: "sitrus",

        name: "Sitrus Berry",

        image: "images/Sitrus_Berry.png",

        description:
            "Restores 1/4 max HP when at 1/2 max HP or less.",

        flavors: [
            { name: "bitter", value: 10 },
            { name: "dry", value: 10 },
            { name: "sour", value: 10 },
            { name: "sweet", value: 10 }
        ],

        bait: {
            category: "Misc",
            effect: "Bite Time",
            chance: 100,
            amount: 100
        },

        mutation: {
            groups: [
                {
                    type: "required",
                    berries: [
                        "Lum Berry"
                    ]
                },
                {
                    type: "oneOf",
                    berries: [
                        "Figy Berry",
                        "Wiki Berry",
                        "Mago Berry",
                        "Aguav Berry",
                        "Iapapa Berry"
                    ]
                }
            ],

            mulch: {
                name: "Coarse",
                image: "images/coarse_mulch.png"
            }
        }
    },

    {
        id: "figy",

        name: "Figy Berry",

        image: "images/Figy_Berry.png",

        description:
            "Restores 1/3 max HP at 1/4 max HP or less; confuses if -Atk Nature",

        flavors: [
            { name: "spicy", value: 15}
        ],

        bait: {
            category: "Nature",
            target: "Attack",
            chance: 50,
        },

        mutation: {
            parents: [
                "Persim Berry",
                "Cheri Berry"
            ],
            
            mulch: {
                name: "Loamy Mulch",
                image: "images/Loamy_Mulch.png"
            } 
        }
    },

    {
        id: "pamtre",

        name: "Pamtre Berry",

        image: "images/Pamtre_Berry.png",

        description:
            "Cannot be eaten during battles",

        flavors: [
            { name: "dry", value: 30},
            { name: "sweet", value: 10}
        ],

        bait: {
            category: "Nature",
            target: "Sp. Atk",
            chance: 100,
        },

        mutation: {
            parents: [
                "Cornn Berry",
                "Passho Berry"
            ],
             mulch: {
                name: "Humid Mulch",
                image: "images/Humid_Mulch.png"
            } 
        }
    },

    {
        id: "passho",

        name: "Passho Berry",

        image: "images/Passho_Berry.png",

        description:
            "Halves damage taken from a supereffective Water-type attack.",

        flavors: [
            { name: "bitter", value: 10},
            { name: "dry", value: 15}
        ],

        bait: {
            category: "Type",
            target: "Water",
            multiplier: 10,
            chance: 100,
        }
    },

    {
        id: "aguav",

        name: "Aguav Berry",

        image: "images/Aguav_Berry.png",

        description:
            "Restore 1/3 max HP at 1/4 max HP or less; confuses if -SpD Nature",

        flavors: [
            { name: "bitter", value: 15}
        ],

        bait: {
            category: "Nature",
            target: "Sp. Def",
            chance: 50,
        },
        
        mutation: {
            parents: [
                "Persim Berry",
                "Rawst Berry"
            ],
             mulch: {
                name: "Humid Mulch",
                image: "images/Humid_Mulch.png"
            } 
        }
    },

    {
        id: "apicot",

        name: "Apicot Berry",

        image: "images/Apicot_Berry.png",

        description:
            "Raises holder's Sp. Def by 1 stage when at 1/4 max HP or less",

        flavors: [
            { name: "dry", value: 30},
            { name: "sour", value: 30},
            { name: "spicy", value: 10}
        ],

        bait: {
            category: "IV",
            target: "Sp. Def",
            amount: 5,
            chance: 100,
        },
        
        mutation: {
            parents: [
                "Belue Berry",
                "Grepa Berry"
            ],
             mulch: {
                name: "Coarse Mulch",
                image: "images/Coarse_Mulch.png"
            } 
        }
    },

    {
        id: "rabuta",

        name: "Rabuta Berry",

        image: "images/Rabuta_Berry.png",

        description:
            "Cannot be eaten during battles",

        flavors: [
            { name: "bitter", value: 20},
            { name: "sour", value: 10}
        ],

        bait: {
            category: "Nature",
            target: "Sp. Def",
            chance: 75,
        },
        
        mutation: {
            parents: [
                "Aguav Berry",
                "Wepear Berry"
            ],
             mulch: {
                name: "Sandy Mulch",
                image: "images/Sandy_Mulch.png"
            } 
        }
    },

    {
        id: "qualot",

        name: "Qualot Berry",

        image: "images/Qualot_Berry.png",

        description:
            "Lowers the Pokemon's Defense EVs by 10, while raising friendship. Cannot be eaten during battles.",

        flavors: [
            { name: "sour", value: 10},
            { name: "spicy", value: 10},
            { name: "sweet", value: 10}
        ],

        bait: {
            category: "EV",
            target: "Defense",
            chance: 100,
        },

        mutation: {
            parents: [
                "Magost Berry",
                "Roseli Berry"
            ],
             mulch: {
                name: "Humid Mulch",
                image: "images/Humid_Mulch.png"
            } 
        }
    },

  {
        id: "leppa",

        name: "Leppa Berry",

        image: "images/Leppa_Berry.png",

        description:
            "Restores 10 PP to the first move that reaches 0 PP.",

        flavors: [
            { name: "bitter", value: 10 },
            { name: "sour", value: 10 },
            { name: "spicy", value: 10 },
            { name: "sweet", value: 10 }
        ],

        bait: {
            category: "Level",
            chance: 100,
            amount: 5
        },

        mutation: {
            groups: [
                {
                    type: "required",
                    berries: [
                        "Oran Berry"
                    ]
                },
                {
                    type: "oneOf",
                    berries: [
                        "Razz Berry",
                        "Bluk Berry",
                        "Nanab Berry",
                        "Wepear Berry",
                        "Pinap Berry"
                    ]
                }
            ],

            mulch: {
                name: "Loamy",
                image: "images/loamy_mulch.png"
            }
        }
    },
 
    {
        id: "durin",

        name: "Durin Berry",

        image: "images/Durin_Berry.png",

        description:
            "Cannot be eaten during battle.",

        flavors: [
            { name: "bitter", value: 30 },
            { name: "sour", value: 10 }
        ],

        bait: {
            category: "Nature",
            target: "Sp. Def",
            chance: 100,
        },
        
        mutation: {
            parents: [
                "Rabuta Berry",
                "Babiri Berry"
            ],
             mulch: {
                name: "Peat Mulch",
                image: "images/Peat_Mulch.png"
            } 
        }
    },

    {
        id: "kee",

        name: "Kee Berry",

        image: "images/Kee_Berry.png",

        description:
            "Raises holder's Defense stat by 1 stage after it is hit by a physical attack.",

        flavors: [
            { name: "bitter", value: 10 },
            { name: "dry", value: 30 },
            { name: "sour", value: 10 },
            { name: "spicy", value: 30 },
            { name: "sweet", value: 10 }
        ],

        bait: {
            category: "Gender",
            target: "Female",
            chance: 25,
        },

        mutation: {
            parents: [
                "Enigma Berry",
                "Kasib Berry"
            ],
             mulch: {
                name: "Peat Mulch",
                image: "images/Peat_Mulch.png"
            } 
        }
    },

    {
        id: "touga",

        name: "Touga Berry",

        image: "images/Touga_Berry.png",

        description:
            "Holder is cured if it is confused.",

        flavors: [
            { name: "dry", value: 10 },
            { name: "spicy", value: 20 }
        ],

        bait: {
            category: "Nature",
            target: "Attack",
            chance: 75,
        },
        
       mutation: {
            parents: [
                "Figy Berry",
                "Razz Berry"
            ],
             mulch: {
                name: "Peat Mulch",
                image: "images/Peat_Mulch.png"
            } 
        }
    },

    {
        id: "aspear",

        name: "Aspear Berry",

        image: "images/Aspear_Berry.png",

        description:
            "Holder is cured if it is frozen.",

        flavors: [
            { name: "sour", value: 10 }
        ],

        bait: {
            category: "EggGroup",

            entries: [
                {
                    target: "Water 1",
                    chance: 100,
                    multiplier: 10
                },
                {
                    target: "Water 2",
                    chance: 100,
                    multiplier: 10
                }
            ]
        }
    },

    {
        id: "pinap",

        name: "Pinap Berry",

        image: "images/Pinap_Berry.png",

        description:
            "Cannot be eaten during battles.",

        flavors: [
            { name: "sour", value: 10 },
            { name: "spicy", value: 5 }
        ],

        bait: {
            category: "Nature",
            target: "Defense",
            chance: 25,
        }
    },
    
    {
        id: "starf",

        name: "Starf Berry",

        image: "images/Starf_Berry.png",

        description:
            "Raises a random stat by 2 when at 1/4 max HP or less.",

        flavors: [
            { name: "bitter", value: 10 },
            { name: "dry", value: 10 },
            { name: "sour", value: 30 },
            { name: "spicy", value: 30 },
            { name: "sweet", value: 30 }
        ],

        bait: {
            category: "Shiny",
            chance: 100,
            multiplier: 5
        },

        mutation: {
            groups: [
                {
                    type: "required",
                    berries: [
                        "Pomeg Berry"
                    ]
                },
                {
                    type: "oneOf",
                    berries: [
                        "Tamato Berry",
                        "Kelpsy Berry",
                        "Qualot Berry",
                        "Hondew Berry",
                        "Grepa Berry"
                    ]
                }
            ],

            mulch: {
                name: "Loamy Mulch",
                image: "images/Loamy_Mulch.png"
            }
        }
    },

    {
        id: "shuca",

        name: "Shuca Berry",

        image: "images/Shuca_Berry.png",

        description:
            "Halves damage taken from a supereffective Ground-type move.",

        flavors: [
            { name: "spicy", value: 10 },
            { name: "sweet", value: 15 }
        ],

        bait: {
            category: "Type",
            target: "Ground",
            multiplier: 10,
            chance: 100,
        }
    },

    {
        id: "petaya",

        name: "Petaya Berry",

        image: "images/Petaya_Berry.png",

        description:
            "Raises holder's Sp. Atk by 1 stage when at 1/4 max HP or less.",

        flavors: [
            { name: "bitter", value: 30},
            { name: "sour", value: 10},
            { name: "spicy", value: 30}
        ],

        bait: {
            category: "IV",
            target: "Sp. Atk",
            chance: 100,
            amount: 5
        },
        
        mutation: {
            parents: [
                "Durin Berry",
                "Hondew Berry"
            ],
             mulch: {
                name: "Sandy Mulch",
                image: "images/Sandy_Mulch.png"
            } 
        }
    },

    {
        id: "eggant",

        name: "Eggant Berry",

        image: "images/Eggant_Berry.png",

        description:
            "Holder is cured if it is infatuated.",

        flavors: [
            { name: "bitter", value: 5 },
            { name: "dry", value: 5 },
            { name: "sour", value: 5 },
            { name: "spicy", value: 5 },
            { name: "sweet", value: 5 }
        ],

        bait: {
            category: "EggGroup",

            entries: [
                {
                    target: "Ditto",
                    chance: 100,
                    multiplier: 10
                }
            ]
        },

        mutation: {
            groups: [
                {
                    type: "required",
                    berries: [
                        "Leppa Berry"
                    ]
                },
                {
                    type: "oneOf",
                    berries: [
                        "Figy Berry",
                        "Wiki Berry",
                        "Mago Berry",
                        "Aguav Berry",
                        "Iapapa Berry"
                    ]
                }
            ],

            mulch: {
                name: "Humid Mulch",
                image: "images/humid_mulch.png"
            }
        }
    },

    {
        id: "grepa",

        name: "Grepa Berry",

        image: "images/Grepa_Berry.png",

        description:
            "Lowers the Pokemon's Sp. Def EVs by 10, while raising the friendship. Cannot be eaten during battles.",

        flavors: [
            { name: "dry", value: 10},
            { name: "sour", value: 10},
            { name: "sweet", value: 10}
        ],

        bait: {
            category: "EV",
            target: "Sp. Def",
            chance: 100,
        },
        
        mutation: {
            parents: [
                "Nomel Berry",
                "Yache Berry"
            ],
             mulch: {
                name: "Peat Mulch",
                image: "images/Peat_Mulch.png"
            } 
        }
    },

    {
        id: "nanab",

        name: "Nanab Berry",

        image: "images/Nanab_Berry.png",

        description:
            "Cannot be eaten during battles.",

        flavors: [
            { name: "bitter", value: 5},
            { name: "sweet", value: 10}
        ],

        bait: {
            category: "Nature",
            target: "Speed",
            chance: 25,
        }
    },

    {
        id: "charti",

        name: "Charti Berry",

        image: "images/Charti_Berry.png",

        description:
            "Halves damage taken from a supereffective Rock-type attack.",

        flavors: [
            { name: "dry", value: 20},
            { name: "spicy", value: 10}
        ],

        bait: {
            category: "Type",
            target: "Rock",
            multiplier: 10,
            chance: 100,
        }
    },

    {
        id: "micle",

        name: "Micle Berry",

        image: "images/Micle_Berry.png",

        description:
            "Holder's next move has 1.2x accuracy when at 1/4 max HP or less.",

        flavors: [
            { name: "dry", value: 40},
            { name: "sweet", value: 10}
        ],

        bait: {
            category: "Mark",
            multiplier: 5,
            chance: 100,
        },

        mutation: {
            parents: [
                "Pamtre Berry",
                "Kebia Berry"
            ],
             mulch: {
                name: "Loamy Mulch",
                image: "images/Loamy_Mulch.png"
            } 
        }
    },

    {
        id: "lum",

        name: "Lum Berry",

        image: "images/Lum_Berry.png",

        description:
            "Holder cures itself if it has a non-volatile status or is confused.",

        flavors: [
            { name: "bitter", value: 10 },
            { name: "dry", value: 10 },
            { name: "spicy", value: 10 },
            { name: "sweet", value: 10 }
        ],

        bait: {
            category: "EggGroup",

            entries: [
                {
                    target: "Dragon",
                    chance: 100,
                    multiplier: 10
                },
                {
                    target: "Monster",
                    chance: 100,
                    multiplier: 10
                }
            ]
        },

        mutation: {
            groups: [
                {
                    type: "required",
                    berries: [
                        "Oran Berry"
                    ]
                },
                {
                    type: "oneOf",
                    berries: [
                        "Cheri Berry",
                        "Chesto Berry",
                        "Pecha Berry",
                        "Rawst Berry",
                        "Aspear Berry"
                    ]
                }
            ],

            mulch: {
                name: "Humid",
                image: "images/humid_mulch.png"
            }
        }
    },


    {
        id: "rawst",

        name: "Rawst Berry",

        image: "images/Rawst_Berry.png",

        description:
            "Holder is cured if it is burned.",

        flavors: [
            { name: "bitter", value: 10 }
        ],

        bait: {
            category: "EggGroup",

            entries: [
                {
                    target: "Field",
                    chance: 100,
                    multiplier: 10
                }
            ]
        }
    },

    {
        id: "cornn",

        name: "Cornn Berry",

        image: "images/Cornn_Berry.png",

        description:
            "Cannot be eaten during battles.",

        flavors: [
            { name: "dry", value: 20 },
            { name: "sweet", value: 10 }
        ],

        bait: {
            category: "Nature",
            target: "Sp. Atk",
            chance: 75,
        },

        mutation: {
            parents: [
                "Wiki Berry",
                "Bluk Berry"
            ],
             mulch: {
                name: "Loamy Mulch",
                image: "images/Loamy_Mulch.png"
            } 
        }
    },

    {
        id: "kelpsy",

        name: "Kelpsy Berry",

        image: "images/Kelpsy_Berry.png",

        description:
            "Lowers the Pokemon's Attack EVs by 10, while raising friendship. Cannot be eaten during battles.",

        flavors: [
            { name: "bitter", value: 10 },
            { name: "dry", value: 10 },
            { name: "sour", value: 10 }
        ],

        bait: {
            category: "EV",
            target: "Attack",
            chance: 100,
        },

        mutation: {
            parents: [
                "Cornn Berry",
                "Rindo Berry"
            ],
             mulch: {
                name: "Coarse Mulch",
                image: "images/Coarse_Mulch.png"
            } 
        }
    },
];