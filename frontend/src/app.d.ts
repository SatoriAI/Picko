// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		interface PageState {
			/** The homepage just created this event and sent its organizer to the event page. */
			created?: boolean;
		}
		// interface Platform {}
	}
}

export {};
