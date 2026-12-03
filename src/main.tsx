
import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import './lesson-components.css'
import './city.css'
import './dark-theme.css'
import { installSoundEffects } from './lib/soundEffects'
import { installBackgroundMusic } from './lib/backgroundMusic'

installSoundEffects()
installBackgroundMusic()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
