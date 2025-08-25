import React, { useEffect, useMemo, useState } from "react";
import { Search, Sun, Moon, X, ArrowLeft, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import "./index.css"; 

const POSTS = [
  {
    id: 1,
    title: "React Performance Optimization - Real Tips",
    category: "Tech",
    date: "2025-07-28",
    cover:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1400&q=80",
    excerpt:
      "Tangible improvements to make your React app feel snappier—profiling, memoization strategies, and rendering tricks.",
    content:
      "In-depth React performance tips: measuring with profiler, avoiding unnecessary re-renders, and patterns that scale for large apps.",
  },
  {
    id: 2,
    title: "10 VS Code Extensions I Use Daily",
    category: "Tech",
    date: "2025-06-12",
    cover:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1400&q=80",
    excerpt:
      "Small tools that shave minutes every day — linters, formatters, and hidden gems for faster development.",
    content:
      "A curated list of VS Code extensions and workflows, with settings and recommended shortcuts to boost productivity.",
  },
  {
    id: 3,
    title: "TypeScript Patterns for Better DX",
    category: "Tech",
    date: "2025-05-30",
    cover:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=869&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    excerpt:
      "Small habits with types can save hours of debugging — here are practical patterns I use on real projects.",
    content:
      "Type-driven development examples, utility types, and tips to keep types readable and useful for teammates.",
  },

  {
    id: 4,
    title: "Hikes You Must Do in the Swiss Alps",
    category: "Travel",
    date: "2025-06-30",
    cover:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=80",
    excerpt:
      "Classic routes and secret trails — how to plan multi-day hikes, what to pack, and where to sleep under the stars.",
    content:
      "Detailed Swiss Alps hiking routes, logistics, permits (if any), packing checklist and seasonal advice.",
  },
  {
    id: 5,
    title: "Exploring Kyoto’s Temples",
    category: "Travel",
    date: "2025-06-01",
    cover:
      "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&w=1400&q=80",
    excerpt:
      "A deep walk into Kyoto's quiet temples, alleyway cafés, and ancient charm — with practical tips and photo spots.",
    content:
      "Full article about Kyoto: best temples, how to avoid crowds, timing for photos, and local eateries.",
  },
  {
    id: 8,
    title: "Coastal Roads & Hidden Beaches",
    category: "Travel",
    date: "2025-04-28",
    cover:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80",
    excerpt:
      "A guide to scenic coastal drives and quiet beaches worth stopping for — perfect for a slow road trip.",
    content:
      "Route recommendations, packing tips for beach days, and how to find peaceful spots away from crowds.",
  },

  {
    id: 6,
    title: "Homemade Pasta: From Dough to Plate",
    category: "Food",
    date: "2025-05-20",
    cover:
      "https://images.unsplash.com/photo-1473093226795-af9932fe5856?q=80&w=794&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",    
    excerpt:
      "Make pasta like a pro: simple dough, rolling by hand, and sauces that actually pair well with each shape.",
    content:
      "Step-by-step pasta recipe, video tips, dough resting times, shaping methods and quick sauce ideas.",
  },
  {
    id: 7,
    title: "Gourmet Burgers at Home",
    category: "Food",
    date: "2025-05-01",
    cover:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1400&q=80",
    excerpt:
      "Create restaurant-quality burgers in your kitchen with simple techniques and better ingredients.",
    content:
      "Seasoning, shaping, cooking temperatures, bun selection, and sauce ideas to take your burgers next-level.",
  },
  {
    id: 9,
    title: "Decadent Chocolate Desserts",
    category: "Food",
    date: "2025-04-05",
    cover:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1400&q=80",
    excerpt:
      "Indulge in rich, homemade chocolate creations — from molten cakes to silky ganache tarts.",
    content:
      "Recipes, plating tips, and storage advice for making chocolate desserts that look and taste pro-level.",
  },
];

// -------------------- UTIL --------------------
const formatDate = (iso) => {
  try {
    return new Date(iso).toLocaleDateString();
  } catch {
    return iso;
  }
};

export default function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(1);
  const [postsPerPage, setPostsPerPage] = useState(6);
  const [dark, setDark] = useState(false);
  const [modal, setModal] = useState(null);

  useEffect(() => {
    const html = document.documentElement;
    if (dark) html.classList.add("dark");
    else html.classList.remove("dark");
  }, [dark]);

  // categories (derived)
  const categories = useMemo(() => {
    const setCats = Array.from(new Set(POSTS.map((p) => p.category)));
    return ["All", ...setCats];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return POSTS.filter((p) => {
      const okCat = category === "All" ? true : p.category === category;
      const okTitle = q ? p.title.toLowerCase().includes(q) : true;
      return okCat && okTitle;
    }).sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [category, query]);

  // reset page when filters or per-page change
  useEffect(() => {
    setPage(1);
  }, [category, query, postsPerPage]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / postsPerPage));
  if (page > totalPages) setPage(totalPages);

  const visible = filtered.slice((page - 1) * postsPerPage, page * postsPerPage);

  const openModal = (post) => {
    setModal(post);
    document.body.style.overflow = "hidden";
  };
  const closeModal = () => {
    setModal(null);
    document.body.style.overflow = "";
  };

  return (
<div className="min-h-screen transition-colors">     
   {/* NAV / HEADER */}
      <nav className="backdrop-blur-md bg-white/70 dark:bg-gray-900/60 sticky top-0 z-40 border-b border-white/60 dark:border-white/10 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600">
              The Modern Blog
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-300">Travel • Food • Tech</p>
          </div>

          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-2.5 text-gray-400 dark:text-gray-300" size={18} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search titles..."
                className="pl-10 pr-9 py-2 rounded-full border border-gray-200 dark:border-gray-700 bg-white/90 dark:bg-gray-800/80 text-sm w-64 focus:outline-none focus:ring-2 focus:ring-indigo-300 dark:focus:ring-indigo-500 shadow-sm"
                aria-label="Search posts by title"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  className="absolute right-2 top-1.5 text-xs bg-gray-100 dark:bg-gray-700 rounded px-2 py-1 hover:bg-gray-200 dark:hover:bg-gray-600 transition"
                >
                  Clear
                </button>
              )}
            </div>

            {/* posts per page */}
            <div className="flex items-center gap-2">
              <label className="text-sm text-gray-600 dark:text-gray-300">Per page</label>
              <select
                value={postsPerPage}
                onChange={(e) => setPostsPerPage(Number(e.target.value))}
                className="px-3 py-2 border rounded-full bg-white/90 dark:bg-gray-800/80 text-sm dark:text-white border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-300 dark:focus:ring-indigo-500 shadow-sm"
                aria-label="Posts per page"
              >
                <option value={3}>3</option>
                <option value={6}>6</option>
                <option value={9}>9</option>
              </select>
            </div>

            {/* dark toggle */}
            <button
              aria-label="Toggle dark mode"
              onClick={() => setDark((d) => !d)}
              className="p-2 rounded-full bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 hover:ring-2 hover:ring-indigo-300 dark:hover:ring-indigo-500 transition"
            >
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </div>
      </nav>

      {/* HERO / FILTERS */}
      <header className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">
              Latest Posts
            </h2>
            <p className="mt-1 text-gray-600 dark:text-gray-300">
              Hand-picked stories on your favourite topics.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex gap-2 flex-wrap">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    setCategory(c);
                    setPage(1);
                  }}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-indigo-300 dark:focus:ring-indigo-500 ${
                    category === c
                      ? "bg-gradient-to-r from-indigo-600 to-fuchsia-600 text-white shadow-md"
                      : "bg-white/80 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* POSTS GRID */}
      <main className="max-w-6xl mx-auto px-4 pb-16">
        {visible.length === 0 ? (
          <div className="rounded-2xl bg-white/80 dark:bg-gray-800/80 p-10 shadow text-center border border-gray-100 dark:border-gray-700">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">No posts found</h3>
            <p className="mt-2 text-gray-500 dark:text-gray-300">Try adjusting your search or category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {visible.map((post) => (
                <motion.article
                  layout
                  key={post.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ type: "spring", stiffness: 160, damping: 20 }}
                  className="group bg-white/90 dark:bg-gray-800/90 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transform hover:-translate-y-1 transition"
                >
                  <div
                    role="button"
                    onClick={() => openModal(post)}
                    onKeyDown={(e) => e.key === "Enter" && openModal(post)}
                    tabIndex={0}
                    className="cursor-pointer"
                  >
                    <div className="relative h-44 sm:h-48 w-full overflow-hidden">
                      <img
                        src={post.cover}
                        alt={post.title}
                        className="w-full h-full object-cover transform transition duration-300 group-hover:scale-105"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = "https://via.placeholder.com/900x600?text=No+Image";
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition" />
                      <span className="absolute left-3 top-3 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-black/60 text-white backdrop-blur">
                        {post.category}
                      </span>
                      <time className="absolute right-3 bottom-3 text-[11px] px-2 py-0.5 rounded-full bg-white/80 dark:bg-gray-900/70 border border-white/50 dark:border-gray-700 text-gray-700 dark:text-gray-200">
                        {formatDate(post.date)}
                      </time>
                    </div>

                    <div className="p-4">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="mt-2 text-sm text-gray-600 dark:text-gray-300 line-clamp-3">
                        {post.excerpt}
                      </p>

                      <div className="mt-4 flex items-center justify-between">
                        <button
                          onClick={() => openModal(post)}
                          className="text-indigo-600 dark:text-indigo-400 text-sm font-medium hover:underline underline-offset-4"
                        >
                          Read more →
                        </button>
                        <button className="px-3 py-1 rounded-lg bg-gray-100 dark:bg-gray-700 text-sm text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-600 transition">
                          Save
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Pagination */}
        <div className="mt-8 flex items-center justify-between">
          <div className="text-sm text-gray-600 dark:text-gray-300">
            Showing <span className="font-medium">{(page - 1) * postsPerPage + 1}</span> to{" "}
            <span className="font-medium">{Math.min(page * postsPerPage, filtered.length)}</span> of{" "}
            <span className="font-medium">{filtered.length}</span> posts
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className={`px-3 py-1 rounded-lg border ${
                page === 1
                  ? "opacity-50 cursor-not-allowed"
                  : "bg-white/80 dark:bg-gray-800/80 hover:bg-gray-50 dark:hover:bg-gray-700"
              }`}
              aria-label="Previous page"
            >
              <ArrowLeft size={16} />
            </button>

            <div className="hidden sm:flex items-center gap-1">
              {Array.from({ length: totalPages }).map((_, i) => {
                const p = i + 1;
                const show = totalPages <= 7 || Math.abs(p - page) <= 2 || p === 1 || p === totalPages;
                if (!show) {
                  if (p < page && p !== 1) return p === 2 ? <span key={p} className="px-2">...</span> : null;
                  if (p > page && p !== totalPages) return p === totalPages - 1 ? <span key={p} className="px-2">...</span> : null;
                  return null;
                }
                return (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`px-3 py-1 rounded-lg ${
                      p === page
                        ? "bg-indigo-600 text-white shadow"
                        : "bg-white/80 dark:bg-gray-800/80 hover:bg-gray-50 dark:hover:bg-gray-700"
                    }`}
                    aria-current={p === page ? "page" : undefined}
                  >
                    {p}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className={`px-3 py-1 rounded-lg border ${
                page === totalPages
                  ? "opacity-50 cursor-not-allowed"
                  : "bg-white/80 dark:bg-gray-800/80 hover:bg-gray-50 dark:hover:bg-gray-700"
              }`}
              aria-label="Next page"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </main>

      {/* MODAL */}
      <AnimatePresence>
        {modal && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
              <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                onClick={closeModal}
              />
              <motion.div
                initial={{ scale: 0.98, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.98, opacity: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
                className="relative max-w-3xl w-full bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden z-10"
              >
                <div className="relative">
                  <img
                    src={modal.cover}
                    alt={modal.title}
                    className="w-full h-64 object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://via.placeholder.com/1200x800?text=No+Image";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  <button
                    onClick={closeModal}
                    className="absolute right-3 top-3 p-2 rounded-full bg-white/90 dark:bg-gray-700 hover:ring-2 hover:ring-indigo-300 dark:hover:ring-indigo-500 transition"
                    aria-label="Close post"
                  >
                    <X size={18} />
                  </button>
                  <span className="absolute left-3 top-3 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-black/60 text-white backdrop-blur">
                    {modal.category}
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-bold dark:text-white">{modal.title}</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-300 mt-1">
                        {formatDate(modal.date)} • {modal.category}
                      </p>
                    </div>
                  </div>

                  <article className="mt-4 prose max-w-none dark:prose-invert text-gray-700 dark:text-gray-200">
                    <p>{modal.content}</p>
                  </article>

                  <div className="mt-6 flex justify-end gap-2">
                    <button
                      onClick={closeModal}
                      className="px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition"
                    >
                      Close
                    </button>
                    <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-600 to-fuchsia-600 text-white hover:brightness-110 transition">
                      Read on site
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
