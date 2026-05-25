export type Task = {
    orbit: number
    name: string
    important: '1' | '2' | '3'
    createdAt: number
    deadline: number
    description: string
    done: boolean
    id: number
}

class ConfigureStore<T extends Task[]> {
    private static instance: ConfigureStore<any> | null = null;
    private state: Task[] = [];

    private constructor(initialState: T) {
        this.state = initialState;
    }

    static getInstance<T  extends Task[]>(initialState: T) {
        if (!ConfigureStore.instance) {
            ConfigureStore.instance = new ConfigureStore<T>(initialState);
        }

        return ConfigureStore.instance;
    }

    getState() {
        return {...this.state}
    }

    addTask(task: Task) {
        this.state.push(task)
    }
}

export default ConfigureStore.getInstance