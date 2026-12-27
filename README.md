# Weekly Meal Planner

A one-page app for planning breakfast, lunch and dinner for a week. It builds the shopping list from the plan.

**Live site:** https://weekly-meal-planner-one-delta.vercel.app

## Run it on your computer

You need Node.js and pnpm.

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000.

## What it does

- Search recipes by name, filter by diet and cooking time, and sort them.
- Add, move, swap and remove meals by dragging, tapping or using the keyboard.
- Build one shopping list from every planned meal.
- Add your own recipes, with error messages next to the fields.
- Undo any change to the week.
- Keep the plan, your recipes and the ticked items when you refresh the page.
- Show clear loading, empty and error screens.

## How to see the loading, error and empty states

- **Loading:** in Chrome DevTools, set the Network tab to 3G and refresh.
- **Error:** in the Network tab, block the `/api/recipes` request and refresh. Unblock it and press "Try again" to recover.
- **Empty:** search for "zzz", or open the app before you plan any meals.

## Built with

- Next.js, React and TypeScript.
- Tailwind CSS, with my own colours, fonts and sizes in `src/styles/token.css`. I did not use a theme or a UI kit.
- `class-variance-authority` for components with several looks, such as the button.
- Biome and ESLint for formatting and code checks.

## Design decisions

- **The recipes and the week sit side by side on a desktop.** On a wide screen, the shopping list is next to them too, so you see each change straight away.
- **Phones get tabs instead of a long page.** Plan, Recipes and Shopping are within reach of your thumb, and the plan shows one day at a time.
- **Dragging is never the only way.** Dropping, tapping and pressing Enter all run the same function.
- **Undo instead of "Are you sure?" messages.** Planning is quicker when a mistake is easy to reverse.
- **A meal is never lost by accident.** Moving a meal onto another one swaps them. Adding a recipe to a full slot replaces the old one, and Undo brings it back.
- **Each colour has a job.** Yellow is for the main action, green shows the selected meal, and peach holds the selected meal's details and the shopping list.

## How the code is organised

| Folder | What is in it |
|---|---|
| `src/app` | The pages and the recipes API |
| `src/components` | One component in each file, grouped into `planner`, `recipes`, `shopping` and `shared` |
| `src/hooks` | `useSavedState`, which works like `useState` and also saves to the browser |
| `src/lib` | Plain functions for filtering, the plan, the form and the shopping list |
| `src/data` | The recipes and the photo credits |
| `src/styles` | The design tokens and base styles |

- **The meal planner component holds the shared state.** `useState` is enough for one page, so I did not add a state library.
- **The plan only stores a recipe id for each meal.** The shopping list is worked out from the plan, so the two always match.
- **The functions in `lib` do not use React.** This makes them easy to read and test.
- **The recipes load from `/api/recipes`.** The page treats the data as if it came from a real server, so it handles slow and failed requests.
- **The plan is saved in the browser with `localStorage`.** There are no accounts, so each visitor has their own plan.

## How I handled missing or unusual data

- **No cooking time:** the recipe shows "Time not listed", goes last when you sort by time, and is hidden when you filter by time.
- **No diet information:** the recipe is hidden when you filter by diet, because the app can't be sure that it fits.
- **No amount for an ingredient:** the shopping list shows "to taste".
- **Different units:** g and kg are added together, and so are ml and l, and tsp and tbsp. Units that can't be combined are shown side by side.
- **No photo:** the recipe shows its first letter.
- **Servings:** amounts are not scaled, as the brief asked.

## Not completed

- The plan stays in one browser. It does not follow you to another device.
- Undo only works until you refresh the page.
- You can't edit or delete a recipe that you added.
- Dragging uses the browser's own drag and drop, which may not work with a finger on every phone. Tapping does the same job there.
- There are no automated tests in the repo.

## What I would improve

1. Add tests, starting with the shopping list.
2. Let people edit and delete their own recipes.
3. Add accounts and a database, so people can open their plan on any device.
4. Let people plan more than one week.

## Use of AI

I used Claude to help with the design, to guide me through the code, and to test and review my work. I built the project step by step and can explain and change every part of it.

## Photos

The photos are from Flickr.