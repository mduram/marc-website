import Link from "next/link";
import PlaybackControls from "@/components/PlaybackControls";

export default function Home() {
  return (
    <main tabIndex={-1} data-page="home">
      <section className="dive">
        <div className="stage">
          <div className="shoalHero surface">
            <canvas id="shoal" aria-hidden="true" />
            <div className="examine" hidden>
              <div className="inspectBar">
                <div className="switchScale" role="group" aria-label="Magnification">
                  <button data-scale="larva" aria-pressed="true">Larva</button>
                  <button data-scale="brain" aria-pressed="false">Brain</button>
                </div>
                <button className="returnFish">Return to Dive &nbsp; ×</button>
              </div>
              <div className="viewPane" hidden />
              <div className="clipControls">
                <div className="capLine">
                  <div className="ey">Illustrated larva · Recorded brain activity</div>
                  <output>0.0 s</output>
                </div>
                <div className="scrubber">
                  <button className="playTrace" aria-label="Pause close-up">Ⅱ</button>
                  <input type="range" min="0" max="1000" defaultValue="0" aria-label="Seek through calcium imaging" />
                </div>
              </div>
            </div>
            <div className="ambient" />
            <div className="center">
              <div className="ey">Systems neuroscience · Engert Lab &nbsp; / &nbsp; Harvard University</div>
              <h1>How brain states shape behavior—and <em>what makes them change.</em></h1>
              <button className="sink" data-jump="1">Follow the larva <i>↓</i></button>
            </div>
            <div className="waterline">
              <Link className="jump" href="/research">Research <i>→</i></Link>
              <Link className="jump" href="/publications">Publications <i>→</i></Link>
              <button className="cueFish" aria-label="Inspect the illustrated larva with recorded calcium imaging" aria-pressed="false"><span>Illustrated larva · Recorded brain activity</span><b>Inspect</b></button>
              <button id="still" aria-label="Pause animated illustration">Pause motion</button>
            </div>
          </div>
          <div className="submerged">
            <div className="wrap">
              <div className="depthCopy">
                <div className="ey">Brain-wide dynamics · Behavioral transitions</div>
                <h2>Whole-brain calcium imaging</h2>
                <p>I study how brain-wide dynamics define states that make particular behaviors more or less likely, and how sensory evidence, circuits, neuromodulators, and drugs move the brain from one state to another.</p>
                <div className="links">
                  <Link className="jump" href="/research">Research <i>→</i></Link>
                  <Link className="jump" href="/publications">Publications <i>→</i></Link>
                </div>
              </div>
              <figure className="plate brain">
                <div className="frame">
                  <video style={{ "--ratio": "826/512" } as React.CSSProperties} playsInline muted loop preload="auto" aria-label="Cellular-resolution activity across a 7-day-old larval zebrafish brain" src="/media/home/hero-brain.mp4" poster="/media/home/hero-brain-poster.jpg" />
                </div>
                <PlaybackControls label="Seek through Whole-brain calcium imaging" />
                <figcaption>
                  <span>Whole-brain calcium imaging</span>
                  <small>7 dpf · H2B-GCaMP7f</small>
                </figcaption>
              </figure>
              <button className="ascend" data-jump="0">↑ &nbsp; Surface</button>
            </div>
          </div>
        </div>
      </section>
      <section className="band questions">
        <div className="wrap">
          <div className="split">
            <div className="left">
              <div className="ey">Research question</div>
              <h2>Two linked questions.</h2>
              <p>How does ongoing neural activity shape behavior, and how does activation of specific circuits—through neuromodulators and receptors—cause that activity to change?</p>
            </div>
            <div className="right">
              <div className="q">
                <div className="ey">01 · State to behavior</div>
                <h3>How does brain-wide activity shape what an animal does?</h3>
                <p>I examine how neural dynamics and molecular signaling make particular responses more or less likely as an animal interacts with its environment.</p>
              </div>
              <div className="q">
                <div className="ey">02 · Transition control</div>
                <h3>What moves the brain from one state to another?</h3>
                <p>I ask how circuits, neuromodulators, and receptors integrate sensory evidence and experience, then initiate or reverse a transition between brain states.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="band head">
        <div className="wrap">
          <div className="ey">Current research</div>
          <h2>Brain state transitions.</h2>
          <p>Three stories centered on state transitions: one triggered when an animal detects that its actions are futile, one with lasting consequences after a brief chemical perturbation, and one profound but reversible transition induced by general anesthetics.</p>
        </div>
      </section>
      <section id="story-futility" className="band chapter step0">
        <div className="wrap">
          <div className="split drift">
            <div className="left">
              <div className="ey">01 · Behavioral transition</div>
              <h2>When action becomes futile.</h2>
              <p>In a tail-free virtual-reality assay, swimming initially produces visual feedback. When that feedback is removed, the same actions become futile: fish first increase their effort, then transition to passivity. We are testing how the serotonergic dorsal raphe and its downstream circuits compute futility and modulate this transition.</p>
              <Link className="jump" href="/research/behavioral-transitions">Futility-induced passivity <i>→</i></Link>
            </div>
            <div className="right">
              <figure className="plate focusFilm">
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
        </div>
      </section>
      <section id="story-ketamine" className="band chapter step1">
        <div className="wrap">
          <div className="split drift">
            <div className="left">
              <div className="ey">02 · Chemical perturbation</div>
              <h2>Compounds that change state.</h2>
              <p>In humans, ketamine and psychedelics can produce profound and persistent changes in brain state after a single dose. We study how these compounds act through specific receptors, cell types, circuits, and neuromodulators to alter brain dynamics and behavior. Our work showed that ketamine persistently suppresses futility-induced passivity through plasticity in a norepinephrine–astroglial circuit; we are now adapting the assay to screen for new antidepressant compounds.</p>
              <Link className="jump" href="/research/pharmacology-plasticity">Ketamine & psychedelics <i>→</i></Link>
            </div>
            <div className="right">
              <figure className="plate focusFilm">
                <div className="frame">
                  <video style={{ "--ratio": "900/760" } as React.CSSProperties} playsInline muted loop preload="metadata" aria-label="Ketamine-evoked astroglial calcium activity" src="/media/research/pharmacology-plasticity/fish-ketamine-waves.mp4" poster="/media/research/pharmacology-plasticity/fish-ketamine-waves-poster.jpg" />
                </div>
                <PlaybackControls label="Seek through Ketamine-evoked astroglial calcium activity" />
                <figcaption>
                  <span>Ketamine-evoked astroglial calcium activity</span>
                  <small>© Duque et al. 2025</small>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>
      <section id="story-anesthesia" className="band chapter step2">
        <div className="wrap">
          <div className="split drift">
            <div className="left">
              <div className="ey">03 · General anesthesia</div>
              <h2>A reversible whole-brain transition.</h2>
              <p>General anesthetics produce a clinically important, profound, and reversible transition in brain state, yet its circuit-level mechanisms remain poorly understood. We use larval zebrafish to identify the neural dynamics and circuits that underlie this transition.</p>
              <Link className="jump" href="/research/anesthesia">General anesthesia <i>→</i></Link>
            </div>
            <div className="right">
              <figure className="plate focusFilm">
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
      </section>
      <section className="band directions">
        <div className="wrap">
          <div className="split">
            <div className="left">
              <div className="ey">Explore in detail</div>
              <h2>Research directions.</h2>
            </div>
            <div className="right">
              <Link className="entry" href="/research/behavioral-transitions"><span className="ey">01</span><div>
                  <h3>Futility-induced passivity</h3>
                  <p>A virtual-reality assay for studying the switch from struggling to giving up.</p>
                </div><i>↗</i></Link>
              <Link className="entry" href="/research/pharmacology-plasticity"><span className="ey">02</span><div>
                  <h3>Ketamine & psychedelics</h3>
                  <p>How chemical perturbations produce lasting changes in brain and behavioral states after a single dose.</p>
                </div><i>↗</i></Link>
              <Link className="entry" href="/research/anesthesia"><span className="ey">03</span><div>
                  <h3>General anesthesia</h3>
                  <p>Whole-brain dynamics during induction, loss of responsiveness, and recovery.</p>
                </div><i>↗</i></Link>
              <Link className="entry" href="/research/model-systems"><span className="ey">04</span><div>
                  <h3>Model organisms & imaging</h3>
                  <p>Larval zebrafish, light-sheet microscopy, and transparent adult fish.</p>
                </div><i>↗</i></Link>
            </div>
          </div>
        </div>
      </section>
      <section className="band strip">
        <div className="wrap">
          <div className="grid">
            <div className="q">
              <Link className="jump" href="/publications">Publications <i>→</i></Link>
              <p>Selected papers and journal links</p>
            </div>
            <div className="q">
              <Link className="jump" href="/press">Press <i>→</i></Link>
              <p>Reporting and public communication</p>
            </div>
            <div className="q">
              <Link className="jump" href="/journey">Research journey <i>→</i></Link>
              <p>Training across five research environments</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
