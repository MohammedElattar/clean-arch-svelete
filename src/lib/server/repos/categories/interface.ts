import data from '$lib/server/data';
import type EntityGetterRepositoryInterface from '$lib/server/entities/interfaces/entity-getter';

export default interface CategoriesRepositoryInterface extends EntityGetterRepositoryInterface<
	(typeof data)[number]
> {
    store(payload: {name: string}): Promise<void> 
}
