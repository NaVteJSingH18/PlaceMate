import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function Logo({ className = '', to }) {
  const { user } = useAuth();
  const target = to || (user ? '/dashboard' : '/');

  return (
    <Link to={target} className={`flex items-center gap-2 ${className}`}>
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 shadow-md shadow-teal-500/20">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          className="h-6 w-6 text-white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
          <path d="M8 7h6" />
          <path d="M8 11h8" />
        </svg>
      </div>
      <span className="text-xl font-bold tracking-tight text-slate-900 hidden sm:block">
        Place<span className="text-teal-600">Mate</span>
      </span>
    </Link>
  );
}

export default Logo;
