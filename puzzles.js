"use strict";
// One entry per puzzle. Groups run from easiest to hardest: Easy, Medium,
// Hard, Elite. Each group has a label and exactly four items, and no item may
// appear twice in a puzzle.
//
// Red herrings are good, but check there is only one full solution: if an item
// from group A also fits group B, nothing in B should be able to replace it in A.
// Every item needs an icon in icons/, named after it in lower case with dashes:
// "Drakan's medallion" uses icons/drakans-medallion.png.
//
// The optional note explains wordplay once the group is revealed.
const PUZZLES = [
  {
    groups: [
      {
        label: "Protection from Slayer monsters",
        items: ["Nose peg", "Earmuffs", "Facemask", "Mirror shield"],
      },
      {
        label: "Teleport you when used",
        items: ["Ectophial", "Royal seed pod", "Chronicle", "Drakan's medallion"],
      },
      {
        label: "Caught with Hunter",
        items: ["Black warlock", "Snowy knight", "Ruby harvest", "Swamp lizard"],
      },
      {
        label: "Start with a body part",
        items: ["Chinchompa", "Headless arrow", "Armadyl godsword", "Earth rune"],
        note: "Chin, head, arm, ear",
      },
    ],
  },
  {
    groups: [
      {
        label: "Light sources",
        items: ["Bullseye lantern", "Mining helmet", "Bruma torch", "Oil lamp"],
      },
      {
        label: "Herbs",
        items: ["Toadflax", "Snapdragon", "Kwuarm", "Avantoe"],
      },
      {
        label: "Secondary potion ingredients",
        items: ["Red spiders' eggs", "Limpwurt root", "Snape grass", "White berries"],
      },
      {
        label: "Hide an animal",
        items: ["Leather cowl", "Battlestaff", "Grapes", "Catalytic talisman"],
        note: "Cow, bat, ape, cat",
      },
    ],
  },
  {
    groups: [
      {
        label: "Extra damage to one kind of monster",
        items: ["Salve amulet", "Keris", "Leaf-bladed battleaxe", "Silverlight"],
      },
      {
        label: "Destroyed by its own effect",
        items: ["Ring of life", "Ring of recoil", "Phoenix necklace", "Dodgy necklace"],
      },
      {
        label: "Supplies or saves runes",
        items: ["Tome of Fire", "Kodai wand", "Bryophyta's staff", "Mist battlestaff"],
      },
      {
        label: "Can reduce the damage you take",
        items: ["Staff of the Dead", "Dinh's bulwark", "Elysian spirit shield", "Anti-dragon shield"],
      },
    ],
  },
  {
    groups: [
      {
        label: "Gems",
        items: ["Opal", "Jade", "Red topaz", "Dragonstone"],
      },
      {
        label: "Allotment crops",
        items: ["Watermelon", "Strawberry", "Sweetcorn", "Snape grass"],
      },
      {
        label: "Mined with a pickaxe",
        items: ["Sandstone", "Volcanic ash", "Pay-dirt", "Pure essence"],
      },
      {
        label: "Hide a number",
        items: ["Limestone brick", "Bones", "Rotten tomato", "Kraken tentacle"],
        note: "One, one, ten, ten",
      },
    ],
  },
  {
    groups: [
      {
        label: "Charged with Zulrah's scales",
        items: ["Serpentine helm", "Tanzanite helm", "Trident of the Swamp", "Toxic Staff of the Dead"],
      },
      {
        label: "Special attack hits more than once",
        items: ["Dragon claws", "Dragon dagger", "Dark bow", "Magic shortbow"],
      },
      {
        label: "Special attack lowers Defence",
        items: ["Dragon warhammer", "Bandos godsword", "Arclight", "Barrelchest anchor"],
      },
      {
        label: "Can heal you in combat",
        items: ["Toxic blowpipe", "Saradomin godsword", "Sanguinesti staff", "Amulet of blood fury"],
      },
    ],
  },
];
