import CodeBlock from './components/CodeBlock';
import HeroActions from './components/HeroActions';
import HeroScene from './components/HeroScene';
import Playground from './components/Playground';

const REPO = 'https://github.com/azizemih/Litha-coffee-Loader-nuit-info';
const NPM = 'https://www.npmjs.com/package/litha-coffee-loader';

const OPTIONS: [string, string, string][] = [
  ['duration', '5000', 'Durée de préparation en ms. 0 = vous pilotez avec setProgress().'],
  ['indeterminate', 'false', 'Durée inconnue : pas de %, le verre se remplit de plus en plus lentement, fin avec complete(), track() ou setProgress().'],
  ['drink', "'latte'", "'latte', 'cappuccino', 'espresso' ou 'long' (café long)."],
  ['lang', "'auto'", "'auto' (langue du navigateur), 'fr', 'en' ou 'ar' (de droite à gauche)."],
  ['showPercent', 'true', 'Affiche le pourcentage à côté du message.'],
  ['color', "'#0f5a3a'", 'Couleur de la machine (vert Litha).'],
  ['coffeeColor', "'#4a2c1a'", 'Couleur du café.'],
  ['brand / brandSub', "'Litha' / 'ESPRESSO'", 'Texte du logo sur la machine.'],
  ['messages', '{}', 'Remplace title, grind, pour, milk, foam, done, again, close ou jokes (tableau).'],
  ['text / textDone', 'null', 'Raccourcis : un message pour toute la préparation / le message final.'],
  ['jokes', 'false', 'Messages humoristiques pendant la préparation.'],
  ['sound', 'false', 'Sons de machine à café (Web Audio, aucun fichier). Désactivé par défaut.'],
  ['tilt', 'true', 'Effet 2.5D : la machine s’incline vers la souris, avec des couches en parallaxe.'],
  ['closeOnDone / closeDelay', 'true / 1500', 'Ferme la fenêtre automatiquement, après ce délai.'],
  ['again', 'false', 'Bouton « Un autre café » à la fin (pas de fermeture auto).'],
  ['dismissible', 'true', 'Une fois prêt : bouton ×, touche Échap, clic à l’extérieur.'],
  ['inline / container', 'false / body', 'Affiche le loader dans un élément au lieu du plein écran.'],
  ['onDone / onStage / onClose', 'null', 'Callbacks : café prêt, changement d’étape, fermeture.'],
];

const CONTROLLER: [string, string][] = [
  ['setProgress(percent)', 'Avance de 0 à 100. En mode indéterminé, passe à un vrai pourcentage.'],
  ['track(promise)', 'Attend à 95 % que la promesse soit résolue, puis termine (ferme si elle échoue). Renvoie la même promesse.'],
  ['complete()', 'Termine tout de suite : le café est prêt.'],
  ['restart()', 'Vide le verre et prépare un nouveau café.'],
  ['setLang(lang)', 'Change la langue pendant l’affichage.'],
  ['close()', 'Ferme la fenêtre maintenant.'],
];

const NEXT_HOOK = `'use client';
import { useEffect } from 'react';
import { showLithaLoader } from 'litha-coffee-loader';

export function CoffeeLoader({ loading }: { loading: boolean }) {
  useEffect(() => {
    if (!loading) return;
    const loader = showLithaLoader({ indeterminate: true, drink: 'cappuccino' });
    return () => loader.complete(); // chargement fini ou composant retiré
  }, [loading]);
  return null;
}`;

const VUE = `import { watch, onBeforeUnmount } from 'vue';
import { showLithaLoader } from 'litha-coffee-loader';

let loader = null;
watch(loading, (on) => {
  if (on) loader = showLithaLoader({ indeterminate: true });
  else if (loader) loader.complete();
});
onBeforeUnmount(() => loader && loader.close());`;

