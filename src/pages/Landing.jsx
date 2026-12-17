/**
 * Landing.jsx — Open Editorial Meal-First Landing Page (Reference Video Style)
 * Route: "/"
 */
import { useState } from 'react';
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
} from '../assets/icons';
import couscousImg from '../assets/images/couscous.png';
import chorbaImg from '../assets/images/chorba.png';
import tajineImg from '../assets/images/tajine.png';
import mtewemImg from '../assets/images/mtewem.png';
import rechtaImg from '../assets/images/rechta.png';
import mechouiaImg from '../assets/images/mechouia.png';
import makroudImg from '../assets/images/makroud.png';
import taminaImg from '../assets/images/tamina.png';
import lasagnesImg from '../assets/images/lasagnes.png';
import '../styles/Landing.css';

const DISH_CATEGORIES = ['Tous', 'Entrées', 'Plats', 'Desserts'];

const SHOWCASE_DISHES = [
  {
    id: 'dish-couscous',
    name: 'Couscous aux légumes',
    category: 'Plats',
    image: couscousImg,
    desc: 'Semoule fine roulée à la main, légumes de saison et bouillon parfumé.',
  },
  {
    id: 'dish-chorba',
    name: 'Chorba frik',
    category: 'Entrées',
    image: chorbaImg,
    desc: 'Soupe traditionnelle au blé vert concassé, tomates fraîches et coriandre.',
  },
  {
    id: 'dish-tajine',
    name: 'Tajine zitoun',
    category: 'Plats',
    image: tajineImg,
    desc: 'Mijoté fondant aux olives vertes, citrons confits et épices douces.',
  },
  {
    id: 'dish-mechouia',
    name: 'Salade méchouia',
    category: 'Entrées',
    image: mechouiaImg,
    desc: 'Poivrons et tomates grillés au feu, assaisonnés à l’huile d’olive.',
  },
  {
    id: 'dish-rechta',
    name: 'Rechta maison',
    category: 'Plats',
    image: rechtaImg,
    desc: 'Pâtes fines artisanales, sauce blanche à la cannelle et pois chiches.',
  },
  {
    id: 'dish-mtewem',
    name: 'Mtewem',
    category: 'Plats',
    image: mtewemImg,
    desc: 'Boulettes parfumées à l’ail et au cumin dans une sauce onctueuse.',
  },
  {
    id: 'dish-lasagnes',
    name: 'Lasagnes maison',
    category: 'Plats',
    image: lasagnesImg,
    desc: 'Couches fondantes gratinées au four pour un dîner convivial.',
  },
  {
    id: 'dish-makroud',
    name: 'Makroud aux dattes',
    category: 'Desserts',
    image: makroudImg,
    desc: 'Semoule dorée fourrée à la pâte de dattes et nappée de miel.',
  },
  {
    id: 'dish-tamina',
    name: 'Tamina dorée',
    category: 'Desserts',
    image: taminaImg,
    desc: 'Douceur traditionnelle à la semoule grillée, miel et cannelle.',
  },
];

const FEATURES = [
  {
    icon: UtensilsIcon,
    title: 'Catalogue & tags',
    desc: 'Ingrédients, allergènes et régimes organisés simplement.',
  },
  {
    icon: CalendarIcon,
    title: 'Menu de la semaine',
    desc: '7 jours clairs avec déjeuner et dîner.',
  },
  {
    icon: ShuffleIcon,
    title: 'Mode aléatoire',
    desc: 'Complétez les créneaux vides sans répétition.',
  },
  {
    icon: ShoppingCartIcon,
    title: 'Liste de courses',
    desc: 'Ingrédients regroupés par rayon en un clic.',
  },
];

const SAMPLE_WEEK = [
  { day: 'Lun', lunch: 'Rechta', dinner: 'Chorba frik' },
  { day: 'Mar', lunch: 'Tajine zitoun', dinner: 'Salade méchouia' },
  { day: 'Mer', lunch: 'Couscous aux légumes', dinner: 'Mtewem' },
  { day: 'Jeu', lunch: 'Lasagnes maison', dinner: 'Chorba frik' },
  { day: 'Ven', lunch: 'Couscous royal', dinner: 'Tamina' },
];

