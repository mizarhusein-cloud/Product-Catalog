import { createBrowserRouter } from 'react-router-dom'
import CatalogPage from './pages/CatalogPage'
import ErrorPage from './pages/ErrorPage'
import LoadingScreen from './components/LoadingScreen'
import { catalogLoader } from './routes/catalogLoader'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <CatalogPage />,
    loader: catalogLoader,
    // Shown while the loader runs on the very first page load.
    hydrateFallbackElement: <LoadingScreen />,
    errorElement: <ErrorPage />,
  },
])
