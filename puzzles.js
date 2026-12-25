"use strict";
// One entry per puzzle. Groups run from easiest to hardest: Easy, Medium,
// Hard, Elite. Each group has a label and exactly four items, and no item may
// appear twice in a puzzle.
//
// Red herrings are good, but check there is only one full solution: if an item
// from group A also fits group B, nothing in B should be able to replace it in A.
// Every item needs an icon in icons/, named after it in lower case with dashes:
// "Dinh's bulwark" uses icons/dinhs-bulwark.png.
//
// The optional note explains wordplay once the group is revealed.
const PUZZLES = [
  {
    groups: [
      { label: "Fish you can eat", items: ["Lobster", "Shark", "Swordfish", "Monkfish"] },
      { label: "Teleport jewellery", items: ["Amulet of glory", "Ring of dueling", "Games necklace", "Skills necklace"] },
      { label: "Protection from Slayer monsters", items: ["Nose peg", "Earmuffs", "Facemask", "Mirror shield"] },
      {
        label: "Start with a body part",
        items: ["Chinchompa", "Headless arrow", "Armadyl godsword", "Earth rune"],
        note: "Chin, head, arm, ear",
      },
    ],
  },
  {
    groups: [
      { label: "Herbs", items: ["Ranarr weed", "Toadflax", "Kwuarm", "Avantoe"] },
      { label: "Light sources", items: ["Lit candle", "Lit torch", "Bullseye lantern", "Mining helmet"] },
      { label: "Secondary potion ingredients", items: ["Eye of newt", "Limpwurt root", "Snape grass", "White berries"] },
      {
        label: "Hide an animal",
        items: ["Leather cowl", "Battlestaff", "Grapes", "Catalytic talisman"],
        note: "Cow, bat, ape, cat",
      },
    ],
  },
  {
    groups: [
      { label: "Slayer monster drops", items: ["Abyssal whip", "Granite maul", "Dark bow", "Occult necklace"] },
      { label: "God Wars Dungeon drops", items: ["Bandos tassets", "Saradomin sword", "Armadyl crossbow", "Staff of the Dead"] },
      { label: "Untradeable combat gear", items: ["Fire cape", "Fighter torso", "Void knight top", "Dragon defender"] },
      { label: "Clue scroll rewards", items: ["Ranger boots", "Bandos platebody", "Saradomin mitre", "Armadyl bracers"] },
    ],
  },
  {
    groups: [
      { label: "Allotment crops", items: ["Potato", "Onion", "Cabbage", "Sweetcorn"] },
      { label: "Gems", items: ["Opal", "Jade", "Red topaz", "Onyx"] },
      { label: "Mined with a pickaxe", items: ["Coal", "Clay", "Granite", "Pay-dirt"] },
      {
        label: "Hide a number",
        items: ["Limestone", "Bones", "Rotten tomato", "Kraken tentacle"],
        note: "One, one, ten, ten",
      },
    ],
  },
  {
    groups: [
      { label: "Theatre of Blood", items: ["Ghrazi rapier", "Sanguinesti staff", "Justiciar faceguard", "Avernic defender hilt"] },
      { label: "Tombs of Amascut", items: ["Osmumten's fang", "Elidinis' ward", "Masori mask", "Lightbearer"] },
      { label: "Chambers of Xeric", items: ["Elder maul", "Dragon claws", "Dinh's bulwark", "Twisted buckler"] },
      { label: "The Nightmare", items: ["Inquisitor's mace", "Nightmare staff", "Eldritch orb", "Harmonised orb"] },
    ],
  },
];
