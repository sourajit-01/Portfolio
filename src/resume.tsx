import { ArrowDown, ArrowUpRight } from 'lucide-react'

const resumePdf = '/Sourajit-Mukherjee-Resume.pdf'

export function Resume() {
  return <section className="section" aria-labelledby="resume-title">
    <div className="wrap">
      <h1 className="display" id="resume-title">Résumé</h1>
      <div className="actions">
        <a className="button button-primary" href={resumePdf} target="_blank" rel="noreferrer" aria-label="View Resume (PDF, opens in a new tab)">
          View Resume <ArrowUpRight size={16} aria-hidden="true" />
        </a>
        <a className="button" href={resumePdf} download>
          Download Resume <ArrowDown size={15} aria-hidden="true" />
        </a>
      </div>
      <img className="resume-preview" src="/resume-preview.png" width={1273} height={1800} alt="Résumé preview. Open the PDF to read the selectable text." />
    </div>
  </section>
}
