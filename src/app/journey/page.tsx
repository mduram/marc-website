import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import PlaybackControls from "@/components/PlaybackControls";

export const metadata: Metadata = {
  title: "Journey",
  description: "The research journey that shaped Marc Duque Ramírez's multiscale approach to neuroscience.",
};

export default function JourneyPage() {
  return (
    <main tabIndex={-1} data-page="journey">
      <section className="band intro">
        <div className="wrap">
          <div className="ey">Research journey · 01—05</div>
          <h1>A research path across systems and scales.</h1>
          <p>My path through chemical biology, developmental biology, microscopy, mechanobiology, ultrasound, and systems neuroscience shaped how I now move between molecules, cells, circuits, and whole-brain dynamics.</p>
        </div>
      </section>
      <section className="band path">
        <div className="wrap">
          <div className="split timeline">
            <div className="left">
              <div className="ey">Five places · one developing approach</div>
              <div className="map">
                <Image unoptimized width={360} height={180} alt="World map" decoding="async" src="/media/journey/world-map-equirectangular.svg" loading="lazy" />
                <span data-pin="0" data-longitude-percent="50.6" data-latitude-percent="27" />
                <span data-pin="1" data-longitude-percent="52.4" data-latitude-percent="22.6" />
                <span data-pin="2" data-longitude-percent="28.5" data-latitude-percent="28.3" />
                <span data-pin="3" data-longitude-percent="17.5" data-latitude-percent="31.8" />
                <span data-pin="4" data-longitude-percent="30.3" data-latitude-percent="26.5" />
              </div>
              <div className="stops">
                <button data-stop="0">01 &nbsp; Barcelona</button>
                <button data-stop="1">02 &nbsp; Heidelberg</button>
                <button data-stop="2">03 &nbsp; Ashburn, Virginia</button>
                <button data-stop="3">04 &nbsp; San Diego</button>
                <button data-stop="4">05 &nbsp; Cambridge</button>
              </div>
            </div>
            <div className="right">
              <article data-place="0">
                <div className="ey">01 &nbsp;/&nbsp; Barcelona &nbsp;/&nbsp; 2013–2018</div>
                <h2>From chemical biology to neural networks</h2>
                <h3>IRB Barcelona & University of Barcelona</h3>
                <p>Crazy About Biomedicine participant · Undergraduate researcher</p>
                <p>Giralt Lab · Soriano Lab</p>
                <figure className="plate">
                  <div className="frame">
                    <button className="zoom" aria-label="Enlarge image"><Image unoptimized width={2200} height={1457} alt="Group photograph from the Crazy About Biomedicine program at IRB Barcelona in 2013" decoding="async" src="/media/journey/barcelona/main.jpg" loading="lazy" /><i>⤢</i></button>
                  </div>
                  <figcaption>
                    <span>Crazy About Biomedicine 2013 at IRB Barcelona</span>
                  </figcaption>
                </figure>
                <p>The Crazy About Biomedicine program introduced me to experimental research through cyclic peptides and molecular transport. During my biochemistry degree, I later used modeling, calcium imaging, and an in vitro optogenetic stimulation system in primary rat-neuron cultures to study how functional connectivity and patterned activity develop.</p>
                <div className="terms">Chemical biology · Calcium imaging · Optogenetics</div>
              </article>
              <article data-place="1">
                <div className="ey">02 &nbsp;/&nbsp; Heidelberg &nbsp;/&nbsp; Summers 2015 & 2016</div>
                <h2>Stress and scaling in early mammalian development</h2>
                <h3>EMBL</h3>
                <p>Undergraduate Research Fellow</p>
                <p>Hiiragi Lab</p>
                <figure className="plate">
                  <div className="frame">
                    <button className="zoom" aria-label="Enlarge image"><Image unoptimized width={4000} height={2815} alt="A control and a chimeric pre-implantation mouse embryo labeled with fluorescent markers" decoding="async" src="/media/journey/embl/chimera-vs-control-highres.jpg" loading="lazy" /><i>⤢</i></button>
                  </div>
                  <figcaption>
                    <span>Control and chimeric pre-implantation mouse embryos</span>
                  </figcaption>
                </figure>
                <p>In Takashi Hiiragi’s lab, I studied how pre-implantation stress affects gene expression and cell-cycle regulation in mammalian embryos. Using confocal and SPIM microscopy, I developed image-analysis tools that showed embryos halved at the two-cell stage start recovering their cell number only after the 128-cell stage.</p>
                <div className="terms">Pre-implantation development · Confocal & SPIM · Image analysis</div>
              </article>
              <article data-place="2">
                <div className="ey">03 &nbsp;/&nbsp; Ashburn, Virginia &nbsp;/&nbsp; February–August 2018</div>
                <h2>Detecting cell divisions in four-dimensional embryo data</h2>
                <h3>HHMI Janelia</h3>
                <p>HHMI Undergraduate Research Scholar</p>
                <p>Keller Lab · Funke Lab</p>
                <figure className="plate">
                  <div className="frame">
                    <video style={{ "--ratio": "480/450" } as React.CSSProperties} playsInline muted loop preload="metadata" aria-label="Fluorescence microscopy of a developing mouse embryo during gastrulation with detected cell divisions highlighted" src="/media/journey/janelia/main.mp4" poster="/media/journey/janelia/main-poster.jpg" />
                  </div>
                  <PlaybackControls label="Seek through Division detector on a developing mouse embryo undergoing gastrulation" />
                  <figcaption>
                    <span>Division detector on a developing mouse embryo undergoing gastrulation</span>
                  </figcaption>
                </figure>
                <p>Working with Philipp Keller, Jan Funke, and Kate McDole, I developed a 4D U-Net to detect cell divisions in next-generation light-sheet datasets of post-implantation mouse embryos. The analysis showed that division events cluster at the leading edge of growing tissues and became the basis of my B.S. thesis.</p>
                <div className="terms">4D U-Net · Light-sheet microscopy · Mouse gastrulation</div>
              </article>
              <article data-place="3">
                <div className="ey">04 &nbsp;/&nbsp; San Diego &nbsp;/&nbsp; February 2019–April 2021</div>
                <h2>Sonogenetics and non-invasive neuromodulation</h2>
                <h3>Salk Institute</h3>
                <p>Research Assistant</p>
                <p>Chalasani Lab</p>
                <figure className="plate">
                  <div className="frame">
                    <video style={{ "--ratio": "480/480" } as React.CSSProperties} playsInline muted loop preload="metadata" aria-label="Calcium response in neurons during ultrasound stimulation" src="/media/journey/salk/main.mp4" poster="/media/journey/salk/main-poster.jpg" />
                  </div>
                  <PlaybackControls label="Seek through Sonogenetics figure or calcium imaging" />
                  <figcaption>
                    <span>Sonogenetics figure or calcium imaging</span>
                  </figcaption>
                </figure>
                <p>With Sreekanth Chalasani, I helped advance sonogenetics by testing the exogenous mechanosensitive channel hsTRPA1 as an ultrasound-sensitive actuator in mammalian cells. This work combined cellular imaging and quantitative analysis and contributed to publications and patents on ultrasound-mediated cellular control.</p>
                <div className="terms">Sonogenetics · Ultrasound · hsTRPA1</div>
              </article>
              <article data-place="4">
                <div className="ey">05 &nbsp;/&nbsp; Cambridge &nbsp;/&nbsp; 2020–2026 (expected)</div>
                <h2>Neural and glial control of behavioral transitions</h2>
                <h3>Harvard University</h3>
                <p>Ph.D. student in Neuroscience · Engert Lab from February 2022</p>
                <p>Engert Lab · HHMI Janelia</p>
                <figure className="plate">
                  <div className="frame">
                    <button className="zoom" aria-label="Enlarge image"><Image unoptimized width={1800} height={1200} alt="Marc Duque Ramírez with Florian Engert, Alex Chen, and Matthew Meselson" decoding="async" src="/media/journey/harvard/main.jpg" loading="lazy" /><i>⤢</i></button>
                  </div>
                  <figcaption>
                    <span>With Florian Engert, Alex Chen, and Matthew Meselson at Harvard</span>
                  </figcaption>
                </figure>
                <p>I combine virtual-reality behavior, whole-brain calcium imaging, pharmacology, and causal perturbations in larval zebrafish to study how neural and glial systems shape behavioral transitions. This work has identified norepinephrine–astroglial mechanisms involved in perseverance and in the persistent effects of ketamine.</p>
                <div className="terms">Systems neuroscience · Larval zebrafish · Neural & glial dynamics</div>
              </article>
            </div>
          </div>
        </div>
      </section>
      <section className="band next">
        <div className="wrap">
          <div className="ey">Next</div>
          <Link className="biglink" href="/publications">Publications <i>→</i></Link>
        </div>
      </section>
    </main>
  );
}
