export default interface EntityGetterRepositoryInterface<T> {
    all: () => Promise<T[]>
    get: (id: number) => Promise<T |undefined>
}
