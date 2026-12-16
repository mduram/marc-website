import type { Metadata } from "next";
import Link from "next/link";
import PlaybackControls from "@/components/PlaybackControls";

export const metadata: Metadata = {
  title: "Futility-Induced Passivity",
  description: "A virtual-reality assay for measuring and perturbing the transition from persistent swimming to passivity.",
};

export default function BehavioralTransitionsPage() {
  return (
    <main tabIndex={-1} data-page="research/behavioral-transitions">
      <section className="band studyLead">
        <div className="wrap">
          <div className="split study">
            <div className="left">
              <div className="return">
                <Link href="/research">← &nbsp; Research</Link>
              </div>
              <div className="ey">01 &nbsp; / &nbsp; Virtual reality · Behavior · Neuromodulation</div>
              <h1>Futility-induced passivity</h1>
              <h3>A controlled transition from persistent swimming to passivity.</h3>
              <p>We combine a tail-free virtual-reality assay with whole-brain calcium imaging, quantitative behavior, and causal perturbations to understand the mechanisms underlying the transition.</p>
            </div>
            <div className="right">
              <figure className="plate primary">
                <div className="frame">
                  <video style={{ "--ratio": "640/360" } as React.CSSProperties} playsInline muted loop preload="metadata" aria-label="Head-restrained, tail-free larval zebrafish during the virtual-reality assay" src="/media/research/behavioral-transitions/hero.mp4" poster="/media/research/behavioral-transitions/hero-poster.jpg" />
                </div>
                <PlaybackControls label="Seek through The tail-free virtual-reality assay switches from movement-dependent feedback to open loop" />
                <div className="points">
                  <button aria-pressed="true" data-sec="0" data-note="Each swim changes the motion of the gratings.">Closed loop</button>
                  <button aria-pressed="false" data-sec="18" data-note="Open loop. The gratings keep moving independently of the fish’s efforts.">Struggle</button>
                  <button aria-pressed="false" data-sec="37" data-note="The fish stops swimming while the gratings keep moving.">Passivity</button>
                </div>
                <div className="cue">Each swim changes the motion of the gratings.</div>
                <figcaption>
                  <span>The tail-free virtual-reality assay switches from movement-dependent feedback to open loop</span>
                  <small>© Marc Duque Ramírez</small>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>
      <section className="band reading">
        <div className="wrap">
          <div className="split overview">
            <div className="left">
              <div className="ey">What we did</div>
              <h2>How the assay works.</h2>
              <p>A head-fixed, tail-free larval zebrafish swims against forward-moving gratings. During closed loop, each swim changes the visual feedback and signals effective forward motion. During open loop, swimming no longer affects the gratings and is therefore futile. Fish initially increase swimming vigor and struggle, then transiently stop swimming and become passive.</p>
              <p>By using whole-brain imaging, we record calcium dynamics in both neurons and glia throughout this behavioral transition. Optogenetic, pharmacological, and genetic perturbations then test the contribution of specific cells and pathways.</p>
              <div className="links">
                <a href="https://doi.org/10.1016/j.cell.2019.05.050" target="_blank" rel="noopener noreferrer">Mu et al., Cell (2019) <i>↗</i></a>
                <a href="https://pubmed.ncbi.nlm.nih.gov/31031000/" target="_blank" rel="noopener noreferrer">Andalman et al., Cell (2019) <i>↗</i></a>
                <a href="https://doi.org/10.1016/j.neuron.2024.11.011" target="_blank" rel="noopener noreferrer">Duque et al., Neuron (2025) <i>↗</i></a>
              </div>
            </div>
            <div className="right">
              <figure className="plate">
                <div className="frame">
                  <video style={{ "--ratio": "720/406" } as React.CSSProperties} playsInline muted loop preload="metadata" aria-label="A freely swimming larval zebrafish alternates between swimming against the current and being carried by it" src="/media/research/behavioral-transitions/free-swimming-flow.mp4" poster="/media/research/behavioral-transitions/free-swimming-flow-poster.jpg" />
                </div>
                <PlaybackControls label="Seek through A freely swimming zebrafish alternates between swimming against the flow and giving up" />
                <figcaption>
                  <span>A freely swimming zebrafish alternates between swimming against the flow and giving up</span>
                  <small>© Marc Duque Ramírez</small>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <div className="ey">Current directions</div>
          <div className="direction">
            <h3>Dorsal raphe and circuit architecture</h3>
            <p>Current work tests how the serotonergic dorsal raphe and its downstream circuits may compute futility and modulate the transition to passivity. We combine connectomics from a whole-brain electron-microscopy dataset with whole-brain imaging, pharmacology, and optogenetic perturbations to investigate how this dorsal raphe population communicates with the norepinephrine–astroglia circuit described by <a className="underline" href="https://doi.org/10.1016/j.cell.2019.05.050" target="_blank" rel="noreferrer">Mu et al. (2019)</a> and the habenula–raphe circuit described by <a className="underline" href="https://pubmed.ncbi.nlm.nih.gov/31031000/" target="_blank" rel="noreferrer">Andalman et al. (2019)</a>, and whether these pathways are connected.</p>
          </div>
          <div className="methodline">
            <div className="ey">Methods</div>
            <p>Futility-induced passivity using virtual reality · Whole-brain imaging · Quantitative behavior · Connectomics from whole-brain electron microscopy · Optogenetic perturbation · Pharmacological perturbation</p>
          </div>
        </div>
      </section>
      <section className="band next">
        <div className="wrap">
          <div className="ey">Next</div>
          <Link className="biglink" href="/research/pharmacology-plasticity">Pharmacology & plasticity <i>→</i></Link>
        </div>
      </section>
    </main>
  );
}
