import { error } from '@sveltejs/kit';
import { NotFoundError } from '../entities/errors';

export const WithErrorHandling = async <T>(func: () => Promise<T>) => {
	try {
		return await func();
	} catch (e) {
		if (e instanceof NotFoundError) {
			throw error(404, e.message);
		}

        console.debug(`Unexpected error happend ${e}`)

		throw error(500, e instanceof Error ? e.message : 'Something went wrong');
	}
};
