import { writable } from "svelte/store";

// Artikel dat vanuit de catalogus wordt aangevraagd; het formulier in de footer neemt het over.
export const requested = writable(null);
