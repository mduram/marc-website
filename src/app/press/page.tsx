import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Press",
  description: "Press coverage of Marc Duque Ramírez's research in neuroscience and sonogenetics.",
};

export default function PressPage() {
  return (
    <main tabIndex={-1} data-page="press">
      <section className="band intro">
        <div className="wrap">
          <div className="ey">Press &amp; public communication · 2022—2026</div>
          <h1>Research beyond the paper.</h1>
          <p>Selected reporting on astroglia, ketamine, and sonogenetics.</p>
        </div>
      </section>
      <section className="band reading featured">
        <div className="wrap">
          <div className="ey">Featured · 2026</div>
          <h2>Astrocytes move to the center of the story.</h2>
          <article className="clipping">
            <figure className="plate">
              <div className="frame">
                <button className="zoom" aria-label="Enlarge image"><Image unoptimized width={960} height={826} alt="Calcium activity in mouse cortical astrocytes" decoding="async" src="/media/research/pharmacology-plasticity/mouse-astrocytes-poster.jpg" loading="lazy" /><i>⤢</i></button>
              </div>
              <figcaption>
                <span>Calcium activity in mouse cortical astrocytes</span>
              </figcaption>
            </figure>
            <div className="report">
              <div className="ey">Quanta Magazine · January 30, 2026</div>
              <h3><a href="https://www.quantamagazine.org/once-thought-to-support-neurons-astrocytes-turn-out-to-be-in-charge-20260130/" target="_blank" rel="noopener noreferrer">Once Thought To Support Neurons, Astrocytes Turn Out To Be in Charge <i>↗</i></a></h3>
              <p>A field-level feature on astrocytes as active regulators of neural activity, including the 2025 Science studies across fish, flies, and mice.</p>
              <div className="terms">Astroglia · Neuromodulation</div>
            </div>
          </article>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <div className="ey">Coverage archive</div>
          <h2>Selected stories</h2>
          <div className="archive">
            <article className="clipping">
              <figure className="plate">
                <div className="frame">
                  <button className="zoom" aria-label="Enlarge image"><Image unoptimized width={1400} height={1404} alt="Graphical abstract of ketamine action in an astroglial circuit" decoding="async" src="/media/research/pharmacology-plasticity/graphical-abstract.jpg" loading="lazy" /><i>⤢</i></button>
                </div>
                <figcaption>
                  <span>Graphical abstract of ketamine action in an astroglial circuit</span>
                </figcaption>
              </figure>
              <div className="report">
                <div className="ey">Harvard Gazette · January 27, 2025</div>
                <h3><a href="https://news.harvard.edu/gazette/story/2025/01/how-exactly-does-ketamine-work-new-research-offers-insight/" target="_blank" rel="noopener noreferrer">How exactly does ketamine work? New research offers insight. <i>↗</i></a></h3>
                <p>A conversation with Marc Duque Ramírez and Alex Chen about ketamine, astroglia, and persistent changes in behavioral perseverance.</p>
                <div className="terms">Ketamine · Plasticity</div>
              </div>
            </article>
            <article className="clipping">
              <figure className="plate">
                <div className="frame">
                  <button className="zoom" aria-label="Enlarge image"><Image unoptimized width={640} height={360} alt="Head-restrained, tail-free larval zebrafish during a virtual-reality behavioral assay" decoding="async" src="/media/research/behavioral-transitions/hero-poster.jpg" loading="lazy" /><i>⤢</i></button>
                </div>
                <figcaption>
                  <span>Head-restrained, tail-free larval zebrafish during a virtual-reality behavioral assay</span>
                </figcaption>
              </figure>
              <div className="report">
                <div className="ey">NPR · January 7, 2025</div>
                <h3><a href="https://www.npr.org/sections/shots-health-news/2025/01/07/nx-s1-5250210/tiny-fish-on-ketamine-may-show-how-drug-eases-depression" target="_blank" rel="noopener noreferrer">Tiny fish on ketamine may show how drug eases depression <i>↗</i></a></h3>
                <p>Coverage of the Neuron study on ketamine, astroglia, and persistent changes in futility-induced passivity.</p>
                <div className="terms">Ketamine · Behavior</div>
              </div>
            </article>
            <article className="clipping">
              <figure className="plate">
                <div className="frame">
                  <button className="zoom" aria-label="Enlarge image"><Image unoptimized width={720} height={720} alt="Neuronal calcium activity during ultrasound stimulation" decoding="async" src="/media/journey/salk/main-poster.jpg" loading="lazy" /><i>⤢</i></button>
                </div>
                <figcaption>
                  <span>Neuronal calcium activity during ultrasound stimulation</span>
                </figcaption>
              </figure>
              <div className="report">
                <div className="ey">EL PAÍS · March 16, 2022</div>
                <h3><a href="https://english.elpais.com/science-tech/2022-03-16/how-scientists-are-using-ultrasound-to-control-the-cells-of-mammals.html" target="_blank" rel="noopener noreferrer">How scientists are using ultrasound to control neuron functions <i>↗</i></a></h3>
                <p>An interview with Marc about the first-author Nature Communications study and the possibilities and limits of sonogenetics.</p>
                <div className="terms">Sonogenetics · Ultrasound</div>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="band next">
        <div className="wrap">
          <div className="ey">Source material</div>
          <Link className="biglink" href="/publications">Read the published work <i>→</i></Link>
        </div>
      </section>
    </main>
  );
}
