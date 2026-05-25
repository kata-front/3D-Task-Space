import tasks from "../../../db";
import type { Task } from "../state/store";

class StorageApi {
    private static subscribers: Array<() => void> = []
    private static tasks: Task[] = tasks;// JSON.parse(localStorage.getItem('tasks') || '[]');

    static subscribe(callback: () => void) {
        this.subscribers.push(callback);
    }
    static getTasks(): Task[] {
        return [...StorageApi.tasks]
    }


    static setTasks(tasks: Task[]): void {
        localStorage.setItem('tasks', JSON.stringify(tasks));
        StorageApi.tasks = tasks;
        this.subscribers.forEach(callback => callback());
    }

    static compliteTask(taskId: number) {
        const tasks = StorageApi.getTasks();
        const task = tasks.find(task => task.id === taskId);
        if (task) {
            task.done = !task.done;
            StorageApi.setTasks(tasks);
        }

        this.subscribers.forEach(callback => callback());
    }
}

export default StorageApi;