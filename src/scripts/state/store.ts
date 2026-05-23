export type task = {
    orbit: number
    name: string
    important: '1' | '2' | '3'
    createdAt: number
    deadline: number
    description: string
    done: boolean
    id: number
}

class ConfigureStore<T> {
    private static instance: ConfigureStore<any> | null = null;
    private state: any = null;

    private constructor(initialState: T) {
        this.state = initialState;
    }

    static getInstance<T>(initialState: T) {
        if (!ConfigureStore.instance) {
            ConfigureStore.instance = new ConfigureStore(initialState);
        }

        return ConfigureStore.instance;
    }

    getState() {
        return {...this.state}
    }
}

export default ConfigureStore.getInstance