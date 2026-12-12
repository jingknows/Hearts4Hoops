import { tournament } from '../data/tournament.js';
import { PageHeader, Footer } from './Layout.jsx';

export default function RegisterPage() {
  const embedUrl = `${tournament.registrationForm}?embedded=true`;

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <PageHeader current="register" title="Registration">
        <p className="page-header-intro">
          Teams signed up for {tournament.name} with this form. Entry was {tournament.entryFee.toLowerCase()}.
          Each team gave a team name and a captain.
        </p>
      </PageHeader>
      <main id="main" className="section">
        <div className="wrap wrap-narrow">
          <p>
            If the form doesn&rsquo;t load below,{' '}
            <a href={tournament.registrationForm} target="_blank" rel="noreferrer">
              open it in Google Forms
            </a>.
          </p>
          <iframe
            className="form-embed"
            src={embedUrl}
            title={`${tournament.name} registration form`}
            loading="lazy"
          >
            Loading the form…
          </iframe>
        </div>
      </main>
      <Footer />
    </>
  );
}
