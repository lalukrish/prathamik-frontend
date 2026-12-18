
// "use client";

// import { useState, useRef, useCallback, useEffect } from "react";
// import {
//   Search, X, FileText, Clock, Award, Loader2, Tag, Lock,
// } from "lucide-react";
// import api from "@/lib/axios";
// import type { AuthMode } from "@/components/authentication/Authmodal";

// // ── types ─────────────────────────────────────────────────────
// interface MockTest {
//   id: string;
//   title: string;
//   description?: string;
//   durationMinutes: number;
//   totalMarks: number;
//   category: string;
//   accessMode: "FREE" | "PAID";
//   price?: number | null;
//   _count?: { questions: number };
// }

// interface PublicSearchBarProps {
//   onRequireAuth: (mode: AuthMode) => void;
//   placeholder?: string;
//   className?: string;
//   autoFocus?: boolean;
//   syncUrl?: boolean; // set false if you don't want the URL bar updated at all
// }

// export default function PublicSearchBar({
//   onRequireAuth,
//   placeholder = "Search mock tests, exams… press Enter",
//   className = "",
//   autoFocus = true,
//   syncUrl = true,
// }: PublicSearchBarProps) {
//   const inputRef = useRef<HTMLInputElement>(null);
//   const containerRef = useRef<HTMLDivElement>(null);

//   // Read the URL once on mount, without subscribing to Next's router (no remounts on change)
//   const getInitialQuery = () => {
//     if (typeof window === "undefined") return "";
//     return new URLSearchParams(window.location.search).get("q") ?? "";
//   };

//   const [query, setQuery] = useState(getInitialQuery);
//   const [tests, setTests] = useState<MockTest[]>([]);
//   const [searching, setSearching] = useState(false);
//   const [hasSearched, setHasSearched] = useState(false);
//   const [dismissed, setDismissed] = useState(false);

