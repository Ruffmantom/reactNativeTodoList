import { create } from 'zustand'

interface TodoInterface {
    todo: string,
    id: string,
    completed: boolean
}

interface TodoStoreInterface {
    todos: TodoInterface[],
    addTodo: (title: string) => void,
    toggleTodo: (id: string) => void,
    removeTodo: (id: string) => void,
    getCompleteStatus: () => number,
}

const createId = () => {
    let str = "abcdefghijklmnopqrstuvwxyz1234567890"
    let id = ""
    for (var i = 0; i <= 10; i++) {
        id += str[Math.round(Math.random() * str.length)]
    }
    return id
}

export const useTodoStore = create<TodoStoreInterface>((set, get) => ({
    todos: [],

    addTodo: (title: string) => {
        let newTodo = <TodoInterface>{
            todo: title,
            id: createId(),
            completed: false
        }
        console.log(`Created todo for ${title}`)
        set(state => ({
            todos: [...state.todos, newTodo]
        }))

    },
    toggleTodo: (id: string) => {
        set((state) => ({
            todos: state.todos.map((todo) =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
        }))
    },
    removeTodo: (id: string) => {
        set((state) => ({
            todos: state.todos.filter((todo) =>
                todo.id !== id
            )
        }))
    },
    getCompleteStatus: () => {
        let currentTodos = get().todos
        return currentTodos.filter(t => t.completed).length
    }
}))
