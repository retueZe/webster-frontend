import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command }) => ({
    server: {
        port: 4000,
    },
    resolve: {
        alias: {
            '@': '/src',
            ...(command === 'build' && {
                'react': 'https://esm.sh/react@19.1.1',
                'react-dom': 'https://esm.sh/react-dom@19.1.1',
            }),
        },
    },
    plugins: [react()],
}))
