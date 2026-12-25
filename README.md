# Bank Tabs

A daily Old School RuneScape puzzle. Sort 16 items into four hidden groups of four, with four mistakes allowed.

It is a static site with no build step. The page opens on the day's puzzle, which cycles through the list in `puzzles.js` and changes at local midnight.

## Adding a puzzle

Copy a block in `puzzles.js` and follow the rules at the top of that file. Every item needs an icon in `icons/`, named after it in lower case with dashes: "Drakan's medallion" uses `icons/drakans-medallion.png`.

## Publish on GitHub Pages

In Settings → Pages, choose Deploy from a branch, select `main` and `/ (root)`, then save.

## Assets

Item icons are from the OSRS Wiki. RuneScape and RuneScape Bold are the RuneLite fonts. Old School RuneScape belongs to Jagex. This is an unofficial fan game.