// const runSearch = useCallback(async (q: string) => {
//   if (!q.trim() || q.trim().length < 2) return;
//   setSearching(true);
//   setDismissed(false);
//   try {
//     const res = await api.get(`/mock-tests/search?q=${encodeURIComponent(q.trim())}`);
//     const list: MockTest[] = res.data?.data?.data ?? [];
//     setTests(list);
//     setHasSearched(true);
//   } catch (err) {
//     console.error("Mock test search failed:", err);
//     setTests([]);
//     setHasSearched(true);
//   } finally {
//     setSearching(false);
//   }
// }, []);
//   // Deep-link support: if page loads with ?q= already in the URL, run search once
//   useEffect(() => {
//     const initial = getInitialQuery();
//     if (initial.trim().length >= 2) {
//       runSearch(initial);
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   const updateUrl = (q: string) => {
//     if (!syncUrl || typeof window === "undefined") return;
//     const url = new URL(window.location.href);
//     if (q) {
//       url.searchParams.set("q", q);
//     } else {
//       url.searchParams.delete("q");
//     }
//     // Updates the address bar only — no Next.js navigation, no remount, no page transition
//     window.history.replaceState({}, "", url.toString());
//   };

//   const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
//     if (e.key === "Enter") {
//       e.preventDefault(); // stop any parent <form> from submitting/navigating
//       const q = query.trim();
//       if (q.length < 2) return;
//       updateUrl(q);
//       runSearch(q);
//     }
//     if (e.key === "Escape") {
//       setDismissed(true);
//     }
//   };

//   const handleResultClick = (e: React.MouseEvent<HTMLButtonElement>) => {
//     e.preventDefault();
//     e.stopPropagation();
//     onRequireAuth("signin");
//     setDismissed(true);
//   };

//   const showPanel = hasSearched && query.trim().length >= 2 && !dismissed;

//   return (
//     <div ref={containerRef} className={`relative w-full ${className}`}>
//       <div className="flex items-center gap-2 h-11 rounded-xl border border-slate-200 bg-white px-4 shadow-sm ring-1 ring-transparent transition focus-within:ring-blue-500/30">
//         {searching
//           ? <Loader2 size={16} className="shrink-0 animate-spin text-blue-500" />
//           : <Search size={16} className="shrink-0 text-slate-400" />
//         }
//         <input
//           ref={inputRef}
//           value={query}
//           onChange={(e) => {
//             setQuery(e.target.value);
//             if (e.target.value.trim().length === 0) {
//               setTests([]);
//               setHasSearched(false);
//             }
//           }}
//           onKeyDown={handleKeyDown}
//           onFocus={() => { if (hasSearched) setDismissed(false); }}
//           placeholder={placeholder}
//           autoFocus={autoFocus}
//           className="flex-1 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
//         />
//         {query && (
//           <button
//             type="button"
//             onClick={() => {
//               setQuery("");
//               setTests([]);
//               setHasSearched(false);
//               inputRef.current?.focus();
//               updateUrl("");
//             }}
//             className="text-slate-400 hover:text-slate-600 transition-colors"
//           >
//             <X size={14} />
//           </button>
//         )}
//       </div>

//       {showPanel && (
//         <div className="absolute left-0 top-[calc(100%+8px)] z-[999] w-full min-w-[320px] overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-2xl">
//           <div className="overflow-y-auto" style={{ maxHeight: 360 }}>
//             {tests.length === 0 && !searching && (
//               <div className="flex flex-col items-center justify-center gap-2 py-10 text-center">
//                 <FileText size={22} className="text-slate-200" />
//                 <p className="text-xs text-slate-400">No mock tests found</p>
//               </div>
//             )}

//             {tests.map((t) => (
//               <button
//                 key={t.id}
//                 type="button"
//                 onClick={handleResultClick}
//                 className="flex w-full items-start gap-3 px-4 py-3 text-left hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-0"
//               >
//                 <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50">
//                   <FileText size={15} className="text-blue-500" />
//                 </div>
//                 <div className="min-w-0 flex-1 space-y-0.5">
//                   <p className="truncate text-sm font-semibold text-slate-800">{t.title}</p>
//                   {t.description && (
//                     <p className="truncate text-xs text-slate-400">{t.description}</p>
//                   )}
//                   <div className="flex flex-wrap items-center gap-3 pt-0.5">
//                     <span className="flex items-center gap-1 text-[11px] text-slate-400">
//                       <Tag size={9} /> {t.category}
//                     </span>
//                     <span className="flex items-center gap-1 text-[11px] text-slate-400">
//                       <Clock size={9} /> {t.durationMinutes}m
//                     </span>
//                     <span className="flex items-center gap-1 text-[11px] text-slate-400">
//                       <Award size={9} /> {t.totalMarks} marks
//                     </span>
//                     <span className={`text-[11px] font-semibold ${t.accessMode === "PAID" ? "text-amber-500" : "text-emerald-500"}`}>
//                       {t.accessMode === "PAID" ? `₹${t.price}` : "Free"}
//                     </span>
//                   </div>
//                 </div>
//                 <Lock size={13} className="shrink-0 text-slate-300 mt-1" />
//               </button>
//             ))}
//           </div>

//           {tests.length > 0 && (
//             <div className="border-t border-slate-100 px-4 py-2.5 text-center">
//               <span className="text-[11px] text-slate-400">
//                 Sign in to start any test
//               </span>
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }


// "use client";

// import { useState, useRef, useCallback, useEffect } from "react";
// import {
//   Search, X, FileText, Clock, Award, Loader2, Tag, Lock,
// } from "lucide-react";
// import api from "@/lib/axios";
// import type { AuthMode } from "@/components/authentication/Authmodal";

// // ── types ─────────────────────────────────────────────────────
// interface MockTest {
//   id: string;
//   title: string;
//   description?: string;
//   durationMinutes: number;
//   totalMarks: number;
//   category: string;
//   accessMode: "FREE" | "PAID";
//   price?: number | null;
//   _count?: { questions: number };
// }

// interface PublicSearchBarProps {
//   onRequireAuth: (mode: AuthMode) => void;
//   placeholder?: string;
//   className?: string;
//   autoFocus?: boolean;
//   syncUrl?: boolean;
//   /**
//    * Which search endpoint to hit.
//    * "public"  -> /mock-tests/public/search  (no auth header, safe for logged-out visitors)
//    * "authed"  -> /mock-tests/search         (sends Bearer token)
//    * Defaults to "public" since this component is meant for logged-out contexts.
//    */
//   endpoint?: "public" | "authed";
// }

