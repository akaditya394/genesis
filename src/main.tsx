import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource/im-fell-great-primer/400.css'
import '@fontsource/im-fell-great-primer/400-italic.css'
import '@fontsource-variable/eb-garamond/wght.css'
import '@fontsource-variable/eb-garamond/wght-italic.css'
import '@fontsource-variable/bodoni-moda/standard.css'
import '@fontsource-variable/bodoni-moda/standard-italic.css'
import '@fontsource-variable/archivo/standard.css'
import '@fontsource-variable/anybody/standard.css'
import './styles.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter><App /></BrowserRouter>,
)
