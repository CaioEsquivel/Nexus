import { Link } from "react-router-dom"

export const NotFound = () => (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 p-6 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-orange-400">404</p>
        <h1 className="text-3xl font-bold text-white">Page not found</h1>
        <p className="max-w-md text-[rgb(191_199_205)]">
            The address you entered does not match any page.
        </p>
        <Link
            to="/"
            className="rounded-lg bg-orange-500 px-4 py-2 font-semibold text-white transition-colors hover:bg-orange-400"
        >
            Back to Home
        </Link>
    </div>
)