// export default function PublicSearchBar({
//   onRequireAuth,
//   placeholder = "Search mock tests, exams… press Enter",
//   className = "",
//   autoFocus = true,
//   syncUrl = true,
//   endpoint = "public",
// }: PublicSearchBarProps) {
//   const inputRef = useRef<HTMLInputElement>(null);
//   const containerRef = useRef<HTMLDivElement>(null);

//   const getInitialQuery = () => {
//     if (typeof window === "undefined") return "";
//     return new URLSearchParams(window.location.search).get("q") ?? "";
//   };

//   const [query, setQuery] = useState(getInitialQuery);
//   const [tests, setTests] = useState<MockTest[]>([]);
//   const [searching, setSearching] = useState(false);
//   const [hasSearched, setHasSearched] = useState(false);
//   const [dismissed, setDismissed] = useState(false);

//   const runSearch = useCallback(async (q: string) => {
//     console.log("first",endpoint)
//     if (!q.trim() || q.trim().length < 2) return;
//     setSearching(true);
//     setDismissed(false);
//     try {
//       const path = endpoint === "authed" ? "/mock-tests/search" : "/public/search";
//       const headers: Record<string, string> = {};
//       if (endpoint === "authed") {
//         const token = localStorage.getItem("token");
//         if (token) headers.Authorization = `Bearer ${token}`;
//       }

//       const res = await api.get(`${path}?q=${encodeURIComponent(q.trim())}`, { headers });
//       const list: MockTest[] = res.data?.data?.data ?? [];
//       setTests(list);
//       setHasSearched(true);
//     } catch (err) {
//       console.error("Mock test search failed:", err);
//       setTests([]);
//       setHasSearched(true);
//     } finally {
//       setSearching(false);
//     }
//   }, [endpoint]);

//   useEffect(() => {
//     const initial = getInitialQuery();
//     if (initial.trim().length >= 2) {
//       runSearch(initial);
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   const updateUrl = (q: string) => {
//     if (!syncUrl || typeof window === "undefined") return;
//     const url = new URL(window.location.href);
//     if (q) {
//       url.searchParams.set("q", q);
//     } else {
//       url.searchParams.delete("q");
//     }
//     window.history.replaceState({}, "", url.toString());
//   };

//   const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
//     if (e.key === "Enter") {
//       e.preventDefault();
//       const q = query.trim();
//       if (q.length < 2) return;
//       updateUrl(q);
//       runSearch(q);
//     }
//     if (e.key === "Escape") {
//       setDismissed(true);
//     }
//   };

//   const handleResultClick = (e: React.MouseEvent<HTMLButtonElement>) => {
//     e.preventDefault();
//     e.stopPropagation();
//     onRequireAuth("signin");
//     setDismissed(true);
//   };

//   const showPanel = hasSearched && query.trim().length >= 2 && !dismissed;

//   return (
//     <div ref={containerRef} className={`relative w-full ${className}`}>
//       <div className="flex items-center gap-2 h-11 rounded-xl border border-slate-200 bg-white px-4 shadow-sm ring-1 ring-transparent transition focus-within:ring-blue-500/30">
//         {searching
//           ? <Loader2 size={16} className="shrink-0 animate-spin text-blue-500" />
//           : <Search size={16} className="shrink-0 text-slate-400" />
//         }
//         <input
//           ref={inputRef}
//           value={query}
//           onChange={(e) => {
//             setQuery(e.target.value);
//             if (e.target.value.trim().length === 0) {
//               setTests([]);
//               setHasSearched(false);
//             }
//           }}
//           onKeyDown={handleKeyDown}
//           onFocus={() => { if (hasSearched) setDismissed(false); }}
//           placeholder={placeholder}
//           autoFocus={autoFocus}
//           className="flex-1 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
//         />
//         {query && (
//           <button
//             type="button"
//             onClick={() => {
//               setQuery("");
//               setTests([]);
//               setHasSearched(false);
//               inputRef.current?.focus();
//               updateUrl("");
//             }}
//             className="text-slate-400 hover:text-slate-600 transition-colors"
//           >
//             <X size={14} />
//           </button>
//         )}
//       </div>

//       {showPanel && (
//         <div className="absolute left-0 top-[calc(100%+8px)] z-[999] w-full min-w-[320px] overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-2xl">
//           <div className="overflow-y-auto" style={{ maxHeight: 360 }}>
//             {tests.length === 0 && !searching && (
//               <div className="flex flex-col items-center justify-center gap-2 py-10 text-center">
//                 <FileText size={22} className="text-slate-200" />
//                 <p className="text-xs text-slate-400">No mock tests found</p>
//               </div>
//             )}

//             {tests.map((t) => (
//               <button
//                 key={t.id}
//                 type="button"
//                 onClick={handleResultClick}
//                 className="flex w-full items-start gap-3 px-4 py-3 text-left hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-0"
//               >
//                 <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50">
//                   <FileText size={15} className="text-blue-500" />
//                 </div>
//                 <div className="min-w-0 flex-1 space-y-0.5">
//                   <p className="truncate text-sm font-semibold text-slate-800">{t.title}</p>
//                   {t.description && (
//                     <p className="truncate text-xs text-slate-400">{t.description}</p>
//                   )}
//                   <div className="flex flex-wrap items-center gap-3 pt-0.5">
//                     <span className="flex items-center gap-1 text-[11px] text-slate-400">
//                       <Tag size={9} /> {t.category}
//                     </span>
//                     <span className="flex items-center gap-1 text-[11px] text-slate-400">
//                       <Clock size={9} /> {t.durationMinutes}m
//                     </span>
//                     <span className="flex items-center gap-1 text-[11px] text-slate-400">
//                       <Award size={9} /> {t.totalMarks} marks
//                     </span>
//                     <span className={`text-[11px] font-semibold ${t.accessMode === "PAID" ? "text-amber-500" : "text-emerald-500"}`}>
//                       {t.accessMode === "PAID" ? `₹${t.price}` : "Free"}
//                     </span>
//                   </div>
//                 </div>
//                 <Lock size={13} className="shrink-0 text-slate-300 mt-1" />
//               </button>
//             ))}
//           </div>

//           {tests.length > 0 && (
//             <div className="border-t border-slate-100 px-4 py-2.5 text-center">
//               <span className="text-[11px] text-slate-400">
//                 Sign in to start any test
//               </span>
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }
"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import {
  Search, X, FileText, Clock, Award, Loader2, Tag, Lock,
} from "lucide-react";
import api from "@/lib/axios";

