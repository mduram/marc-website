import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Curriculum Vitae",
  description: "Curriculum vitae for Marc Duque Ramírez, neuroscientist and PhD candidate at Harvard University.",
};

export default function CVPage() {
  return (
    <main tabIndex={-1} data-page="cv">
      <section className="band intro">
        <div className="wrap">
          <div className="ey">Curriculum vitae · PDF</div>
          <h1>CV</h1>
          <p>Research experience, publications, teaching, awards, and technical training.</p>
          <div className="links">
            <a download="Marc_Duque_Ramirez_CV.pdf" href="/cv/Marc_Duque_Ramirez_CV.pdf">Download PDF ↓</a>
            <a target="_blank" rel="noopener" href="/cv/Marc_Duque_Ramirez_CV.pdf">Open PDF ↗</a>
          </div>
        </div>
      </section>
      <section className="band strip pdf">
        <div className="wrap">
          <object type="application/pdf" aria-label="Marc Duque Ramírez CV" data="/cv/Marc_Duque_Ramirez_CV.pdf#view=FitH&toolbar=1">
            <p>The PDF preview is not available in this browser.</p>
            <a download="Marc_Duque_Ramirez_CV.pdf" href="/cv/Marc_Duque_Ramirez_CV.pdf">Download the CV instead ↓</a>
          </object>
        </div>
      </section>
    </main>
  );
}