const ANGULAR = `import { showLithaLoader, LithaLoader } from 'litha-coffee-loader';

export class AppComponent implements OnDestroy {
  private loader?: LithaLoader;
  load() {
    this.loader = showLithaLoader({ indeterminate: true });
    this.http.get('/api/data').subscribe({ complete: () => this.loader?.complete() });
  }
  ngOnDestroy() { this.loader?.close(); }
}`;

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Aller au contenu</a>
      <header className="bar">
        <a className="brand" href="#top">☕ litha-coffee-loader</a>
        <nav className="nav" aria-label="Sections">
          <a href="#demo">Démo</a>
          <a href="#utilisation">Utilisation</a>
          <a className="opt" href="#options">Options</a>
          <a className="opt" href="#frameworks">Frameworks</a>
          <a href={REPO}>GitHub</a>
          <a href={NPM}>npm</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <HeroScene />
          <p className="eyebrow">Nuit de l’Info 2026 · Défi Litha Espresso Chartres</p>
          <h1>
            Faites couler le café,
            <br />
            <em>pas les performances.</em>
          </h1>
          <p className="lead">
            Un loader JavaScript qui transforme l’attente en pause-café : une machine Litha Espresso remplit un
            verre pendant que votre application charge. Latte, cappuccino, espresso ou café long.
          </p>
          <HeroActions />
          <ul className="badges" aria-label="Points forts">
            <li>0 dépendance</li>
            <li>Tout framework</li>
            <li>TypeScript</li>
            <li>Accessible</li>
            <li>Effet 2.5D</li>
            <li>prefers-reduced-motion</li>
            <li>FR · EN · AR</li>
          </ul>
        </section>

        <section className="section" id="demo" aria-labelledby="demo-title">
          <h2 id="demo-title">Essayez-le</h2>
          <p className="intro">
            Choisissez une boisson et un mode de chargement : l’aperçu se met à jour, et le code à copier aussi.
          </p>
          <Playground />
        </section>

        <section className="section" id="utilisation" aria-labelledby="use-title">
          <h2 id="use-title">Utilisation</h2>
          <p className="intro">Installez le paquet, puis appelez <code>showLithaLoader()</code> quand le chargement commence.</p>
          <div className="grid2">
            <div className="card">
              <h3>1. Installation</h3>
              <CodeBlock lang="bash" code="npm install litha-coffee-loader" />
            </div>
            <div className="card">
              <h3>2. Durée fixe</h3>
              <CodeBlock
                code={`import { showLithaLoader } from 'litha-coffee-loader';\n\nshowLithaLoader({ duration: 6000, onDone: () => console.log('prêt') });`}
              />
            </div>
            <div className="card">
              <h3>3. Suivre une vraie requête</h3>
              <p>Le verre se remplit, attend à 95 % la fin de la requête, puis termine.</p>
              <CodeBlock
                code={`const loader = showLithaLoader();\nconst data = await loader.track(fetch('/api/data').then((r) => r.json()));`}
              />
            </div>
            <div className="card">
              <h3>4. Progression réelle ou durée inconnue</h3>
              <CodeBlock
                code={`const loader = showLithaLoader({ duration: 0 });\nloader.setProgress(40);  // 0 à 100\nloader.setProgress(100); // café prêt\n\nconst wait = showLithaLoader({ indeterminate: true });\nawait doSomethingLong();\nwait.complete();`}
              />
            </div>
          </div>
        </section>

        <section className="section" id="options" aria-labelledby="options-title">
          <h2 id="options-title">Options</h2>
          <p className="intro">Toutes les options sont facultatives.</p>
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th scope="col">Option</th><th scope="col">Défaut</th><th scope="col">Description</th></tr>
              </thead>
              <tbody>
                {OPTIONS.map(([name, def, desc]) => (
                  <tr key={name}>
                    <td><code>{name}</code></td>
                    <td><code>{def}</code></td>
                    <td>{desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 style={{ marginTop: '2rem' }}>Contrôleur renvoyé</h3>
          <div className="table-wrap">
            <table>
              <tbody>
                {CONTROLLER.map(([name, desc]) => (
                  <tr key={name}>
                    <td><code>{name}</code></td>
                    <td>{desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="section" id="frameworks" aria-labelledby="fw-title">
          <h2 id="fw-title">Avec votre framework</h2>
          <p className="intro">
            Le composant est en JavaScript pur : il fonctionne partout. Créez-le quand le chargement commence, fermez-le
            quand il se termine ou quand le composant disparaît. Ce site lui-même est fait avec Next.js.
          </p>
          <div className="grid2">
            <div className="card">
              <h3>React / Next.js</h3>
              <p>Dans un composant client (<code>&apos;use client&apos;</code>), jamais côté serveur.</p>
              <CodeBlock lang="tsx" code={NEXT_HOOK} />
            </div>
            <div className="card">
              <h3>Vue 3</h3>
              <CodeBlock code={VUE} />
              <h3 style={{ marginTop: '1.25rem' }}>Angular</h3>
              <CodeBlock lang="ts" code={ANGULAR} />
            </div>
          </div>
        </section>

        <section className="section" id="qualite" aria-labelledby="q-title">
          <h2 id="q-title">Léger et accessible</h2>
          <div className="grid3">
            <div className="card">
              <h3>Performances</h3>
              <p>
                Seuls <code>transform</code> et <code>opacity</code> sont animés (GPU). Une seule boucle{' '}
                <code>requestAnimationFrame</code>, arrêtée quand le café est prêt. Scène isolée avec CSS <code>contain</code>.
              </p>
            </div>
            <div className="card">
              <h3>Accessibilité</h3>
              <p>
                Vraie fenêtre modale (<code>role=&quot;dialog&quot;</code>), focus piégé puis rendu, Échap pour fermer,{' '}
                <code>role=&quot;progressbar&quot;</code>, étapes annoncées, animations coupées avec{' '}
                <code>prefers-reduced-motion</code>.
              </p>
            </div>
            <div className="card">
              <h3>Testé</h3>
              <p>
                28 tests automatisés dans un vrai navigateur, sans dépendance : étapes de chaque boisson, mode
                indéterminé, <code>track()</code>, langues, focus, clavier, sécurité des messages.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>
          Défi « Litha Coffee Loading » proposé par Litha Espresso Chartres · Nuit de l’Info 2026
        </p>
        <p>
          <a href={REPO}>Code source</a> · <a href={NPM}>Paquet npm</a> · Licence MIT
        </p>
      </footer>
    </>
  );
}
