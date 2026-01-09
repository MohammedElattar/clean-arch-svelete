import { WithErrorHandling } from '$lib/server/helpers/with-error-handling';
import { categoriesService } from '$lib/server/services/categories';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	return await WithErrorHandling(async () => {
        const categories = await categoriesService.all()

		return { categories };
    });
};

export const actions: Actions = {
    default: async (event) => {
        const data = await event.request.formData()
    }
}
