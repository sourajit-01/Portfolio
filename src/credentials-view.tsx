import { ArrowUpRight } from 'lucide-react'
import { certificates, internshipCredentials, type Credential } from './credentials'
import { External, Reveal, Section } from './ui'
import './portfolio-credentials.css'

function CertificatePreview({ image, title, document }: Credential) {
  return <External className="proof-preview" href={document} aria-label={`Open certificate for ${title} in a new tab`}>
    <img src={image} alt="" loading="lazy" decoding="async" />
  </External>
}

function CertificateLink({ title, document }: Pick<Credential, 'title' | 'document'>) {
  return <External className="proof-link" href={document} aria-label={`View certificate for ${title} in a new tab`}>
    View certificate <ArrowUpRight size={16} aria-hidden="true" />
  </External>
}

export function Experience() {
  return <Section id="experience" label="Experience" title="My" emphasis="internships." className="dark portfolio-experience">
    <div className="proof-internships">
      {internshipCredentials.map((credential) => <Reveal className="proof-internship" key={credential.issuer}>
        <div className="proof-internship-copy">
          <p className="micro proof-date">{credential.date}</p>
          <h3>{credential.title}</h3>
          <p className="proof-issuer">{credential.issuer}</p>
          <p className="proof-description">{credential.description}</p>
          <ul className="proof-responsibilities">{credential.responsibilities.map(text => <li key={text}>{text}</li>)}</ul>
          <CertificateLink {...credential} />
        </div>
        <CertificatePreview {...credential} />
      </Reveal>)}
    </div>
  </Section>
}

export function Certifications() {
  return <Section id="certifications" label="Certificates" title="Credentials &" emphasis="participation." className="portfolio-certificates">
    <div className="proof-grid">
      {certificates.map((credential) => <Reveal className="proof-certificate" key={credential.title}>
        <CertificatePreview {...credential} />
        <div className="proof-certificate-copy">
          <p className="proof-issuer">{credential.issuer}</p>
          <h3>{credential.title}</h3>
          <p className="proof-metadata">{credential.date}{credential.detail && ` · ${credential.detail}`}</p>
          <CertificateLink {...credential} />
        </div>
      </Reveal>)}
    </div>
  </Section>
}
