import type { Metadata } from "next";
import Navbar from "@/components/Navbar";

const gamePath = "/neuroguessr/NeuroGuessr.html";

export const metadata: Metadata = {
  title: "NeuroGuessr",
  description:
    "GeoGuessr for neurons: explore a neuron in 3D and locate its cell body in an electron-microscopy volume.",
};

export default function NeuroGuessrPage() {
  return (
    <main className="min-h-screen bg-[#080a0a] text-[#f4f1e8]">
      <Navbar />

      <section className="flex min-h-[100dvh] flex-col pt-[4.75rem]">
        <div className="site-grid border-b border-white/15">
          <div className="page-shell flex min-h-14 items-center justify-between gap-5 py-3">
            <div className="flex min-w-0 items-baseline gap-4">
              <h1 className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-white/82">
                NeuroGuessr
              </h1>
              <p className="hidden truncate text-sm text-white/35 sm:block">
                Explore a neuron in 3D. Guess where its cell body sits.
              </p>
            </div>
            <a
              href={gamePath}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-white/45 transition hover:text-[#ff8062]"
            >
              Open full screen <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <iframe
          src={gamePath}
          title="Play NeuroGuessr"
          allow="fullscreen; clipboard-write"
          className="min-h-[42rem] flex-1 border-0 bg-[#160c3d]"
        />
      </section>
    </main>
  );
}
