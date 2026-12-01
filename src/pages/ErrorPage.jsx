import { Link, isRouteErrorResponse, useRouteError } from 'react-router-dom'

function ErrorPage() {
  const error = useRouteError()
  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : (error?.message ?? 'Unknown error')

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-2xl font-bold text-slate-800">Something went wrong</h1>
      <p className="text-slate-500">{message}</p>
      <Link to="/" className="rounded-lg bg-slate-800 px-4 py-2 text-white hover:bg-slate-700">
        Back to catalog
      </Link>
    </main>
  )
}

export default ErrorPage
