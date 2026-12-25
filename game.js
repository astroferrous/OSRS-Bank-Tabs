"use strict";
const TIERS = [
  { name: "Easy", square: "🟩" },
  { name: "Medium", square: "🟨" },
  { name: "Hard", square: "🟦" },
  { name: "Elite", square: "🟪" },
];
const LIVES = 4;
const $ = (id) => document.getElementById(id);

// The daily puzzle cycles through the list, changing at local midnight.
function todaysPuzzle() {
  const now = new Date();
  const day = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000;
  return day % PUZZLES.length;
}

const today = todaysPuzzle();
let state;

function shuffled(list) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const groups = () => PUZZLES[state.puzzle].groups;
// Every icon is loaded once up front and its element reused, so tiles never
// flash blank. "Drakan's medallion" uses icons/drakans-medallion.png.
const icons = new Map();
for (const item of PUZZLES.flatMap((puzzle) => puzzle.groups.flatMap((group) => group.items))) {
  const img = new Image();
  const slug = item.toLowerCase().replaceAll("'", "").replace(/[^a-z0-9]+/g, "-");
  img.alt = ""; // The name is always written next to it.
  img.decoding = "sync";
  img.src = "icons/" + slug + ".png";
  icons.set(item, img);
}

const tierOf = (item) => groups().findIndex((group) => group.items.includes(item));

function start(puzzle) {
  state = {
    puzzle,
    items: shuffled(PUZZLES[puzzle].groups.flatMap((group) => group.items)),
    selected: new Set(),
    solved: [], // tiers, in the order they are shown
    guesses: [],
    lives: LIVES,
    over: false,
  };
  $("message").textContent = "";
  $("copy").textContent = "Copy result";
  render();
}

function render() {
  $("bank-title").textContent = "The Bank of Gielinor: puzzle " + (state.puzzle + 1);

  $("picker").replaceChildren(
    ...PUZZLES.map((_, i) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = i + 1;
      button.setAttribute("aria-label", "Puzzle " + (i + 1));
      if (i === state.puzzle) button.setAttribute("aria-current", "true");
      button.addEventListener("click", () => {
        start(i);
        $("picker").children[i].focus();
      });
      return button;
    }),
  );

  $("solved").replaceChildren(
    ...state.solved.map((tier) => {
      const group = groups()[tier];
      const row = document.createElement("div");
      row.className = "tab tier-" + tier;
      const line = (tag, text) => {
        const el = document.createElement(tag);
        el.textContent = text;
        row.append(el);
      };
      line("small", TIERS[tier].name);
      line("h3", group.label);
      const strip = document.createElement("div");
      strip.className = "icons";
      strip.append(...group.items.map((item) => icons.get(item)));
      row.append(strip);
      line("p", group.items.join(", "));
      if (group.note) line("p", "(" + group.note + ")");
      return row;
    }),
  );

  $("grid").replaceChildren(
    ...state.items.map((item) => {
      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "tile";
      const name = document.createElement("span");
      name.textContent = item;
      tile.append(icons.get(item), name);
      tile.addEventListener("click", () => toggle(item));
      return tile;
    }),
  );

  $("grid").hidden = state.items.length === 0;
  $("play").hidden = state.over;
  $("result").hidden = !state.over;
  $("share-text").textContent = state.over ? shareText() : "";
  showLives();
  refreshSelection();
}

function showLives() {
  const pips = document.createElement("span");
  pips.className = "pips";
  pips.setAttribute("role", "img");
  pips.setAttribute("aria-label", String(state.lives));
  for (let i = 0; i < LIVES; i++) {
    const pip = document.createElement("i");
    if (i >= state.lives) pip.className = "lost";
    pips.append(pip);
  }
  $("lives").replaceChildren("Mistakes left: ", pips);
}

// Updates tiles in place so keyboard focus stays put.
function refreshSelection() {
  for (const tile of $("grid").children) {
    tile.setAttribute("aria-pressed", String(state.selected.has(tile.textContent)));
  }
  $("submit").disabled = state.selected.size !== 4;
  $("clear").disabled = state.selected.size === 0;
}

function toggle(item) {
  if (state.over) return;
  if (state.selected.has(item)) state.selected.delete(item);
  else if (state.selected.size < 4) state.selected.add(item);
  $("message").textContent = "";
  refreshSelection();
}

function solve(tier) {
  state.solved.push(tier);
  state.items = state.items.filter((item) => tierOf(item) !== tier);
}

function submit() {
  if (state.over || state.selected.size !== 4) return;
  const guess = [...state.selected].sort();
  if (state.guesses.some((old) => old.join("|") === guess.join("|"))) {
    $("message").textContent = "You already tried that.";
    return;
  }
  state.guesses.push(guess);

  const counts = [0, 0, 0, 0];
  for (const item of guess) counts[tierOf(item)]++;
  const best = Math.max(...counts);

  if (best === 4) {
    const tier = counts.indexOf(4);
    solve(tier);
    state.selected.clear();
    state.over = state.solved.length === 4;
    $("message").textContent = state.over ? "Bank sorted!" : "Correct: " + groups()[tier].label + ".";
    render();
  } else {
    state.lives--;
    $("message").textContent = best === 3 ? "One away!" : "Those don't belong together.";
    if (state.lives === 0) {
      state.over = true;
      state.selected.clear();
      groups().forEach((_, tier) => {
        if (!state.solved.includes(tier)) solve(tier);
      });
      $("message").textContent = "Oh dear, you are out of guesses! Here are the answers.";
      render();
    } else {
      showLives();
      return; // Keep the selection so one item can be swapped.
    }
  }
  if (state.over) $("copy").focus();
  else $("grid").firstElementChild.focus();
}

function shareText() {
  const rows = state.guesses.map((guess) => guess.map((item) => TIERS[tierOf(item)].square).join(""));
  const score = state.lives === 0 ? "X" : LIVES - state.lives;
  return ["Bank Tabs #" + (state.puzzle + 1), "Mistakes: " + score + "/" + LIVES, ...rows].join("\n");
}

$("shuffle").addEventListener("click", () => {
  state.items = shuffled(state.items);
  render();
});
$("clear").addEventListener("click", () => {
  state.selected.clear();
  refreshSelection();
});
$("submit").addEventListener("click", submit);
$("copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText($("share-text").textContent);
    $("copy").textContent = "Copied!";
  } catch {
    // No clipboard access: select the text for a manual copy.
    getSelection().selectAllChildren($("share-text"));
    $("copy").textContent = "Press Ctrl+C";
  }
});
$("again").addEventListener("click", () => start(state.puzzle));
$("next").addEventListener("click", () => start((state.puzzle + 1) % PUZZLES.length));

start(today);
