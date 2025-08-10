import { todoService } from '../../services/todo.service.js'

export const SET_IS_LOADING = 'SET_IS_LOADING'
export const SET_TODOS = 'SET_TODOS'
export const SET_DONE_TODOS_PERCENT = 'SET_DONE_TODOS_PERCENT'
export const SET_MAX_PAGE = 'SET_MAX_PAGE'
export const ADD_TODO = 'ADD_TODO'
export const REMOVE_TODO = 'REMOVE_TODO'
export const UPDATE_TODO = 'UPDATE_TODO'
export const SET_FILTER_BY = 'SET_FILTER_BY'

const initialState = {
    todos: [],
    filterBy: todoService.getDefaultFilter(),
    doneTodosPercent: 0,
    maxPage: 0,
    isLoading: false,
}

export function todosReducer(state = initialState, cmd) {

    switch (cmd.type) {

        case SET_TODOS:
            return { ...state, todos: cmd.todos }
        case ADD_TODO:
            return { ...state, todos: [cmd.todo, ...state.todos] }
        case REMOVE_TODO:
            return { ...state, todos: state.todos.filter(todo => todo._id !== cmd.todoId) }
        case UPDATE_TODO:
            return { ...state, todos: state.todos.map(todo => todo._id === cmd.todo._id ? cmd.todo : todo) }
        case SET_FILTER_BY:
            return {
                ...state,
                filterBy: { ...state.filterBy, ...cmd.filterBy }
            }
        case SET_DONE_TODOS_PERCENT:
            return { ...state, doneTodosPercent: cmd.doneTodosPercent }
        case SET_MAX_PAGE:
            return { ...state, maxPage: cmd.maxPage }

        default:
            return state

    }
}