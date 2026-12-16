import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "About Marc Duque Ramírez, a neuroscientist and PhD candidate at Harvard University.",
};

export default function AboutPage() {
  return (
    <main tabIndex={-1} data-page="about">
      <section className="band intro">
        <div className="wrap">
          <div className="ey">About Marc</div>
          <h1>Neuroscience across molecules, circuits, and behavior.</h1>
          <p>I am completing my PhD in the Engert Lab at Harvard, where I study how brain-wide dynamics and neuromodulatory circuits shape changes in behavior.</p>
        </div>
      </section>
      <section className="band reading">
        <div className="wrap">
          <div className="split bio">
            <div className="left">
              <figure className="plate">
                <div className="frame">
                  <button className="zoom" aria-label="Enlarge image"><Image unoptimized width={1486} height={2400} alt="Marc Duque Ramírez" decoding="async" src="/media/about/portrait-full.jpg" loading="lazy" /><i>⤢</i></button>
                </div>
                <figcaption>
                  <span>Marc Duque Ramírez</span>
                </figcaption>
              </figure>
            </div>
            <div className="right">
              <div className="ey">Short bio</div>
              <p>My current work asks how patterns of brain-wide activity shape behavior and what causes those patterns to change.</p>
              <p>I combine a futility-induced virtual-reality assay with whole-brain imaging and circuit perturbations. I also use drugs to alter neurotransmitter pathways and follow the consequences from cellular signaling to behavior.</p>
              <p>Before my PhD, I worked in chemical biology, developmental imaging, sonogenetics, and bioelectricity. That training shaped the cross-scale approach I use now.</p>
              <div className="links">
                <a href="https://scholar.google.com/citations?user=qmUQ2nYAAAAJ&hl=en" target="_blank" rel="noopener noreferrer">Google Scholar <i>↗</i></a>
                <a href="mailto:mduqueramirez@g.harvard.edu">Email ↗</a>
                <Link className="jump" href="/research">Research <i>→</i></Link>
                <Link className="jump" href="/cv">CV <i>→</i></Link>
              </div>
              <div className="terms">PhD candidate · Engert Lab, Harvard University · From Barcelona · Based in Cambridge, Massachusetts</div>
            </div>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <div className="ey">Outside the lab</div>
          <h2>Outside the lab.</h2>
          <p>I enjoy writing, playing music, football, traveling, surfing, and spending time by the sea.</p>
          <div className="hobbies">
            <figure className="plate">
              <div className="frame">
                <button className="zoom" aria-label="Enlarge image"><Image unoptimized width={1400} height={2486} alt="Heading into the water" decoding="async" src="/media/about/surf.jpg" loading="lazy" /><i>⤢</i></button>
              </div>
              <figcaption>
                <span>Heading into the water</span>
              </figcaption>
            </figure>
            <figure className="plate">
              <div className="frame">
                <button className="zoom" aria-label="Enlarge image"><Image unoptimized width={1600} height={1066} alt="Harvard club football" decoding="async" src="/media/about/football.jpg" loading="lazy" /><i>⤢</i></button>
              </div>
              <figcaption>
                <span>Harvard club football</span>
              </figcaption>
            </figure>
            <figure className="plate">
              <div className="frame">
                <button className="zoom" aria-label="Enlarge image"><Image unoptimized width={1400} height={934} alt="Playing music" decoding="async" src="/media/about/bass.jpg" loading="lazy" /><i>⤢</i></button>
              </div>
              <figcaption>
                <span>Playing music</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="band reading">
        <div className="wrap">
          <div className="ey">Teaching &amp; recognition</div>
          <h2>Teaching and recognition.</h2>
          <p>At Harvard, I have taught across foundational neurobiology, experimental biology, intelligence, and the molecular basis of behavior.</p>
          <div className="pair awards">
            <div className="items">
              <h3>Harvard teaching</h3>
              <div className="item">
                <div className="ey">2021—2025</div>
                <p>Introduction to Neurobiology · MCB 80</p>
              </div>
              <div className="item">
                <div className="ey">2022—2024</div>
                <p>Great Experiments in Biology · GenEd 1037</p>
              </div>
              <div className="item">
                <div className="ey">2023—2024</div>
                <p>Artificial and Natural Intelligence · GenEd 1125</p>
              </div>
              <div className="item">
                <div className="ey">2024—2025</div>
                <p>Molecular Basis of Behavior · Neuro 125</p>
              </div>
            </div>
            <div className="items">
              <h3>Selected recognition</h3>
              <div className="item">
                <div className="ey">2025</div>
                <p>Rising Stars in Neuroscience · University of Utah</p>
              </div>
              <div className="item">
                <div className="ey">2023</div>
                <p>Boehringer Ingelheim Fonds PhD Fellowship</p>
              </div>
              <div className="item">
                <div className="ey">2018</div>
                <p>HHMI Undergraduate Research Scholar</p>
              </div>
              <div className="item">
                <div className="ey">2015—2016</div>
                <p>EMBL Undergraduate Fellowship</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="band next">
        <div className="wrap">
          <div className="ey">Next</div>
          <Link className="biglink" href="/journey">Research journey <i>→</i></Link>
        </div>
      </section>
    </main>
  );
}
