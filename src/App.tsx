import { useMemo, type ReactNode } from 'react'
import { Provider } from 'react-redux'
import { createStore } from './store'
import { Main } from './components/Main'

export default function App(): ReactNode {
    const store = useMemo(() => createStore(), [])

    return (
        <Provider store={store}>
            <Main/>
        </Provider>
    )
}
