import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "NeuroGuessr",
  description:
    "GeoGuessr for neurons: explore a neuron in 3D and locate its cell body in an electron-microscopy volume.",
};

export default function NeuroGuessrPage() {
  return (
    <main tabIndex={-1} data-page="neuroguessr">
      <section className="band game">
        <div className="wrap">
          <div className="gamebar">
            <h1>NeuroGuessr</h1>
            <p>Explore a neuron in 3D. Guess where its cell body sits.</p>
            <a href="/neuroguessr/NeuroGuessr.html" target="_blank" rel="noopener noreferrer">Open full screen <i>↗</i></a>
          </div>
          <iframe title="Play NeuroGuessr" src="/neuroguessr/NeuroGuessr.html" allow="fullscreen; clipboard-write" allowFullScreen />
          <div className="terms">Requires internet access. <a href="/neuroguessr/NeuroGuessr.html" target="_blank" rel="noopener noreferrer">Open NeuroGuessr directly <i>↗</i></a></div>
        </div>
      </section>
    </main>
  );
}
