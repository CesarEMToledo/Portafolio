/**
 * Picks a capped preview of items for a homepage teaser grid, spread
 * evenly across categories instead of just taking the first N in data
 * order (which could show 8 items from the same category and none of
 * the others).
 *
 * How it works: round-robin across categories in the order they first
 * appear — one item from each category per round — until `cap` items
 * are collected or every category has been exhausted. If a category
 * runs out early, later rounds simply skip it and keep pulling from
 * whichever categories still have items, so a category with lots of
 * entries naturally fills the remaining slots instead of leaving gaps.
 *
 * Used by the "Certificados" and "Herramientas" homepage sections —
 * both grow over time and both group their items by category, so both
 * need the same "a few of everything, not just the first category" teaser.
 */
export function pickPreviewByCategory<T>(
  items: T[],
  getCategoryId: (item: T) => string,
  cap: number,
): T[] {
  const byCategory = new Map<string, T[]>()
  for (const item of items) {
    const categoryId = getCategoryId(item)
    const bucket = byCategory.get(categoryId)
    if (bucket) {
      bucket.push(item)
    } else {
      byCategory.set(categoryId, [item])
    }
  }

  const categoryIds = Array.from(byCategory.keys())
  const result: T[] = []

  let round = 0
  let addedThisRound = true
  while (result.length < cap && addedThisRound) {
    addedThisRound = false
    for (const categoryId of categoryIds) {
      const bucket = byCategory.get(categoryId)!
      if (round < bucket.length) {
        result.push(bucket[round])
        addedThisRound = true
        if (result.length >= cap) break
      }
    }
    round++
  }

  return result
}
