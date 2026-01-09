import type { RequestEvent } from "@sveltejs/kit";

export const isLoggedIn = (event: RequestEvent) => {
    const token = event.locals.token

    //TODO: check in db if this token is valid
}