const Landing = () => {
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [activeCategory, setActiveCategory] = useState('Tous');

  const visibleDishes =
    activeCategory === 'Tous'
      ? SHOWCASE_DISHES.slice(0, 3)
      : SHOWCASE_DISHES.filter((d) => d.category === activeCategory).slice(0, 3);

  return (
    <div className="landing-page">
      {/* ── Minimal Header ───────────────────────────────────────── */}
      <header className="landing-header">
        <div className="landing-brand">
          <RepitoLogo variant="orange" size={38} />
          <span className="landing-brand-name">Repito</span>
        </div>

        <nav className="landing-header-links" aria-label="Sections">
          <a href="#au-menu">Au menu</a>
          <a href="#semaine-type">Semaine type</a>
          <a href="#avantages">Avantages</a>
        </nav>

        <div className="landing-header-actions">
          <button
            type="button"
            className="landing-theme-btn"
            onClick={toggleTheme}
            aria-label={isDark ? 'Activer le thème clair' : 'Activer le thème sombre'}
          >
            {isDark ? <SunIcon size={17} /> : <MoonIcon size={17} />}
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
                className="landing-link-btn"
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
              </button>
            </>
          )}
        </div>
      </header>

      <main className="landing-main">
        {/* ── Open Editorial Hero ────────────────────────────────── */}
        <section className="landing-hero">
          <div className="landing-hero-copy">
            <h1 className="landing-title">
              Savourez chaque repas.
              <br />
              <span>Planifiez en famille.</span>
            </h1>
            <p className="landing-subtitle">
              Une semaine complète de recettes maison, du déjeuner au dîner,
              avec votre liste de courses prête en quelques secondes.
            </p>

            <div className="landing-hero-cta">
              <button
                type="button"
                className="landing-cta-main"
                onClick={() =>
                  navigate(user ? (isAdmin ? '/admin' : '/home') : '/login?mode=register')
                }
              >
                <span>{user ? 'Ouvrir mon espace' : 'Commencer maintenant'}</span>
                <ArrowUpRightIcon size={16} />
              </button>
              <button
                type="button"
                className="landing-cta-text"
                onClick={() => navigate('/login')}
              >
                Se connecter
              </button>
            </div>
          </div>

          <div className="landing-hero-stage" aria-hidden="true">
            <div className="hero-warm-aura" />
            <img src={couscousImg} alt="" className="hero-plate-hero" />
            <img src={chorbaImg} alt="" className="hero-plate-accent" />
          </div>
        </section>

        {/* ── Open Plate Showcase (No Card Boxes) ────────────────── */}
        <section id="au-menu" className="landing-dishes-section">
          <div className="landing-section-head">
            <h2>Dans nos assiettes</h2>
            <p>Des plats familiaux équilibrés, prêts à être planifiés.</p>
          </div>

          <div className="dish-filter-tabs" role="tablist" aria-label="Filtrer par catégorie">
            {DISH_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`dish-tab-btn${activeCategory === cat ? ' active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="dish-showcase-grid">
            {visibleDishes.map((dish) => (
              <article key={dish.id} className="dish-plate-item">
                <div className="dish-plate-img-wrap">
                  <img src={dish.image} alt={dish.name} />
                </div>
                <h3>{dish.name}</h3>
                <p>{dish.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ── Open Split: Big Plate Left + Sample Week & Benefits Right ── */}
        <section id="semaine-type" className="landing-split-section">
          <div className="landing-split-visual" aria-hidden="true">
            <div className="split-plate-aura" />
            <img src={rechtaImg} alt="" className="split-plate-img" />
          </div>

          <div className="landing-split-content">
            <span className="landing-eyebrow">Semaine type</span>
            <h2>Une organisation claire, sans prise de tête</h2>

            <ul className="editorial-week-list" aria-label="Aperçu d'une semaine type">
              {SAMPLE_WEEK.map((row) => (
                <li key={row.day} className="editorial-week-row">
                  <span className="editorial-day">{row.day}</span>
                  <span className="editorial-meals">
                    {row.lunch} · <em>{row.dinner}</em>
                  </span>
                </li>
              ))}
            </ul>

            <div id="avantages" className="editorial-features-grid">
              {FEATURES.map((feat) => {
                const IconCmp = feat.icon;
                return (
                  <div key={feat.title} className="editorial-feature-item">
                    <span className="editorial-feature-icon" aria-hidden="true">
                      <IconCmp size={17} />
                    </span>
                    <div>
                      <h3>{feat.title}</h3>
                      <p>{feat.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Single Dark Editorial Banner (Video 2 Style) ───────── */}
        <section className="landing-cta-banner">
          <div className="cta-banner-plate-wrap" aria-hidden="true">
            <img src={makroudImg} alt="" className="cta-banner-plate" />
          </div>

          <div className="cta-banner-copy">
            <span className="cta-banner-kicker">Menu familial</span>
            <h2>Prêt à organiser votre semaine ?</h2>
            <p>
              Créez votre compte ou consultez l&apos;exemple de menu partagé en lecture seule.
            </p>
            <div className="cta-banner-actions">
              <button
                type="button"
                className="landing-cta-main"
                onClick={() => navigate('/login?mode=register')}
              >
                <span>S&apos;inscrire</span>
                <ArrowUpRightIcon size={16} />
              </button>
              <button
                type="button"
                className="cta-banner-ghost"
                onClick={() => navigate('/share')}
              >
                <ShareIcon size={15} />
                <span>Menu partagé</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* ── Minimal Footer ──────────────────────────────────────── */}
      <footer className="landing-footer">
        <div className="landing-footer-brand">
          <RepitoLogo variant="orange" size={28} />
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
