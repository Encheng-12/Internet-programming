import { computed, ref, type Ref } from "vue";
import type { CampusEvent, Category } from "../types";

// TODO E1 (refactor): move the filtering logic from week 4's EventList.vue here,
// so any page can reuse it. Return { search, category, visible }.
// The test "filters the list with the search box" in EventsPage.test.ts checks it.
export function useEventFilters(events: Ref<CampusEvent[]>) {
  const search = ref("");
  const category = ref<Category | "all">("all");

  const visible = computed(() => {
    let result = events.value;

    // Filter by search query (title or location, case-insensitive)
    const query = search.value.trim().toLowerCase();
    if (query) {
      result = result.filter(
        (e) =>
          e.title.toLowerCase().includes(query) ||
          e.location.toLowerCase().includes(query)
      );
    }

    // Filter by category if not "all"
    if (category.value !== "all") {
      result = result.filter((e) => e.category === category.value);
    }

    return result;
  });

  return { search, category, visible };
}