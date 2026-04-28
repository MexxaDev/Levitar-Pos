import { readFileAsText } from './helpers.js';

export async function importFromJSON(file, db) {
  const text = await readFileAsText(file);
  const data = JSON.parse(text);

  const storeNames = Object.keys(data);
  for (const store of storeNames) {
    const items = data[store];
    if (!Array.isArray(items)) continue;

    await db.clearStore(store);
    for (const item of items) {
      await db.add(store, item);
    }
  }

  return storeNames;
}
