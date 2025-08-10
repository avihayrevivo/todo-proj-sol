import { userReducer } from "./reducers/user.reducer.js"
import { todosReducer } from "./reducers/todos.reducer.js"

const { createStore, compose, combineReducers } = Redux

const rootReducer = combineReducers({
    todosModule: todosReducer,
    userModule: userReducer
})

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose
export const store = createStore(rootReducer, composeEnhancers())

window.gStore = store
