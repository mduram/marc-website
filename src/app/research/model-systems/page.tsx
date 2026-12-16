import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import PlaybackControls from "@/components/PlaybackControls";

export const metadata: Metadata = {
  title: "Larval Zebrafish, Transparent Adult Fish & Light-Sheet Imaging",
  description: "Why larval zebrafish and light-sheet imaging connect molecular mechanisms, brain-wide activity, and behavior—and how paedomorphic adult fish may extend that access.",
};

export default function ModelSystemsPage() {
  return (
    <main tabIndex={-1} data-page="research/model-systems">
      <section className="band intro">
        <div className="wrap">
          <div className="ey">Model organisms · Imaging</div>
          <h1>Why larval zebrafish?</h1>
          <p>They let me image activity across much of a vertebrate brain while controlling sensory feedback and measuring behavior.</p>
        </div>
      </section>
      <section className="band banner strip">
        <div className="wrap">
          <figure className="plate">
            <div className="frame">
              <video style={{ "--ratio": "960/286" } as React.CSSProperties} playsInline muted loop preload="metadata" aria-label="Larval zebrafish in the light-sheet microscope, viewed from the side" src="/media/research/model-systems/hero.mp4" poster="/media/research/model-systems/hero-poster.jpg" />
            </div>
            <PlaybackControls label="Seek through Larval zebrafish in the light-sheet microscope, viewed from the side" />
            <figcaption>
              <span>Larval zebrafish in the light-sheet microscope, viewed from the side</span>
              <small>© Marc Duque Ramírez</small>
            </figcaption>
          </figure>
        </div>
      </section>
      <section className="band reading">
        <div className="wrap">
          <div className="split">
            <div className="left">
              <div className="ey">Why I use them</div>
              <h2>Keep mechanism, activity, and behavior in the same experiment.</h2>
            </div>
            <div className="right">
              <p>Larval zebrafish are small and optically accessible, but they still have a vertebrate nervous system and a broad range of measurable behaviors.</p>
              <p>In one preparation I can alter a receptor or cell population, observe the resulting activity across the brain, and measure what the animal does next.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="band contrast">
        <div className="wrap">
          <div className="ey">Light-sheet imaging</div>
          <h2>Follow distributed activity at cellular resolution.</h2>
          <div className="pair">
            <p>Thin optical sections are collected rapidly through the transparent larval brain. I use the resulting volumes to compare activity across cells and regions during behavior and molecular perturbation.</p>
            <p>A custom segmentation algorithm identifies individual cells in these datasets. Each colored segment in the videos below represents one cell.</p>
          </div>
          <div className="ey">Image volume · Custom cell segmentation</div>
          <div className="pair scans">
            <figure className="plate">
              <div className="frame">
                <video style={{ "--ratio": "392/492" } as React.CSSProperties} playsInline muted loop preload="metadata" aria-label="Light-sheet z-stack through cellular planes" src="/media/research/model-systems/z-stack.mp4" poster="/media/research/model-systems/z-stack-poster.jpg" />
              </div>
              <PlaybackControls label="Seek through Light-sheet z-stack through cellular planes" />
              <figcaption>
                <span>Light-sheet z-stack through cellular planes</span>
                <small>© Marc Duque Ramírez</small>
              </figcaption>
            </figure>
            <figure className="plate comparison">
              <div className="frame">
                <video style={{ "--ratio": "392/654" } as React.CSSProperties} playsInline muted loop preload="metadata" aria-label="Individual cells identified by the custom segmentation algorithm" src="/media/research/model-systems/neuron-segmentation-labels.mp4" poster="/media/research/model-systems/neuron-segmentation-labels-poster.jpg" />
                <video style={{ "--ratio": "392/654" } as React.CSSProperties} playsInline muted loop preload="metadata" aria-label="Cell segmentation overlaid on the light-sheet volume" src="/media/research/model-systems/neuron-segmentation-overlay.mp4" poster="/media/research/model-systems/neuron-segmentation-overlay-poster.jpg" />
                <div className="seam" />
                <input className="wipe" aria-label="Reveal more cell labels or overlay" type="range" min="0" max="100" defaultValue="50" />
              </div>
              <PlaybackControls label="Seek through cell segmentation" />
              <div className="points">
                <button data-split="100">Labels</button>
                <button data-split="50" aria-pressed="true">Compare</button>
                <button data-split="0">Overlay</button>
              </div>
              <figcaption>
                <span>LS.2 · Individual cells identified by the custom segmentation algorithm<br />LS.3 · Cell segmentation overlaid on the light-sheet volume</span>
                <small>© Marc Duque Ramírez</small>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <div className="ey">Future extension · Adult fish</div>
          <h2>Carry optical access into adulthood.</h2>
          <p>Small, paedomorphic fish may make mature behavior accessible without giving up the optical advantages of larvae. <em>Danionella cerebrum</em> is already an emerging model for imaging the adult brain; <em>Paedocypris progenetica</em> is a more exploratory possibility whose experimental toolkit would need to be developed.</p>
          <p>This is a future direction rather than a current experimental program.</p>
          <div className="pair adults">
            <div className="animal">
              <figure className="plate">
                <div className="frame">
                  <button className="zoom" aria-label="Enlarge image"><Image unoptimized width={1645} height={1070} alt="Adult Danionella cerebrum" decoding="async" src="/media/research/model-systems/danionella-cerebrum.jpg" loading="lazy" /><i>⤢</i></button>
                </div>
                <figcaption>
                  <span>Adult Danionella cerebrum</span>
                  <small>© Ralf Britz</small>
                </figcaption>
              </figure>
              <p>Image: Ralf Britz / Senckenberg Natural History Collections Dresden, via the <a href="https://www.nmbe.ch/en/paragraph_gallery/6418" target="_blank" rel="noreferrer">Natural History Museum of Bern</a>. Scientific context: <a href="https://www.nature.com/articles/s41598-021-97600-0" target="_blank" rel="noreferrer">Britz, Conway &amp; Rüber (2021)</a>.</p>
            </div>
            <div className="animal">
              <figure className="plate">
                <div className="frame">
                  <button className="zoom" aria-label="Enlarge image"><Image unoptimized width={1920} height={1285} alt="Adult Paedocypris progenetica" decoding="async" src="/media/research/model-systems/paedocypris-progenetica-uio.jpg" loading="lazy" /><i>⤢</i></button>
                </div>
                <figcaption>
                  <span>Adult Paedocypris progenetica</span>
                  <small>Titan · University of Oslo</small>
                </figcaption>
              </figure>
              <p>Image: <a href="https://www.titan.uio.no/english/2018/bilder/parring2.jpg" target="_blank" rel="noreferrer">Titan, University of Oslo</a>. Scientific context: <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC1560243/" target="_blank" rel="noreferrer">Kottelat et al. (2006)</a>.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="band next">
        <div className="wrap">
          <div className="ey">Return</div>
          <Link className="biglink" href="/research">Research overview <i>→</i></Link>
        </div>
      </section>
    </main>
  );
}