// ── types ─────────────────────────────────────────────────────
interface MockTest {
  id: string;
  title: string;
  description?: string;
  durationMinutes: number;
  totalMarks: number;
  category: string;
  accessMode: "FREE" | "PAID";
  price?: number | null;
  _count?: { questions: number };
}

interface PublicSearchBarProps {
  /** Called when a result is clicked. Receives the clicked test.
   *  Landing page: open the auth modal.
   *  AppHeader:     router.push to the test.
   */
  onResultClick: (test: MockTest) => void;
  placeholder?: string;
  className?: string;
  autoFocus?: boolean;
  syncUrl?: boolean;
  /**
   * Which search endpoint to hit.
   * "public" -> /mock-tests/public/search  (no auth header)
   * "authed" -> /mock-tests/search         (sends Bearer token)
   */
  endpoint?: "public" | "authed";
  /** Show the lock icon + "Sign in to start" footer — only makes sense for public/logged-out contexts */
  showLockHint?: boolean;
}

export default function PublicSearchBar({
  onResultClick,
  placeholder = "Search mock tests, exams… press Enter",
  className = "",
  autoFocus = true,
  syncUrl = true,
  endpoint = "public",
  showLockHint = endpoint === "public",
}: PublicSearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const getInitialQuery = () => {
    if (typeof window === "undefined") return "";
    return new URLSearchParams(window.location.search).get("q") ?? "";
  };

  const [query, setQuery] = useState(getInitialQuery);
  const [tests, setTests] = useState<MockTest[]>([]);
  const [searching, setSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const runSearch = useCallback(async (q: string) => {
    if (!q.trim() || q.trim().length < 2) return;
    setSearching(true);
    setDismissed(false);
    try {
      const path = endpoint === "authed" ? "/mock-tests/search" : "/mock-tests/search";
      const headers: Record<string, string> = {};
      if (endpoint === "authed") {
        const token = localStorage.getItem("token");
        if (token) headers.Authorization = `Bearer ${token}`;
      }

      const res = await api.get(`${path}?q=${encodeURIComponent(q.trim())}`, { headers });
      const list: MockTest[] = res.data?.data?.data ?? [];
      setTests(list);
      setHasSearched(true);
    } catch (err) {
      console.error("Mock test search failed:", err);
      setTests([]);
      setHasSearched(true);
    } finally {
      setSearching(false);
    }
  }, [endpoint]);

  useEffect(() => {
    const initial = getInitialQuery();
    if (initial.trim().length >= 2) {
      runSearch(initial);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateUrl = (q: string) => {
    if (!syncUrl || typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (q) {
      url.searchParams.set("q", q);
    } else {
      url.searchParams.delete("q");
    }
    window.history.replaceState({}, "", url.toString());
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const q = query.trim();
      if (q.length < 2) return;
      updateUrl(q);
      runSearch(q);
    }
    if (e.key === "Escape") {
      setDismissed(true);
    }
  };

  const handleResultClick = (e: React.MouseEvent<HTMLButtonElement>, t: MockTest) => {
    e.preventDefault();
    e.stopPropagation();
    onResultClick(t);
    setDismissed(true);
  };

  const showPanel = hasSearched && query.trim().length >= 2 && !dismissed;

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <div className="flex items-center gap-2 h-11 rounded-xl border border-slate-200 bg-white px-4 shadow-sm ring-1 ring-transparent transition focus-within:ring-blue-500/30">
        {searching
          ? <Loader2 size={16} className="shrink-0 animate-spin text-blue-500" />
          : <Search size={16} className="shrink-0 text-slate-400" />
        }
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (e.target.value.trim().length === 0) {
              setTests([]);
              setHasSearched(false);
            }
          }}
          onKeyDown={handleKeyDown}
          onFocus={() => { if (hasSearched) setDismissed(false); }}
          placeholder={placeholder}
          autoFocus={autoFocus}
          className="flex-1 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setTests([]);
              setHasSearched(false);
              inputRef.current?.focus();
              updateUrl("");
            }}
            className="text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {showPanel && (
        <div className="absolute left-0 top-[calc(100%+8px)] z-[999] w-full min-w-[320px] overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-2xl">
          <div className="overflow-y-auto" style={{ maxHeight: 360 }}>
            {tests.length === 0 && !searching && (
              <div className="flex flex-col items-center justify-center gap-2 py-10 text-center">
                <FileText size={22} className="text-slate-200" />
                <p className="text-xs text-slate-400">No mock tests found</p>
              </div>
            )}

            {tests.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={(e) => handleResultClick(e, t)}
                className="flex w-full items-start gap-3 px-4 py-3 text-left hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-0"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50">
                  <FileText size={15} className="text-blue-500" />
                </div>
                <div className="min-w-0 flex-1 space-y-0.5">
                  <p className="truncate text-sm font-semibold text-slate-800">{t.title}</p>
                  {t.description && (
                    <p className="truncate text-xs text-slate-400">{t.description}</p>
                  )}
                  <div className="flex flex-wrap items-center gap-3 pt-0.5">
                    <span className="flex items-center gap-1 text-[11px] text-slate-400">
                      <Tag size={9} /> {t.category}
                    </span>
                    <span className="flex items-center gap-1 text-[11px] text-slate-400">
                      <Clock size={9} /> {t.durationMinutes}m
                    </span>
                    <span className="flex items-center gap-1 text-[11px] text-slate-400">
                      <Award size={9} /> {t.totalMarks} marks
                    </span>
                    <span className={`text-[11px] font-semibold ${t.accessMode === "PAID" ? "text-amber-500" : "text-emerald-500"}`}>
                      {t.accessMode === "PAID" ? `₹${t.price}` : "Free"}
                    </span>
                  </div>
                </div>
                {showLockHint && <Lock size={13} className="shrink-0 text-slate-300 mt-1" />}
              </button>
            ))}
          </div>

          {tests.length > 0 && showLockHint && (
            <div className="border-t border-slate-100 px-4 py-2.5 text-center">
              <span className="text-[11px] text-slate-400">
                Sign in to start any test
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}