import { computed, ref, type MaybeRefOrGetter, toValue } from "vue";
import type { CampusEvent, Category } from "../types";

export function useEventFilters(events: MaybeRefOrGetter<CampusEvent[]>) {
  const search = ref("");
  const category = ref<Category | "all">("all");

  const visible = computed(() => {
    let result = toValue(events);

    const query = search.value.trim().toLowerCase();
    if (query) {
      result = result.filter(
        (e) =>
          e.title.toLowerCase().includes(query) ||
          e.location.toLowerCase().includes(query)
      );
    }

    if (category.value !== "all") {
      result = result.filter((e) => e.category === category.value);
    }

    return result;
  });

  return { search, category, visible };
}