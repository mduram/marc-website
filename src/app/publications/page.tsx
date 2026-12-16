import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Publications",
  description: "Selected publications by Marc Duque Ramírez.",
};

export default function PublicationsPage() {
  return (
    <main tabIndex={-1} data-page="publications">
      <section className="band intro">
        <div className="wrap">
          <div className="ey">Selected work · 2022—2025</div>
          <h1>Publications</h1>
          <p>Research spanning systems neuroscience, astroglial biology, pharmacology, sonogenetics, bioelectricity, and mechanosensation.</p>
        </div>
      </section>
      <section className="band catalog strip">
        <div className="wrap">
          <div className="filter">
            <button aria-pressed="true" data-year="All">All</button>
            <button aria-pressed="false" data-year="2025">2025</button>
            <button aria-pressed="false" data-year="2023">2023</button>
            <button aria-pressed="false" data-year="2022">2022</button>
          </div>
          <div className="records">
            <article className="paper">
              <div className="ey">2025 &nbsp; / &nbsp; Science</div>
              <div className="citation">
                <h3><a href="https://www.science.org/doi/10.1126/science.adq5233" target="_blank" rel="noopener noreferrer">Norepinephrine changes behavioral state through astroglial purinergic signaling <i>↗</i></a></h3>
                <div className="authors">Alex B. Chen, Marc Duque, Altyn Rymbek, et al.</div>
                <p>A mechanistic account of how norepinephrine recruits astroglial signaling to rapidly reconfigure circuit dynamics and behavioral state.</p>
                <div className="links">
                  <a href="https://www.science.org/doi/10.1126/science.adq5233" target="_blank" rel="noopener noreferrer">Read paper <i>↗</i></a>
                  <Link className="jump" href="/research/behavioral-transitions">Related research <i>→</i></Link>
                </div>
              </div>
            </article>
            <article className="paper">
              <div className="ey">2025 &nbsp; / &nbsp; Neuron</div>
              <div className="citation">
                <h3><a href="https://www.cell.com/neuron/fulltext/S0896-6273(24)00836-5" target="_blank" rel="noopener noreferrer">Ketamine induces plasticity in a norepinephrine-astroglial circuit to promote behavioral perseverance <i>↗</i></a></h3>
                <div className="authors">Marc Duque, Alex B. Chen, Eric Hsu, et al.</div>
                <p>A circuit-level study of how a brief ketamine exposure produces persistent plasticity and changes later behavior.</p>
                <div className="links">
                  <a href="https://www.cell.com/neuron/fulltext/S0896-6273(24)00836-5" target="_blank" rel="noopener noreferrer">Read paper <i>↗</i></a>
                  <Link className="jump" href="/research/pharmacology-plasticity">Related research <i>→</i></Link>
                </div>
              </div>
            </article>
            <article className="paper">
              <div className="ey">2023 &nbsp; / &nbsp; Nature Physics</div>
              <div className="citation">
                <h3><a href="https://www.nature.com/articles/s41567-022-01853-z" target="_blank" rel="noopener noreferrer">Observation of topological action potentials in engineered tissues <i>↗</i></a></h3>
                <div className="authors">Hillel Ori, Marc Duque, Rebecca Frank Hayward, et al.</div>
                <p>Experimental observation of topologically protected traveling excitations in engineered biological tissues.</p>
                <div className="links">
                  <a href="https://www.nature.com/articles/s41567-022-01853-z" target="_blank" rel="noopener noreferrer">Read paper <i>↗</i></a>
                </div>
              </div>
            </article>
            <article className="paper">
              <div className="ey">2023 &nbsp; / &nbsp; Neuron</div>
              <div className="citation">
                <h3><a href="https://www.sciencedirect.com/science/article/pii/S0896627323008073" target="_blank" rel="noopener noreferrer">Seeing stars: Astroglia modulate visual circuits during behavioral-state transitions <i>↗</i></a></h3>
                <div className="authors">Alex B. Chen, Marc Duque, Florian Engert</div>
                <p>A perspective on how radial astrocytes shape visual circuit function as behavioral state changes.</p>
                <div className="links">
                  <a href="https://www.sciencedirect.com/science/article/pii/S0896627323008073" target="_blank" rel="noopener noreferrer">Read paper <i>↗</i></a>
                </div>
              </div>
            </article>
            <article className="paper">
              <div className="ey">2023 &nbsp; / &nbsp; Current Biology</div>
              <div className="citation">
                <h3><a href="https://www.cell.com/current-biology/fulltext/S0960-9822(23)00833-3" target="_blank" rel="noopener noreferrer">Mutational analysis of mechanosensitive ion channels in the carnivorous Venus flytrap plant <i>↗</i></a></h3>
                <div className="authors">Carl Procko, Wendy M. Wong, Jinal Patel, et al.</div>
                <p>A genetic and functional study of mechanosensitive ion channels involved in touch detection in the Venus flytrap.</p>
                <div className="links">
                  <a href="https://www.cell.com/current-biology/fulltext/S0960-9822(23)00833-3" target="_blank" rel="noopener noreferrer">Read paper <i>↗</i></a>
                </div>
              </div>
            </article>
            <article className="paper">
              <div className="ey">2022 &nbsp; / &nbsp; Nature Communications</div>
              <div className="citation">
                <h3><a href="https://www.nature.com/articles/s41467-022-28205-y" target="_blank" rel="noopener noreferrer">Sonogenetic control of mammalian cells using exogenous Transient Receptor Potential A1 channels <i>↗</i></a></h3>
                <div className="authors">Marc Duque, Corinne A. Lee-Kubli, Yusuf Tufail, Uri Magaram, et al.</div>
                <p>A sonogenetic framework using exogenous TRPA1 channels to enable ultrasound-dependent control of mammalian cell activity.</p>
                <div className="links">
                  <a href="https://www.nature.com/articles/s41467-022-28205-y" target="_blank" rel="noopener noreferrer">Read paper <i>↗</i></a>
                </div>
              </div>
            </article>
            <article className="paper">
              <div className="ey">2022 &nbsp; / &nbsp; Advanced Science</div>
              <div className="citation">
                <h3><a href="https://advanced.onlinelibrary.wiley.com/doi/10.1002/advs.202101950" target="_blank" rel="noopener noreferrer">Ultrasound mediated cellular deflection results in cellular depolarization <i>↗</i></a></h3>
                <div className="authors">Aditya Vasan, Jeremy Orosco, Uri Magaram, Marc Duque, et al.</div>
                <p>A mechanistic study linking ultrasound-driven cellular deformation to membrane depolarization.</p>
                <div className="links">
                  <a href="https://advanced.onlinelibrary.wiley.com/doi/10.1002/advs.202101950" target="_blank" rel="noopener noreferrer">Read paper <i>↗</i></a>
                </div>
              </div>
            </article>
            <article className="paper">
              <div className="ey">2022 &nbsp; / &nbsp; Advanced NanoBiomed Research</div>
              <div className="citation">
                <h3><a href="https://doi.org/10.1002/anbr.202100135" target="_blank" rel="noopener noreferrer">Microscale concert hall acoustics to produce uniform ultrasound stimulation for targeted sonogenetics in hsTRPA1-transfected cells <i>↗</i></a></h3>
                <div className="authors">Aditya Vasan, Florian Allein, Marc Duque, et al.</div>
                <p>An acoustics strategy for producing more spatially uniform ultrasound fields in sonogenetic experiments.</p>
                <div className="links">
                  <a href="https://doi.org/10.1002/anbr.202100135" target="_blank" rel="noopener noreferrer">Read paper <i>↗</i></a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="band contrast">
        <div className="wrap">
          <div className="ey">Complete record</div>
          <h2>The full publication record lives on Google Scholar.</h2>
          <a href="https://scholar.google.com/citations?user=qmUQ2nYAAAAJ&hl=en" target="_blank" rel="noopener noreferrer">View Scholar <i>↗</i></a>
        </div>
      </section>
      <section className="band next">
        <div className="wrap">
          <div className="ey">Next</div>
          <Link className="biglink" href="/about">About Marc <i>→</i></Link>
        </div>
      </section>
    </main>
  );
}
