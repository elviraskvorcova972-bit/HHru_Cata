import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@mantine/core/styles.css'
import './styles/reset.scss'
import App from './App'
import { MantineProvider } from '@mantine/core'
import { Providers } from './app/providers.tsx'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Providers>
      <MantineProvider>
        <App />
      </MantineProvider>
    </Providers>
  </StrictMode>,
)
