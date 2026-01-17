"use client";

import { useEffect, useState } from "react";
import Header from "./components/Header";
import HeaderNav from "./components/HeaderNav";

const MAX_RANDOM_PAGE = 120;

const buildIiifUrl = (baseUrl, imageId) =>
  `${baseUrl}/${imageId}/full/843,/0/default.jpg`;

export default function Home() {
  const [refreshToken, setRefreshToken] = useState(1);
  const [randomPage, setRandomPage] = useState(null);
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [requestCount, setRequestCount] = useState(0);
  const [focusCount, setFocusCount] = useState(0);
  const [pageInfo, setPageInfo] = useState(null);
  const [randomButton, setRandomButton] = useState(null);

  useEffect(() => {
    const totalPages = pageInfo?.total_pages || MAX_RANDOM_PAGE;
    const nextPage = Math.floor(Math.random() * totalPages) + 1;
    setRandomPage(nextPage);
  }, [refreshToken, pageInfo?.total_pages]);

  useEffect(() => {
    if (!randomPage) return;

    const fetchArtwork = async () => {
      try {
        setLoading(true);
        setError("");
        setRequestCount((prev) => prev + 1);

        const response = await fetch(
          `https://api.artic.edu/api/v1/artworks?fields=id,title,image_id,thumbnail,artist_title,date_display,place_of_origin,medium_display,classification_title&page=${randomPage}&limit=3`,
          {
            headers: {
              "AIC-User-Agent": "next-demo-forms-async (student-demo@local)",
            },
          },
        );

        if (!response.ok) {
          throw new Error("Unable to load artworks. Try again.");
        }

        const data = await response.json();
        const iiifUrl = data?.config?.iiif_url;
        const cleanedArtworks = (data?.data || [])
          .filter((item) => item?.thumbnail?.lqip)
          .map((item) => ({
            id: item.id,
            title: item.title,
            imageUrl: item.thumbnail.lqip,
            iiifUrl:
              iiifUrl && item.image_id
                ? buildIiifUrl(iiifUrl, item.image_id)
                : "",
            artist: item.artist_title,
            date: item.date_display,
            origin: item.place_of_origin,
            medium: item.medium_display,
            classification: item.classification_title,
          }));

        if (cleanedArtworks.length === 0) {
          throw new Error("No images found on this page. Try another.");
        }

        setPageInfo(data?.pagination || null);
        setArtworks(cleanedArtworks);
      } catch (err) {
        if (err.name === "AbortError") return;
        setError(err.message || "Something went wrong.");
        setArtworks([]);
      } finally {
        setLoading(false);
      }
    };

    fetchArtwork();
  }, [randomPage, randomButton]);

  useEffect(() => {
    if (!artworks.length) return;
    const previousTitle = document.title;
    document.title = `Gallery page ${randomPage}`;
    return () => {
      document.title = previousTitle;
    };
  }, [artworks, randomPage]);

  useEffect(() => {
    const handleFocus = () => {
      setFocusCount((prev) => prev + 1);
    };

    window.addEventListener("focus", handleFocus);
    return () => window.removeEventListener("focus", handleFocus);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <HeaderNav name={"PROPS"} link={"/"}></HeaderNav>
      <div className="bg-[radial-gradient(circle_at_top,#1d4b4f,#0f172a_45%,#020617_100%)]">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <p className="text-sm uppercase tracking-[0.3em] text-emerald-200">
            TL Simulation Session
          </p>
          <h1 className="mt-4 font-serif text-4xl text-slate-50 sm:text-5xl">
            Day 4: Async Effects in Next.js
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-200 sm:text-lg">
            Objective: Introduce students to managing asynchronous operations
            and side effects using the{" "}
            <span className="text-emerald-200">useEffect</span> hook.
          </p>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-8 px-6 pb-16 pt-10 lg:grid-cols-[1.15fr_0.85fr]">
        <section className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
          <h2 className="text-2xl font-semibold text-emerald-200">
            Team Lead Brief
          </h2>
          <p className="mt-3 text-slate-200">
            Keep the session visual: every concept should map to a visible state
            change so students can track what{" "}
            <span className="text-emerald-200">useEffect</span> is doing.
          </p>
          <div className="mt-6 space-y-4 text-sm text-slate-200">
            <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                Key Learning Objectives
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>Explain what useEffect is and why React needs it.</li>
                <li>Compare synchronous UI updates vs async data fetching.</li>
                <li>Handle loading, success, and error states in a fetch.</li>
                <li>Clean up side effects to avoid memory leaks.</li>
                <li>Connect async data to component state.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                Session Flow
              </p>
              <ol className="mt-3 list-decimal space-y-2 pl-5">
                <li>Quick sync vs async comparison.</li>
                <li>Build the random gallery fetcher live.</li>
                <li>Discuss side effects and cleanup.</li>
                <li>Wrap-up: patterns to reuse in projects.</li>
              </ol>
            </div>
          </div>
        </section>

        <aside className="rounded-3xl border border-emerald-300/30 bg-linear-to-b from-emerald-300/10 via-slate-900/80 to-slate-950 p-8">
          <h3 className="text-lg font-semibold text-emerald-200">
            Instructor Notes
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-200">
            <li>useEffect runs after render; dependencies control re-runs.</li>
            <li>Always show loading + error feedback during fetches.</li>
            <li>Cleanup keeps event listeners and timers from piling up.</li>
          </ul>
          <div className="mt-6 rounded-2xl border border-white/10 bg-black/40 p-4 text-xs text-slate-300">
            Tip: Ask students what will happen if the component unmounts
            mid-fetch and let them spot the cleanup.
          </div>
        </aside>
      </div>

      <div className="mx-auto grid max-w-6xl gap-8 px-6 pb-20">
        <section className="rounded-3xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-2xl font-semibold text-slate-50">
            Async Fetch Lab
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            A <span className="text-emerald-200">useEffect</span> with a
            dependency picks a random page (based on pagination). A second{" "}
            <span className="text-emerald-200">useEffect</span> fetches a
            gallery page using that random value.
          </p>

          <div className="mt-6 space-y-5">
            <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setRefreshToken((prev) => prev + 1)}
                  className="rounded-full bg-emerald-300 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:-translate-y-px hover:bg-emerald-200"
                >
                  Fetch random page
                </button>
                <button
                  type="button"
                  onClick={() => setRandomButton((prev) => prev + 1)}
                  className="rounded-full bg-emerald-300 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:-translate-y-px hover:bg-emerald-200"
                >
                  Random Button
                </button>

                <div className="text-sm text-slate-200">
                  Request #: <strong>{requestCount}</strong>
                </div>
                <div className="text-sm text-slate-200">
                  Random page: <strong>{randomPage}</strong>
                </div>
                <div className="text-sm text-slate-200">
                  Total pages: <strong>{pageInfo?.total_pages || "?"}</strong>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-white/10 bg-slate-950 p-4 text-sm">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  State snapshot
                </p>
                <div className="mt-3 flex flex-wrap gap-3 text-slate-200">
                  <span>Loading: {loading ? "Yes" : "No"}</span>
                  <span>Error: {error ? "Yes" : "No"}</span>
                  <span>Artworks loaded: {artworks.length}</span>
                  <span>API page: {pageInfo?.current_page || "?"}</span>
                </div>
                <p className="mt-3 text-xs text-slate-400">
                  Effect deps: [refreshToken, pagination.total_pages]
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
              {loading && (
                <p className="text-sm text-emerald-200">
                  Loading artworks from the Art Institute of Chicago...
                </p>
              )}
              {error && <p className="text-sm text-rose-200">Error: {error}</p>}
              {!loading && !error && artworks.length > 0 && (
                <div className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    {artworks.slice(0, 6).map((item) => (
                      <div
                        key={item.id}
                        className="overflow-hidden rounded-2xl border border-white/10 bg-black/40"
                      >
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="h-40 w-full object-cover"
                        />
                        <div className="p-3">
                          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                            {item.id}
                          </p>
                          <p className="text-sm font-semibold text-slate-50">
                            {item.title}
                          </p>
                          <p className="mt-2 text-xs text-slate-300">
                            {item.artist || "Artist unknown"}
                          </p>
                          <div className="mt-2 space-y-1 text-xs text-slate-400">
                            <p>Date: {item.date || "Unknown"}</p>
                            <p>Origin: {item.origin || "Unknown"}</p>
                            <p>Medium: {item.medium || "Unknown"}</p>
                            <p>Type: {item.classification || "Unclassified"}</p>
                            {item.iiifUrl && (
                              <a
                                href={item.iiifUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="text-emerald-200 hover:text-emerald-100"
                              >
                                View IIIF image (
                                {item.classification || "Unclassified"})
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {!loading && !error && artworks.length === 0 && (
                <p className="text-sm text-slate-300">
                  Click the button to load a random gallery page.
                </p>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
