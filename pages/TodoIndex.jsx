const { useEffect, useState } = React
const { useSelector, useDispatch } = ReactRedux
const { Link, useSearchParams } = ReactRouterDOM

import { TodoFilter } from "../cmps/TodoFilter.jsx"
import { TodoList } from "../cmps/TodoList.jsx"
import { loadTodos, removeTodo, saveTodo, setFilterSort } from '../store/actions/todo.actions.js'
import { changeBalance } from '../store/actions/user.actions.js'
import { showErrorMsg, showSuccessMsg } from "../services/event-bus.service.js"
import { TodoSort } from '../cmps/TodoSort.jsx'
import { todoService } from '../services/todo.service.js'
import { PaginationBtns } from "../cmps/PaginationBtns.jsx"
import { utilService } from "../services/util.service.js"

export function TodoIndex() {
    const todos = useSelector((storeState) => storeState.todosModule.todos)
    const isLoading = useSelector(storeState => storeState.todosModule.isLoading)

    const [searchParams, setSearchParams] = useSearchParams()
    const filterBy = useSelector((storeState) => storeState.todosModule.filterBy)
    const maxPage = useSelector((storeState) => storeState.todosModule.maxPage)

    useEffect(() => {
        const defaultFilter = todoService.getFilterFromSearchParams(searchParams)
        onSetFilterSort({ ...defaultFilter })
    }, [])

    useEffect(() => {
        setSearchParams(utilService.getTruthyValues(filterBy))
        loadTodos(filterBy)
            .catch(() => {
                showErrorMsg('Could not load todos')
            })

    }, [filterBy])

    function onRemoveTodo(todoId) {
        const ans = confirm('Do you want to delete this todo?')
        if (!ans) return
        
        removeTodo(todoId)
            .then(() => {
                console.log('removed todo ' + todoId);
                showSuccessMsg(`Removed todo with ${todoId} id successfully`)
            })
            .catch(() => showErrorMsg('Had trouble removing the todo'))
    }

    function onToggleTodo(todo) {
        const todoToSave = { ...todo, isDone: !todo.isDone }
        saveTodo(todoToSave)
            .then(() => {
                showSuccessMsg(`Updated ${todoToSave.txt} successfully`)
                if (todoToSave.isDone) {
                    return changeBalance(10)
                }
            })
            .catch(() => showErrorMsg('Had trouble updating the todo'))
    }

    function onSetFilterSort(filterSort) {
        setFilterSort({ ...filterSort })
    }

    function onChangePageIdx(diff) {
        let newPageIdx = +filterBy.pageIdx + diff
        if (newPageIdx < 0) newPageIdx = maxPage - 1
        if (newPageIdx >= maxPage) newPageIdx = 0
        onSetFilterSort({ ...filterBy, pageIdx: newPageIdx, })
    }

    // if (isLoading) return <div>Loading...</div>
    return (
        <section className="todo-index">
            <TodoFilter filterBy={filterBy} onSetFilterBy={onSetFilterSort} />
            <TodoSort filterBy={filterBy} onSetFilterBy={onSetFilterSort} />

            <PaginationBtns filterSortBy={filterBy} onChangePageIdx={onChangePageIdx} />
            <Link to="/todo/edit" className="add-todo-btn btn" >Add Todo</Link>
            {isLoading
                ? <div>Loading...</div>
                : <TodoList todos={todos} onRemoveTodo={onRemoveTodo} onToggleTodo={onToggleTodo} />
            }
            {/* <TodoList todos={todos} onRemoveTodo={onRemoveTodo} onToggleTodo={onToggleTodo} /> */}
        </section>
    )
}