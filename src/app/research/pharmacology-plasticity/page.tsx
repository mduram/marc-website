import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import PlaybackControls from "@/components/PlaybackControls";

export const metadata: Metadata = {
  title: "Ketamine, Astroglia & Persistent Behavioral Change",
  description: "Behavioral, cellular, and brain-wide measurements of the persistent effects of a single ketamine exposure.",
};

export default function PharmacologyPlasticityPage() {
  return (
    <main tabIndex={-1} data-page="research/pharmacology-plasticity">
      <section className="band studyLead">
        <div className="wrap">
          <div className="split study">
            <div className="left">
              <div className="return">
                <Link href="/research">← &nbsp; Research</Link>
              </div>
              <div className="ey">02 &nbsp; / &nbsp; Ketamine · Astroglia · Persistent plasticity</div>
              <h1>Ketamine, astroglia, and persistent behavioral change</h1>
              <h3>A single ketamine exposure can have long-lasting effects on neural circuit activity and behavior. How?</h3>
              <p>We combine virtual-reality behavior, whole-brain calcium imaging, pharmacology, and causal perturbations to follow ketamine&apos;s effects during exposure and after the drug has been removed.</p>
            </div>
            <div className="right">
              <figure className="plate primary">
                <div className="frame">
                  <video style={{ "--ratio": "1280/720" } as React.CSSProperties} playsInline muted loop preload="metadata" aria-label="Astroglial calcium activity in two larval zebrafish following ketamine exposure" src="/media/research/pharmacology-plasticity/hero.mp4" poster="/media/research/pharmacology-plasticity/hero-poster.jpg" />
                </div>
                <PlaybackControls label="Seek through Ketamine evokes large calcium waves in astroglia across two simultaneously imaged larval zebrafish" />
                <figcaption>
                  <span>Ketamine evokes large calcium waves in astroglia across two simultaneously imaged larval zebrafish</span>
                  <small>© Duque et al. 2025</small>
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
              <h2>A single ketamine dose changes responses to futile actions.</h2>
              <p>We measured behavior before and after a brief ketamine exposure and found a marked decrease in the time spent passive during open loop—when actions are futile—even after washout.</p>
              <p>Imaging and perturbation experiments identified a norepinephrine–astroglial component of this persistent effect and showed that ketamine also stimulates astrocytic calcium activity in mammals. <a className="underline" href="https://doi.org/10.1016/j.neuron.2024.11.011" target="_blank" rel="noreferrer">Read the paper for the full mechanistic story.</a></p>
              <div className="links">
                <a href="https://doi.org/10.1016/j.neuron.2024.11.011" target="_blank" rel="noopener noreferrer">Duque et al., Neuron (2025) <i>↗</i></a>
              </div>
            </div>
            <div className="right">
              <figure className="plate">
                <div className="frame">
                  <button className="zoom" aria-label="Enlarge image"><Image unoptimized width={1400} height={1404} alt="Graphical abstract for the ketamine and astroglial plasticity study" decoding="async" src="/media/research/pharmacology-plasticity/graphical-abstract.jpg" loading="lazy" /><i>⤢</i></button>
                </div>
                <figcaption>
                  <span>Graphical summary of the norepinephrine–astroglial mechanism and its persistent behavioral effect</span>
                  <small>© Duque et al. 2025</small>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>
      <section className="band contrast">
        <div className="wrap">
          <div className="split">
            <div className="left">
              <div className="ey">Duque et al. · Neuron · 2025</div>
              <h3>Astrocytes in mouse retrosplenial cortex respond to ketamine, extending the observation across vertebrate systems</h3>
              <Link className="jump" href="/publications">Publications <i>→</i></Link>
            </div>
            <div className="right">
              <figure className="plate">
                <div className="frame">
                  <video style={{ "--ratio": "432/372" } as React.CSSProperties} playsInline muted loop preload="metadata" aria-label="Calcium imaging of mouse retrosplenial cortex astrocytes responding to ketamine" src="/media/research/pharmacology-plasticity/mouse-astrocytes.mp4" poster="/media/research/pharmacology-plasticity/mouse-astrocytes-poster.jpg" />
                </div>
                <PlaybackControls label="Seek through Astrocytes in mouse retrosplenial cortex respond to ketamine, extending the observation across vertebrate systems" />
                <figcaption>
                  <span>Astrocytes in mouse retrosplenial cortex respond to ketamine, extending the observation across vertebrate systems</span>
                  <small>© Duque et al. 2025</small>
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
            <h3>From ketamine to psychedelics</h3>
            <p>We are also studying how psychedelics, acting through different molecular targets, produce persistent changes in brain and behavioral states, using the same combination of longitudinal behavior and whole-brain imaging.</p>
          </div>
          <div className="direction">
            <h3>Antidepressant screening</h3>
            <p>We are adapting the futility-induced passivity assay into a higher-throughput screen to identify novel compounds with potential antidepressant properties. The larval zebrafish platform uses relatively little compound, allows many conditions to be tested in parallel, and can distinguish effects specific to open-loop futility from general hyperlocomotion and other nonspecific side effects within the same assay. In <a className="underline" href="https://doi.org/10.1016/j.neuron.2024.11.011" target="_blank" rel="noreferrer">Duque et al. (2025)</a>, we showed that the assay is sensitive to novel non-psychedelic 5-HT2A receptor agonists, including AAZ-A-154, R-69, and TBG.</p>
            <figure className="plate">
              <div className="frame">
                <button className="zoom" aria-label="Enlarge image"><Image unoptimized width={2026} height={1068} alt="Matrix comparing open-loop passivity and closed-loop locomotor effects across compounds with different receptor targets" decoding="async" src="/media/research/pharmacology-plasticity/antidepressant-screening-full.png" loading="lazy" /><i>⤢</i></button>
              </div>
              <figcaption>
                <span>Results from a small screen of compounds with different receptor targets, illustrating selective effects on futility-induced passivity · © Duque et al. 2025</span>
              </figcaption>
            </figure>
          </div>
          <div className="methodline">
            <div className="ey">Methods</div>
            <p>Pharmacology · Circuit imaging · Astroglial signaling · Quantitative behavior · Molecular perturbation · Longitudinal analysis · Antidepressant screening</p>
          </div>
        </div>
      </section>
      <section className="band next">
        <div className="wrap">
          <div className="ey">Next</div>
          <Link className="biglink" href="/research/anesthesia">General anesthesia <i>→</i></Link>
        </div>
      </section>
    </main>
  );
}
