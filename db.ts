import type { Task } from "./src/scripts/state/store";

const tasks: Task[] = [
    {
        id: 1,
        name: 'Task 1',
        important: '1',
        createdAt: Date.now(),
        deadline: 34567823456645,
        description: 'Description 1',
        done: false,
        orbit: 25
    },
    {
        id: 2,
        name: 'Task 2',
        important: '2',
        createdAt: 0,
        deadline: 0,
        description: 'Description 2',
        done: false,
        orbit: 40
    },
    {
        id: 3,
        name: 'Task 3',
        important: '3',
        createdAt: 0,
        deadline: 0,
        description: 'Description 3',
        done: false,
        orbit: 55
    }
]

export default tasks