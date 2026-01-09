import { NotFoundError } from '../entities/errors';
import { categoriesRepository } from '../repos/categories';
import type CategoriesRepositoryInterface from '../repos/categories/interface';

class CategoriesService {
	constructor(private readonly repository: CategoriesRepositoryInterface) {}

	async get(id: number) {
		const category = await this.repository.get(id);

		if (!category) {
			throw new NotFoundError('Category not found');
		}

		return category;
	}

    async all() {
        return await this.repository.all()
    }

    async store(data: {name: string}) {
        //TODO: check for authorization

        this.repository.store(data)
    }
}

export const categoriesService = new CategoriesService(categoriesRepository);
