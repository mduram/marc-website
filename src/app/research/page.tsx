import type { Metadata } from "next";
import Link from "next/link";
import PlaybackControls from "@/components/PlaybackControls";

export const metadata: Metadata = {
  title: "Research",
  description: "Research on how brain-wide activity shapes behavior and how circuits, neuromodulators, and drugs make that activity change.",
};

export default function ResearchPage() {
  return (
    <main tabIndex={-1} data-page="research">
      <section className="band intro">
        <div className="wrap">
          <div className="ey">Research index &nbsp; / &nbsp; Program 2022—present</div>
          <h1>Neural dynamics and behavioral change.</h1>
          <div className="pair">
            <p>How does ongoing activity across the brain influence what an animal does?</p>
            <p>How does activation of specific circuits, through neuromodulators and receptors, cause that activity to shift between states?</p>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <div className="ey">Projects 01—03</div>
          <h2>Current projects</h2>
          <p>The work uses controlled behavior, whole-brain imaging, connectomics, and pharmacology to move between molecular mechanisms and changes in behavior.</p>
          <div className="projects">
            <div className="split project">
              <div className="left">
                <div className="ey">01 / Virtual reality · Behavior · Neuromodulation</div>
                <h2><Link className="textlink" href="/research/behavioral-transitions">Futility-induced passivity <i>→</i></Link></h2>
                <h3>How does evidence that an action is futile lead an animal to stop trying?</h3>
                <p>A tail-free virtual-reality assay makes the switch from struggling to passivity experimentally accessible. Current work tests how the serotonergic dorsal raphe and downstream circuits compute futility and modulate this transition.</p>
                <div className="terms">Futility-induced passivity using virtual reality · Whole-brain imaging · Electron microscopy · Optogenetics</div>
                <Link className="jump" href="/research/behavioral-transitions">Open project <i>→</i></Link>
              </div>
              <div className="right">
                <figure className="plate">
                  <div className="frame">
                    <video style={{ "--ratio": "640/360" } as React.CSSProperties} playsInline muted loop preload="metadata" aria-label="Futility-induced passivity in a tail-free virtual-reality assay" src="/media/research/behavioral-transitions/hero.mp4" poster="/media/research/behavioral-transitions/hero-poster.jpg" />
                  </div>
                  <PlaybackControls label="Seek through Futility-induced passivity in a tail-free virtual-reality assay" />
                  <div className="points">
                    <button aria-pressed="true" data-sec="0" data-note="Each swim changes the motion of the gratings.">Closed loop</button>
                    <button aria-pressed="false" data-sec="18" data-note="Open loop. The gratings keep moving independently of the fish’s efforts.">Struggle</button>
                    <button aria-pressed="false" data-sec="37" data-note="The fish stops swimming while the gratings keep moving.">Passivity</button>
                  </div>
                  <div className="cue">Each swim changes the motion of the gratings.</div>
                  <figcaption>
                    <span>Futility-induced passivity in a tail-free virtual-reality assay</span>
                    <small>© Marc Duque Ramírez</small>
                  </figcaption>
                </figure>
              </div>
            </div>
            <div className="split project">
              <div className="left">
                <div className="ey">02 / Ketamine · Astroglia · Plasticity</div>
                <h2><Link className="textlink" href="/research/pharmacology-plasticity">Ketamine, astroglia, and persistent behavioral change <i>→</i></Link></h2>
                <h3>How can one dose of ketamine produce a long-lasting change in the response to futility?</h3>
                <p>A brief ketamine exposure produces a norepinephrine-dependent calcium response in astroglia and persistently suppresses futility-induced passivity after washout. The same behavioral assay is now being adapted for higher-throughput antidepressant screening.</p>
                <div className="terms">Pharmacology · Circuit imaging · Quantitative behavior · Cellular signaling</div>
                <Link className="jump" href="/research/pharmacology-plasticity">Open project <i>→</i></Link>
              </div>
              <div className="right">
                <figure className="plate">
                  <div className="frame">
                    <video style={{ "--ratio": "1280/720" } as React.CSSProperties} playsInline muted loop preload="metadata" aria-label="Ketamine-evoked astroglial calcium activity" src="/media/research/pharmacology-plasticity/hero.mp4" poster="/media/research/pharmacology-plasticity/hero-poster.jpg" />
                  </div>
                  <PlaybackControls label="Seek through Ketamine-evoked astroglial calcium activity" />
                  <figcaption>
                    <span>Ketamine-evoked astroglial calcium activity</span>
                    <small>© Duque et al. 2025</small>
                  </figcaption>
                </figure>
              </div>
            </div>
            <div className="split project">
              <div className="left">
                <div className="ey">03 / Anesthesia · Whole-brain imaging · Recovery</div>
                <h2><Link className="textlink" href="/research/anesthesia">General anesthesia across the whole brain <i>→</i></Link></h2>
                <h3>How do anesthetic compounds move the whole brain into and out of a different state?</h3>
                <p>I use whole-brain imaging to compare how anesthetic compounds with different molecular targets induce anesthesia and support recovery.</p>
                <div className="terms">Whole-brain light-sheet imaging · Single-cell analysis · Pharmacology · Behavior</div>
                <Link className="jump" href="/research/anesthesia">Open project <i>→</i></Link>
              </div>
              <div className="right">
                <figure className="plate">
                  <div className="frame">
                    <video style={{ "--ratio": "864/486" } as React.CSSProperties} playsInline muted loop preload="metadata" aria-label="Whole-brain activity during propofol anesthesia" src="/media/research/anesthesia/hero.mp4" poster="/media/research/anesthesia/hero-poster.jpg" />
                  </div>
                  <PlaybackControls label="Seek through Whole-brain activity during propofol anesthesia" />
                  <div className="points">
                    <button aria-pressed="true" data-sec="5" data-note="During propofol exposure.">Propofol</button>
                    <button aria-pressed="false" data-sec="7.2" data-note="Swimming stops during exposure.">Swims stop</button>
                    <button aria-pressed="false" data-sec="15" data-note="Whole-brain activity after washout.">Washout</button>
                    <button aria-pressed="false" data-sec="42" data-note="Swimming returns after washout.">Swims resume</button>
                  </div>
                  <div className="cue">During propofol exposure.</div>
                  <figcaption>
                    <span>Whole-brain activity during propofol anesthesia</span>
                    <small>© Marc Duque Ramírez</small>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="band methods">
        <div className="wrap">
          <div className="split">
            <div className="left">
              <div className="ey">Experimental toolkit</div>
              <h2>Methods</h2>
              <Link className="entry" href="/research/model-systems"><span className="ey">04</span><div>
                  <h3>Model organisms & imaging</h3>
                  <p>Larval zebrafish, light-sheet microscopy, and transparent adult fish.</p>
                </div><i>↗</i></Link>
            </div>
            <div className="right">
              <div className="q">
                <h3>Futility-induced passivity using virtual reality</h3>
                <p>Control the relationship between action and sensory feedback.</p>
              </div>
              <div className="q">
                <h3>Whole-brain imaging</h3>
                <p>Follow distributed neural dynamics at cellular resolution.</p>
              </div>
              <div className="q">
                <h3>Electron microscopy</h3>
                <p>Connect functional observations to circuit architecture.</p>
              </div>
              <div className="q">
                <h3>Optogenetic perturbation</h3>
                <p>Test causal roles of defined neural and glial populations.</p>
              </div>
              <div className="q">
                <h3>Quantitative behavior</h3>
                <p>Measure the structure and timing of behavioral change.</p>
              </div>
              <div className="q">
                <h3>Pharmacology</h3>
                <p>Use compounds to perturb receptor and neuromodulatory pathways and follow the consequences across scales.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="band next">
        <div className="wrap">
          <div className="ey">Next · Background</div>
          <Link className="biglink" href="/journey">Research journey <i>→</i></Link>
        </div>
      </section>
    </main>
  );
}
