import { useMemo, type ReactNode } from 'react'
import { Provider } from 'react-redux'
import { createStore } from './store'

export default function App(): ReactNode {
    const store = useMemo(() => createStore(), [])

    return (
        <Provider store={store}>
            <div>123</div>
        </Provider>
    )
}
