import AdmissionForm from "../components/AdmissionForm";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function FinanceDigitale() {
  return (
    <>
      <header className="w top">
        <div className="logo">
          <img src={basePath + "/logo-escen.png"} alt="ESCEN – École supérieure de commerce et d’économie numérique" width="3035" height="602" />
        </div>
        <a href="tel:+22898012727">+228 98 01 27 27</a>
      </header>

      <section className="hero">
        <div className="w hg">
          <div>
            <div className="pill">
              <i></i>Masterclass gratuite · ESCEN
            </div>
            <h1><mark>PI-SPI</mark> : Quelles opportunités pour les banques, fintechs et entreprises ?</h1>
            <p className="lead">L’ESCEN vous invite à une masterclass en ligne dans le cadre de son Executive Master en Finance Digitale.</p>
            <ul className="ticks">
              <li><time dateTime="2026-12-19T09:00:00Z">19 décembre 2026 · 09 h GMT</time></li>
              <li>En ligne sur Microsoft Teams</li>
            </ul>
          </div>
          <div className="card" id="masterclass">
            <AdmissionForm masterclass />
          </div>
        </div>
      </section>

      <div className="facts">
        <h2 className="w program-heading">L’Executive Master en Finance Digitale</h2>
        <div className="w fg">
          <div>
            <b>12</b>
            <span>mois, 100 % en ligne</span>
          </div>
          <div>
            <b>3</b>
            <span>séances de cours par semaine</span>
          </div>
          <div>
            <b>1</b>
            <span>séminaire tous les 02 mois</span>
          </div>
          <div>
            <b>+20</b>
            <span>experts internationaux certifiés</span>
          </div>
        </div>
      </div>

      <section className="alt">
        <div className="w two">
          <img alt="Étudiant diplômé de l’ESCEN" src={basePath + "/diplome-detoure.png"} />
          <div>
            <div className="eyebrow">Pour qui</div>
            <h2>Cette formation est faite pour vous si…</h2>
            <ul className="yes">
              <li>
                Vous êtes cadre ou professionnel d’une banque, d’une
                microfinance, d’un opérateur mobile money ou d’une assurance.
              </li>
              <li>
                Vous travaillez dans une fintech, un cabinet-conseil, une ONG ou
                une autorité de régulation.
              </li>
              <li>
                Vous voulez conduire la digitalisation dans votre entreprise, ou
                vers un secteur comme l’agriculture, la santé, l’éducation.
              </li>
              <li>
                Vous cherchez un diplôme qui se prépare le soir, sans quitter
                votre poste.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section>
        <div className="w">
          <div className="eyebrow">Ce que vous saurez faire</div>
          <h2>
            Quatre compétences que votre employeur peut utiliser dès le
            lendemain.
          </h2>
          <div className="out">
            <div>
              <em>01</em>
              <h3>Concevoir une stratégie d’inclusion financière</h3>
              <p>Comprendre les freins, choisir les bons leviers numériques.</p>
            </div>
            <div>
              <em>02</em>
              <h3>Piloter une offre mobile money ou fintech</h3>
              <p>
                Modèles d’affaires, réseau de distribution, partenariats et
                interopérabilité.
              </p>
            </div>
            <div>
              <em>03</em>
              <h3>Maîtriser réglementation et risques</h3>
              <p>
                Le cadre applicable à la finance digitale et la gestion des
                risques.
              </p>
            </div>
            <div>
              <em>04</em>
              <h3>Conduire un projet de digitalisation</h3>
              <p>
                Banque, microfinance, fintech, e-Gov ou agritech : un projet
                appliqué à votre contexte.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="w">
          <div className="eyebrow">Programme</div>
          <h2>Quatre trimestres, un projet à la fin.</h2>
          <div className="tl">
            <div>
              <h3>Trimestre 1</h3>
              <p>
                Inclusion financière, mobile money, modèles d’affaires,
                réglementation.
              </p>
            </div>
            <div>
              <h3>Trimestre 2</h3>
              <p>
                Gestion des risques, transformation digitale, banque,
                microfinance et fintechs.
              </p>
            </div>
            <div>
              <h3>Trimestre 3</h3>
              <p>
                Blockchain, intelligence artificielle, open banking, paiement en
                ligne.
              </p>
            </div>
            <div>
              <h3>Trimestre 4</h3>
              <p>Projets appliqués et soutenance de votre mémoire.</p>
            </div>
          </div>
          <p style={{ marginTop: 28 }}>
            Cours les lundis, mercredis et vendredis de 18h30 à 20h30 GMT, et un
            séminaire professionnel le samedi matin tous les deux mois.
          </p>
        </div>
      </section>

      <section>
        <div className="w">
          <div className="eyebrow">Admission</div>
          <h2>Comment candidater au master</h2>
          <div className="steps">
            <div>
              <h3>Préparez votre candidature</h3>
              <p>Réunissez les pièces de votre dossier de candidature au master.</p>
            </div>
            <div>
              <h3>Étude de votre profil</h3>
              <p>Notre équipe examine votre parcours.</p>
            </div>
            <div>
              <h3>Échange avec l’admission</h3>
              <p>Nous vous contactons pour répondre à vos questions.</p>
            </div>
            <div>
              <h3>Dossier et inscription</h3>
              <p>
                2 photos, CV, pièce d’identité, copie légalisée du dernier
                diplôme.
              </p>
            </div>
          </div>
          <div className="price">
            <div>
              <span>Frais de scolarité</span>
              <b>1 650 000 FCFA</b>
              <span>
                + 50 000 FCFA de droit d’inscription · paiement en 4 tranches
                maximum
              </span>
            </div>
            <a className="btn" href="#masterclass">
              M’inscrire à la masterclass
            </a>
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="w faq">
          <h2>Vos questions</h2>
          <details>
            <summary>
              Puis-je suivre la formation en travaillant à plein temps ?
            </summary>
            <p>
              Oui. Les cours sont en ligne, en soirée, trois jours par semaine.
            </p>
          </details>
          <details>
            <summary>L’admission est-elle automatique ?</summary>
            <p>
              Non, elle se fait sur dossier. C’est pourquoi nous vous demandons
              d’abord votre profil, avant toute inscription.
            </p>
          </details>
          <details>
            <summary>Comment régler les frais ?</summary>
            <p>
              La scolarité se paie en 4 tranches maximum. Le service scolarité
              vous donne les modalités.
            </p>
          </details>
          <details>
            <summary>Quand commence la formation ?</summary>
            <p>
              La rentrée est prévue en février 2027. La durée est de 12 mois.
            </p>
          </details>
        </div>
      </section>

      <section className="fin" style={{ backgroundImage: "url(" + basePath + "/campus.jpg)" }}>
        <div className="w">
          <h2>Rendez-vous le 19 décembre pour la masterclass PI-SPI.</h2>
          <p>
            Rejoignez-nous à 09 h GMT sur Microsoft Teams.
          </p>
          <a className="btn" href="#masterclass" style={{ color: "#04202b" }}>
            M’inscrire à la masterclass
          </a>
        </div>
      </section>

      <footer id="pied-de-page">
        <div className="w">
          <div className="footer-grid">
            <a href="https://www.escen.university" aria-label="Site officiel de l’ESCEN">
              <img className="footer-logo" src={basePath + "/logo-escen-blanc.png"}
                width="3107" height="674" alt="ESCEN – École Supérieure de Commerce et d’Économie Numérique" />
            </a>
            <div>
              <h2>Campus de Lomé</h2>
              <p>Lomé, Togo</p>
              <a href="https://www.escen.university">Site officiel de l’ESCEN</a>
            </div>
            <div>
              <h2>Admissions</h2>
              <address>
                <a href="mailto:admission@escen.university">admission@escen.university</a>
                <a href="tel:+22898012727">+228 98 01 27 27</a>
              </address>
            </div>
          </div>
          <p className="footer-legal">Agrément n° 0102 / 2021 / MESR / SG / DES</p>
        </div>
      </footer>
      <div className="sticky">
        <a className="btn" href="#masterclass">
          M’inscrire à la masterclass
        </a>
      </div>
    </>
  );
}
