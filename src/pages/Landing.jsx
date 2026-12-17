/**
 * Landing.jsx — Editorial Meal-First Public Landing Page (TP5 Section 5)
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
  CheckIcon,
  ClockIcon,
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
import stickerChef from '../assets/images/sticker-chef.png';
import '../styles/Landing.css';

const DISH_CATEGORIES = ['Tous', 'Entrées', 'Plats', 'Desserts'];

const SHOWCASE_DISHES = [
  {
    id: 'dish-couscous',
    name: 'Couscous aux légumes',
    category: 'Plats',
    time: '45 min',
    image: couscousImg,
    desc: 'Semoule fine roulée à la main, légumes de saison et bouillon parfumé.',
  },
  {
    id: 'dish-chorba',
    name: 'Chorba frik',
    category: 'Entrées',
    time: '35 min',
    image: chorbaImg,
    desc: 'Soupe traditionnelle au blé vert concassé, tomates fraîches et coriandre.',
  },
  {
    id: 'dish-tajine',
    name: 'Tajine zitoun',
    category: 'Plats',
    time: '40 min',
    image: tajineImg,
    desc: 'Mijoté fondant aux olives vertes, citrons confits et épices douces.',
  },
  {
    id: 'dish-mechouia',
    name: 'Salade méchouia',
    category: 'Entrées',
    time: '20 min',
    image: mechouiaImg,
    desc: 'Poivrons et tomates grillés au feu, assaisonnés à l’huile d’olive.',
  },
  {
    id: 'dish-rechta',
    name: 'Rechta maison',
    category: 'Plats',
    time: '50 min',
    image: rechtaImg,
    desc: 'Pâtes fines artisanales, sauce blanche à la cannelle et pois chiches.',
  },
  {
    id: 'dish-mtewem',
    name: 'Mtewem',
    category: 'Plats',
    time: '45 min',
    image: mtewemImg,
    desc: 'Boulettes parfumées à l’ail et au cumin dans une sauce onctueuse.',
  },
  {
    id: 'dish-lasagnes',
    name: 'Lasagnes maison',
    category: 'Plats',
    time: '40 min',
    image: lasagnesImg,
    desc: 'Couches fondantes gratinées au four pour un dîner convivial.',
  },
  {
    id: 'dish-makroud',
    name: 'Makroud aux dattes',
    category: 'Desserts',
    time: '35 min',
    image: makroudImg,
    desc: 'Semoule dorée fourrée à la pâte de dattes et nappée de miel.',
  },
  {
    id: 'dish-tamina',
    name: 'Tamina dorée',
    category: 'Desserts',
    time: '15 min',
    image: taminaImg,
    desc: 'Douceur traditionnelle à la semoule grillée, miel et cannelle.',
  },
];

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
    title: 'Mode aléatoire équilibré',
    desc: 'Remplissez les créneaux vides en un clic sans répéter les plats servis récemment.',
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
  const [activeCategory, setActiveCategory] = useState('Tous');

  const visibleDishes =
    activeCategory === 'Tous'
      ? SHOWCASE_DISHES.slice(0, 6)
      : SHOWCASE_DISHES.filter((d) => d.category === activeCategory);

  return (
    <div className="landing-page">
      {/* ── Top Navigation ─────────────────────────────────────── */}
      <header className="landing-header">
        <div className="landing-brand">
          <RepitoLogo variant="orange" size={40} />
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
            {isDark ? <SunIcon size={18} /> : <MoonIcon size={18} />}
          </button>

          <button
            type="button"
            className="landing-btn-ghost"
            onClick={() => navigate('/share')}
          >
            <ShareIcon size={15} />
            <span>Menu partagé</span>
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
        </div>
      </header>

      <main className="landing-main">
        {/* ── Hero Section ───────────────────────────────────────── */}
        <section className="landing-hero">
          <div className="landing-hero-copy">
            <span className="landing-kicker">Planification familiale des repas</span>
            <h1 className="landing-title">
              Savourez chaque repas, planifiez <span>sans effort.</span>
            </h1>
            <p className="landing-subtitle">
              Repito réunit vos recettes maison, le menu de la semaine pour toute la famille
              et votre liste de courses automatique — le tout dans une interface claire et rapide.
            </p>

            <div className="landing-hero-cta">
              <button
                type="button"
                className="landing-cta-main"
                onClick={() => navigate(user ? (isAdmin ? '/admin' : '/home') : '/login?mode=register')}
              >
                <span>{user ? 'Ouvrir mon tableau de bord' : "S'inscrire gratuitement"}</span>
                <ArrowUpRightIcon size={16} />
              </button>
              <button
                type="button"
                className="landing-cta-secondary"
                onClick={() => navigate('/login')}
              >
                Se connecter
              </button>
            </div>

            <div className="landing-trust-row">
              <span><CheckIcon size={13} /> Adapté mobile 375 px</span>
              <span><CheckIcon size={13} /> Partage public en lecture seule</span>
              <span><CheckIcon size={13} /> Thème clair &amp; sombre</span>
            </div>
          </div>

          <div className="landing-hero-stage" aria-hidden="true">
            <div className="hero-glow-halo" />
            <div className="hero-plate-main">
              <img src={couscousImg} alt="" />
            </div>

            <div className="hero-plate-orbit hero-plate-orbit--top">
              <img src={tajineImg} alt="" />
            </div>
            <div className="hero-plate-orbit hero-plate-orbit--bottom">
              <img src={chorbaImg} alt="" />
            </div>

            <img src={stickerChef} alt="" className="hero-chef-sticker" />

            <div className="hero-floating-pill">
              <span className="hero-pill-dot" />
              <div>
                <strong>14 créneaux / semaine</strong>
                <span>Déjeuner &amp; Dîner organisés</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── Dish Showcase ("Dans nos assiettes") ───────────────── */}
        <section id="au-menu" className="landing-dishes-section">
          <div className="landing-section-head">
            <span className="landing-section-eyebrow">Au menu</span>
            <h2>Dans nos assiettes cette semaine</h2>
            <p>
              Parcourez vos plats favoris par catégorie, planifiez-les en un clic et gardez vos recettes à portée de main.
            </p>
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
              <article key={dish.id} className="dish-plate-card">
                <div className="dish-plate-img-wrap">
                  <img src={dish.image} alt={dish.name} />
                </div>
                <div className="dish-plate-meta">
                  <span className="dish-cat-badge">{dish.category}</span>
                  <span className="dish-time-badge">
                    <ClockIcon size={12} /> {dish.time}
                  </span>
                </div>
                <h3>{dish.name}</h3>
                <p>{dish.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ── Split Sample Week + Benefits ───────────────────────── */}
        <section id="semaine-type" className="landing-split-section">
          <div className="landing-split-visual">
            <div className="split-plate-halo" aria-hidden="true" />
            <div className="split-plate-large">
              <img src={rechtaImg} alt="Rechta maison" />
            </div>

            <aside className="landing-preview-card" aria-label="Aperçu d'une semaine type">
              <div className="preview-card-head">
                <div>
                  <span className="preview-badge">Aperçu semaine type</span>
                  <h3>Semaine du 9 au 15 nov.</h3>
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
          </div>

          <div id="avantages" className="landing-split-features">
            <span className="landing-section-eyebrow">Pourquoi Repito</span>
            <h2>Tout ce qu&apos;il faut pour vos menus familiaux</h2>
            <p className="split-lead">
              Conçu pour les membres du foyer et l&apos;administration des recettes, allergènes et journaux d&apos;activité.
            </p>

            <div className="landing-features-grid">
              {FEATURES.map((feat) => {
                const IconCmp = feat.icon;
                return (
                  <article key={feat.title} className="landing-feature-card">
                    <span className="feature-icon-wrap" aria-hidden="true">
                      <IconCmp size={20} />
                    </span>
                    <div>
                      <h3>{feat.title}</h3>
                      <p>{feat.desc}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Dark Editorial CTA Banner ──────────────────────────── */}
        <section className="landing-cta-banner">
          <div className="cta-banner-plates" aria-hidden="true">
            <div className="cta-banner-plate cta-banner-plate--main">
              <img src={makroudImg} alt="" />
            </div>
            <div className="cta-banner-plate cta-banner-plate--sub">
              <img src={mechouiaImg} alt="" />
            </div>
          </div>

          <div className="cta-banner-copy">
            <span className="cta-banner-kicker">Prêt à cuisiner sereinement ?</span>
            <h2>Organisez votre semaine dès aujourd&apos;hui</h2>
            <p>
              Créez votre compte membre ou consultez directement l&apos;exemple de menu partagé en lecture seule.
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
                <span>Exemple partagé</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer ─────────────────────────────────────────────── */}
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
