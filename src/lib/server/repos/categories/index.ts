import data from "$lib/server/data"
import type CategoriesRepositoryInterface from "./interface"

class CategoriesRepository implements CategoriesRepositoryInterface {
    async all() {
        return data
    }

    async get(id: number) {
        return data.find(c => c.id === id)
    }

    async store(payload: { name: string }): Promise<void> {
        data.push({
            id: Date.now(),
            ...payload,
        })
    }
}

export const categoriesRepository = new CategoriesRepository
