"use client";

import { useEffect, useState } from "react";
import { GitBranch, Users } from "lucide-react";

interface GithubData {
  followers: number;
  public_repos: number;
}

export default function GithubStats() {
  const [data, setData] = useState<GithubData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const username = "alpaenf";

  useEffect(() => {
    let active = true;
    async function fetchGithubStats() {
      try {
        const res = await fetch(`https://api.github.com/users/${username}`);
        if (!res.ok) {
          if (active) setError(true);
          return;
        }
        const userData = await res.json();
        if (active) {
          setData({
            followers: userData.followers,
            public_repos: userData.public_repos,
          });
        }
      } catch {
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchGithubStats();
    return () => {
      active = false;
    };
  }, [username]);

  return (
    <a
      href={`https://github.com/${username}`}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-4 bg-white dark:bg-slate-800 px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm hover:border-red-600 dark:hover:border-red-400 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
    >
      <div className="flex items-center gap-2">
        <div className="p-1.5 bg-slate-100 dark:bg-slate-700 rounded-lg">
          <GitBranch className="w-3.5 h-3.5 text-slate-700 dark:text-slate-300" aria-hidden="true" />
        </div>
        <div className="flex flex-col">
          <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium leading-none mb-0.5">
            Repos
          </span>
          <span className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-none">
            {loading ? "..." : error ? "N/A" : data?.public_repos ?? "N/A"}
          </span>
        </div>
      </div>

      <div className="w-px h-8 bg-slate-200 dark:bg-slate-700" aria-hidden="true" />

      <div className="flex items-center gap-2">
        <div className="p-1.5 bg-slate-100 dark:bg-slate-700 rounded-lg">
          <Users className="w-3.5 h-3.5 text-slate-700 dark:text-slate-300" aria-hidden="true" />
        </div>
        <div className="flex flex-col">
          <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium leading-none mb-0.5">
            Followers
          </span>
          <span className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-none">
            {loading ? "..." : error ? "N/A" : data?.followers ?? "N/A"}
          </span>
        </div>
      </div>
    </a>
  );
}
