import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-100">
    <div className="text-center space-y-4">
      <h1 className="text-5xl font-bold">404</h1>
      <p className="text-slate-400">The page you are looking for does not exist.</p>
      <Link
        to="/"
        className="inline-flex items-center rounded-full bg-indigo-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400"
      >
        Go back home
      </Link>
    </div>
  </div>
);

export default NotFound;
