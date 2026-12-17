/**
 * Landing.jsx — Public Landing Page (TP5 Section 5)
 * Route: "/"
 */
import { useNavigate } from 'react-router-dom';
import RepitoLogo from '../assets/RepitoLogo';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import {
  CalendarIcon,
  UtensilsIcon,
  ShuffleIcon,
  ShoppingCartIcon,
  ShareIcon,
  ArrowUpRightIcon,
  SunIcon,
  MoonIcon,
  CheckIcon,
} from '../assets/icons';
import couscousImg from '../assets/images/couscous.png';
import chorbaImg from '../assets/images/chorba.png';
import tajineImg from '../assets/images/tajine.png';
import makroudImg from '../assets/images/makroud.png';
import stickerChef from '../assets/images/sticker-chef.png';
import stickerRobot from '../assets/images/sticker-robot.png';
import '../styles/Landing.css';

const FEATURES = [
  {
    icon: UtensilsIcon,
    title: 'Catalogue & tags alimentaires',
    desc: 'Organisez vos plats avec ingrédients, allergènes et régimes (végétarien, sans gluten).',
  },
  {
    icon: CalendarIcon,
    title: 'Menu de la semaine clair',
    desc: 'Visualisez les 7 jours (déjeuner & dîner) avec entrée, plat et dessert en un coup d’œil.',
  },
  {
    icon: ShuffleIcon,
    title: 'Mode aléatoire intelligent',
    desc: 'Remplissez les créneaux vides sans répéter les plats servis récemment.',
  },
  {
    icon: ShoppingCartIcon,
    title: 'Liste de courses automatique',
    desc: 'Regroupez les ingrédients du menu par rayon et cochez vos achats en magasin.',
  },
];

const SAMPLE_WEEK = [
  { day: 'Lun 9', lunch: 'Rechta', dinner: 'Chorba frik' },
  { day: 'Mar 10', lunch: 'Tajine zitoun', dinner: 'Salade méchouia' },
  { day: 'Mer 11', lunch: 'Couscous aux légumes', dinner: 'Mtewem' },
  { day: 'Jeu 12', lunch: 'Lasagnes maison', dinner: 'Chorba frik' },
  { day: 'Ven 13', lunch: 'Couscous royal', dinner: 'Tamina' },
];

const Landing = () => {
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="landing-page">
      <header className="landing-header">
        <div className="landing-brand">
          <RepitoLogo variant="orange" size={42} />
          <span className="landing-brand-name">Repito</span>
        </div>

        <nav className="landing-header-actions" aria-label="Navigation publique">
          <button
            type="button"
            className="landing-theme-btn"
            onClick={toggleTheme}
            aria-label={isDark ? 'Activer le thème clair' : 'Activer le thème sombre'}
          >
            {isDark ? <SunIcon size={18} /> : <MoonIcon size={18} />}
          </button>

          <button
            type="button"
            className="landing-btn-ghost"
            onClick={() => navigate('/share')}
          >
            <ShareIcon size={15} />
            <span>Exemple partagé</span>
          </button>

          {user ? (
            <button
              type="button"
              className="landing-btn-primary"
              onClick={() => navigate(isAdmin ? '/admin' : '/home')}
            >
              <span>Mon espace</span>
              <ArrowUpRightIcon size={14} />
            </button>
          ) : (
            <>
              <button
                type="button"
                className="landing-btn-ghost"
                onClick={() => navigate('/login')}
              >
                Se connecter
              </button>
              <button
                type="button"
                className="landing-btn-primary"
                onClick={() => navigate('/login?mode=register')}
              >
                <span>S&apos;inscrire</span>
                <ArrowUpRightIcon size={14} />
              </button>
            </>
          )}
        </nav>
      </header>

      <main className="landing-main">
        <section className="landing-hero">
          <div className="landing-hero-copy">
            <span className="landing-kicker">Planification familiale des repas</span>
            <h1 className="landing-title">
              Organisez votre semaine en cuisine, <span>sans prise de tête.</span>
            </h1>
            <p className="landing-subtitle">
              Repito réunit vos recettes favorites, le planning du déjeuner et du dîner,
              l&apos;historique des plats et la liste de courses pour toute la famille.
            </p>

            <div className="landing-cta-row">
              <button
                type="button"
                className="landing-cta-primary"
                onClick={() => navigate('/login')}
              >
                <span>Se connecter</span>
                <span className="landing-cta-circle" aria-hidden="true">
                  <ArrowUpRightIcon size={14} />
                </span>
              </button>

              <button
                type="button"
                className="landing-cta-secondary"
                onClick={() => navigate('/login?mode=register')}
              >
                S&apos;inscrire gratuitement
              </button>
            </div>

            <div className="landing-trust-row">
              <span><CheckIcon size={13} /> Adapté mobile 375 px</span>
              <span><CheckIcon size={13} /> Partage public en lecture seule</span>
              <span><CheckIcon size={13} /> Thème clair &amp; sombre</span>
            </div>
          </div>

          <aside className="landing-preview-card" aria-label="Aperçu d'une semaine type">
            <img
              src={stickerChef}
              alt=""
              className="landing-sticker landing-sticker--chef"
              aria-hidden="true"
            />
            <img
              src={stickerRobot}
              alt=""
              className="landing-sticker landing-sticker--robot"
              aria-hidden="true"
            />

            <div className="preview-card-head">
              <div>
                <span className="preview-badge">Aperçu semaine type</span>
                <h2>Semaine du 9 au 15 novembre</h2>
              </div>
              <div className="preview-mini-plates" aria-hidden="true">
                <img src={couscousImg} alt="" />
                <img src={chorbaImg} alt="" />
                <img src={tajineImg} alt="" />
                <img src={makroudImg} alt="" />
              </div>
            </div>

            <ul className="preview-week-list">
              {SAMPLE_WEEK.map((row) => (
                <li key={row.day} className="preview-week-row">
                  <span className="preview-day">{row.day}</span>
                  <div className="preview-meals">
                    <span className="preview-slot">
                      <strong>Déjeuner :</strong> {row.lunch}
                    </span>
                    <span className="preview-slot">
                      <strong>Dîner :</strong> {row.dinner}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </aside>
        </section>

        <section className="landing-features" aria-label="Principaux avantages">
          <div className="landing-section-head">
            <h2>Tout ce qu&apos;il faut pour vos menus familiaux</h2>
            <p>
              Conçu pour les membres du foyer et l&apos;administration des recettes, allergènes et journaux.
            </p>
          </div>

          <div className="landing-features-grid">
            {FEATURES.map((feat) => {
              const IconCmp = feat.icon;
              return (
                <article key={feat.title} className="landing-feature-card">
                  <span className="feature-icon-wrap" aria-hidden="true">
                    <IconCmp size={20} />
                  </span>
                  <h3>{feat.title}</h3>
                  <p>{feat.desc}</p>
                </article>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <div className="landing-footer-brand">
          <RepitoLogo variant="orange" size={30} />
          <span>Repito · Planificateur de repas familiaux</span>
        </div>
        <div className="landing-footer-links">
          <button type="button" onClick={() => navigate('/login')}>
            Se connecter
          </button>
          <button type="button" onClick={() => navigate('/login?mode=register')}>
            S&apos;inscrire
          </button>
          <button type="button" onClick={() => navigate('/share')}>
            Menu partagé
          </button>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
