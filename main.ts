import { mkdir, writeFile } from "node:fs/promises";

const plan = [
  "1. Ladle one-third of the soup into a container and freeze it as a salty base for later; this keeps the pot from overflowing.",
  "2. Stir in 750 ml hot water and 400 g diced potato. Simmer 12 minutes, until the potato is tender.",
  "3. Add 1 teaspoon lemon juice or vinegar and 1/2 teaspoon sugar. Taste; repeat only the acid if it still bites.",
  "4. Serve over unsalted rice or torn bread, with a spoon of plain yogurt if you have it; tell guests it is a rustic broth and mean it.",
  "Why it works: dilution lowers the salt in every spoonful, while acid, sweetness and starch soften how salty it tastes.",
].join("\n");

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", plan + "\n", "utf8");
console.log(plan.split(/\s+/).length, "words", plan.length, "chars");
