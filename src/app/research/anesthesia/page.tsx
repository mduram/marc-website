import type { Metadata } from "next";
import Link from "next/link";
import PlaybackControls from "@/components/PlaybackControls";

export const metadata: Metadata = {
  title: "General Anesthesia",
  description: "Whole-brain imaging, behavior, and physiology during anesthetic induction and recovery.",
};

export default function AnesthesiaPage() {
  return (
    <main tabIndex={-1} data-page="research/anesthesia">
      <section className="band studyLead">
        <div className="wrap">
          <div className="split study">
            <div className="left">
              <div className="return">
                <Link href="/research">← &nbsp; Research</Link>
              </div>
              <div className="ey">03 &nbsp; / &nbsp; Pharmacology · Whole-brain dynamics · Recovery</div>
              <h1>General anesthesia across the whole brain</h1>
              <h3>Whole-brain activity through anesthetic induction and recovery.</h3>
              <p>We study the mechanisms by which state-of-the-art anesthetics and novel compounds induce anesthesia.</p>
            </div>
            <div className="right">
              <figure className="plate primary">
                <div className="frame">
                  <video style={{ "--ratio": "864/486" } as React.CSSProperties} playsInline muted loop preload="metadata" aria-label="Whole-brain activity in a larval zebrafish during propofol anesthesia" src="/media/research/anesthesia/hero.mp4" poster="/media/research/anesthesia/hero-poster.jpg" />
                </div>
                <PlaybackControls label="Seek through Whole-brain activity during propofol anesthesia, aligned to the loss of swimming" />
                <div className="points">
                  <button aria-pressed="true" data-sec="5" data-note="During propofol exposure.">Propofol</button>
                  <button aria-pressed="false" data-sec="7.2" data-note="Swimming stops during exposure.">Swims stop</button>
                  <button aria-pressed="false" data-sec="15" data-note="Whole-brain activity after washout.">Washout</button>
                  <button aria-pressed="false" data-sec="42" data-note="Swimming returns after washout.">Swims resume</button>
                </div>
                <div className="cue">During propofol exposure.</div>
                <figcaption>
                  <span>Whole-brain activity during propofol anesthesia, aligned to the loss of swimming</span>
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
              <h2>A controlled, reversible transition measured across the brain.</h2>
              <p>We are building region-level and single-cell calcium-dynamics maps across anesthetics to identify the circuit-level mechanisms that govern induction, maintenance, and emergence. By comparing compounds with established targets—including GABA<sub>A</sub> receptor modulators and NMDA receptor antagonists—with novel anesthetics whose molecular targets remain unknown, we aim to distinguish shared brain-wide dynamics from mechanism-specific effects.</p>
              <p>To verify loss of nociceptive responsiveness, we measure whole-brain responses following TRPA1 activation. The same setup simultaneously tracks heart rate and other physiological parameters, allowing us to assess anesthetic side effects and safety.</p>
            </div>
            <div className="right">
              <figure className="plate">
                <div className="frame">
                  <video style={{ "--ratio": "960/474" } as React.CSSProperties} playsInline muted loop preload="metadata" aria-label="Analysis view comparing neural populations and behavior during anesthesia" src="/media/research/anesthesia/population-analysis.mp4" poster="/media/research/anesthesia/population-analysis-poster.jpg" />
                </div>
                <PlaybackControls label="Seek through Population-level analysis links neural subgroups, brain-wide trajectories, and the loss and recovery of swimming" />
                <figcaption>
                  <span>Population-level analysis links neural subgroups, brain-wide trajectories, and the loss and recovery of swimming</span>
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
            <h3>Comparative anesthesia</h3>
            <p>Current work extends the same measurements across compounds and doses to identify shared and drug-specific brain-wide changes.</p>
          </div>
          <div className="methodline">
            <div className="ey">Methods</div>
            <p>Whole-brain light-sheet imaging · Single-cell analysis · Pharmacology · Behavior · Physiology · Controlled drug delivery</p>
          </div>
        </div>
      </section>
      <section className="band next">
        <div className="wrap">
          <div className="ey">Next</div>
          <Link className="biglink" href="/research/model-systems">Methods & model system <i>→</i></Link>
        </div>
      </section>
    </main>
  );
}
