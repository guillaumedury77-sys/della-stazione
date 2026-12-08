import {Box, Button, Card, Container, Flex, Grid, Stack, Text} from '@sanity/ui'
import {useEffect, useState, type ReactNode} from 'react'
import {useClient} from 'sanity'
import {useRouter} from 'sanity/router'

const SITE_URL = process.env.SANITY_STUDIO_SITE_URL || ''

interface Brouillon {
  _id: string
  _type: string
  titre?: string
}

const NOMS: Record<string, string> = {
  pizza: 'Pizza',
  dessert: 'Dessert',
  boisson: 'Boisson',
  infos: 'Téléphone et adresse',
  offres: 'Offres et bandeau',
  horaires: 'Horaires',
  avis: 'Avis Google',
}

/** Grande tuile cliquable de l'accueil. */
function Tuile(props: {emoji: string; titre: string; texte: string; onClick: () => void; principale?: boolean}) {
  return (
    <Card
      role="button"
      tabIndex={0}
      onClick={props.onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          props.onClick()
        }
      }}
      className="tuile"
      padding={props.principale ? 5 : 4}
      radius={4}
      border
      tone={props.principale ? 'primary' : 'default'}
      style={{cursor: 'pointer'}}
    >
      <Flex align="center" gap={4}>
        <Card
          radius={3}
          tone={props.principale ? 'default' : 'transparent'}
          style={{width: 52, height: 52, flex: 'none', display: 'grid', placeItems: 'center', fontSize: 28}}
        >
          <span aria-hidden="true">{props.emoji}</span>
        </Card>
        <Stack gap={2}>
          <Text size={props.principale ? 3 : 2} weight="semibold">
            {props.titre}
          </Text>
          <Text size={1} muted>
            {props.texte}
          </Text>
        </Stack>
      </Flex>
    </Card>
  )
}

function Etape({n, children}: {n: number; children: ReactNode}) {
  return (
    <Flex gap={3} align="flex-start">
      <Card radius={6} tone="primary" style={{width: 28, height: 28, flex: 'none', display: 'grid', placeItems: 'center'}}>
        <Text size={1} weight="bold">
          {n}
        </Text>
      </Card>
      <Box flex={1} paddingTop={1}>
        <Text size={2}>{children}</Text>
      </Box>
    </Flex>
  )
}

/** Monogramme « DS » du site, dans son carré doré. */
function Logo() {
  return (
    <svg viewBox="0 0 500 500" width="56" height="56" aria-hidden="true" style={{flex: 'none', borderRadius: 8}}>
      <rect width="500" height="500" fill="#e8c88c" />
      <g fill="none" stroke="#22323e" strokeWidth="44" strokeLinejoin="round" strokeLinecap="round">
        <path d="M128 96 H282 C368 96 404 142 404 202 C404 262 368 308 282 308 H128 Z" />
        <path d="M360 258 C344 232 302 224 262 226 C212 229 184 244 186 266 C188 290 220 298 266 306 C324 316 356 330 354 362 C352 394 310 410 254 410 C210 410 174 400 156 382" />
      </g>
    </svg>
  )
}

const STYLE = `
  .entete { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; padding: 20px 22px; border-radius: 14px;
    background: #2F4352; color: #FFF8EE; }
  .entete h1 { margin: 0; font-size: 22px; line-height: 1.15; font-weight: 800; letter-spacing: -0.01em; }
  .entete p { margin: 2px 0 0; font-size: 14px; color: #F4A43A; font-weight: 600; }
  .entete ul { display: flex; gap: 8px; margin: 0 0 0 auto; padding: 0; list-style: none; flex-wrap: wrap; }
  .entete li { padding: 6px 12px; border-radius: 999px; background: rgba(255, 248, 238, 0.1); font-size: 13px; }
  .entete strong { font-weight: 800; }
  .tuile { transition: box-shadow 120ms ease, transform 120ms ease; }
  .tuile:hover { box-shadow: 0 4px 14px rgba(47, 67, 82, 0.14); transform: translateY(-1px); }
  .tuile:focus-visible { outline: 3px solid #F4A43A; outline-offset: 2px; }
`

export function Accueil() {
  const router = useRouter()
  const client = useClient({apiVersion: '2025-02-19'})
  const [brouillons, setBrouillons] = useState<Brouillon[] | null>(null)
  const [compte, setCompte] = useState<{pizzas: number; desserts: number; boissons: number} | null>(null)

  // Ce qui est actuellement en ligne sur le site.
  useEffect(() => {
    const enLigne = (type: string) => `count(*[_type == "${type}" && available != false && !(_id in path("drafts.**"))])`
    client
      .fetch(`{"pizzas": ${enLigne('pizza')}, "desserts": ${enLigne('dessert')}, "boissons": ${enLigne('boisson')}}`)
      .then(setCompte)
      .catch(() => setCompte(null))
  }, [client])

  // Modifications enregistrées mais pas encore publiées : l'oubli le plus fréquent.
  useEffect(() => {
    const query = `*[_id in path("drafts.**") && _type in $types] | order(_updatedAt desc)[0...20]{_id, _type, "titre": name}`
    const types = Object.keys(NOMS)
    const charger = () =>
      client
        .fetch<Brouillon[]>(query, {types})
        .then(setBrouillons)
        .catch(() => setBrouillons([]))
    charger()
    const sub = client.listen(query, {types}, {visibility: 'query'}).subscribe(() => charger())
    return () => sub.unsubscribe()
  }, [client])

  const ouvrir = (chemin: string) => router.navigateUrl({path: `/modifier/${chemin}`})
  const modifierDoc = (id: string, type: string) =>
    router.navigateIntent('edit', {id: id.replace(/^drafts\./, ''), type})

  return (
    <Container width={2} padding={4} paddingY={5} style={{boxSizing: 'border-box'}}>
      <style>{STYLE}</style>
      <Stack gap={5}>
        <div className="entete">
          <Logo />
          <div>
            <h1>Della Stazione</h1>
            <p>Espace gérant</p>
          </div>
          {compte && (
            <ul>
              <li>
                <strong>{compte.pizzas}</strong> pizzas
              </li>
              <li>
                <strong>{compte.desserts}</strong> desserts
              </li>
              <li>
                <strong>{compte.boissons}</strong> boissons
              </li>
            </ul>
          )}
        </div>

        {brouillons && brouillons.length > 0 && (
          <Card padding={4} radius={4} tone="caution" border>
            <Stack gap={3}>
              <Text size={2} weight="semibold">
                ⚠️ {brouillons.length === 1 ? '1 modification n’est' : `${brouillons.length} modifications ne sont`} pas
                encore en ligne
              </Text>
              <Text size={1}>
                {brouillons.length === 1 ? 'Ouvrez-la' : 'Ouvrez-les une par une'} et cliquez sur le bouton vert « Publier » en bas à droite.
              </Text>
              <Flex gap={2} wrap="wrap">
                {brouillons.map((b) => (
                  <Button
                    key={b._id}
                    mode="ghost"
                    text={b.titre ? `${NOMS[b._type]} : ${b.titre}` : NOMS[b._type]}
                    onClick={() => modifierDoc(b._id, b._type)}
                  />
                ))}
              </Flex>
            </Stack>
          </Card>
        )}

        <Tuile
          principale
          emoji="➕"
          titre="Ajouter une pizza"
          texte="Nom, prix, photo, ingrédients : tout se remplit sur une seule page."
          onClick={() => router.navigateIntent('create', {type: 'pizza'})}
        />

        <Grid gridTemplateColumns={[1, 1, 2]} gap={3}>
          <Tuile emoji="🍕" titre="Modifier ou retirer une pizza" texte="Prix, photo, ingrédients, ordre d’affichage." onClick={() => ouvrir('pizzas')} />
          <Tuile emoji="🕐" titre="Horaires" texte="Heures d’ouverture et fermetures exceptionnelles." onClick={() => ouvrir('horaires')} />
          <Tuile emoji="🏷️" titre="Offres et bandeau" texte="Formules, livraison gratuite, bandeau orange du haut." onClick={() => ouvrir('offres')} />
          <Tuile emoji="📞" titre="Téléphone et adresse" texte="Numéro, adresse, slogan, Instagram." onClick={() => ouvrir('infos')} />
          <Tuile emoji="🍰" titre="Desserts" texte="Ajouter, modifier ou retirer un dessert." onClick={() => ouvrir('desserts')} />
          <Tuile emoji="🥤" titre="Boissons" texte="Ajouter, modifier ou retirer une boisson." onClick={() => ouvrir('boissons')} />
          <Tuile emoji="⭐" titre="Avis Google" texte="Les avis mis en avant. La note se met à jour toute seule." onClick={() => ouvrir('avis')} />
          {SITE_URL && (
            <Tuile emoji="🌐" titre="Voir le site" texte="Ouvre le site dans un nouvel onglet." onClick={() => window.open(SITE_URL, '_blank', 'noopener')} />
          )}
        </Grid>

        <Card padding={4} radius={4} border>
          <Stack gap={4}>
            <Text size={2} weight="semibold">
              Comment ça marche ?
            </Text>
            <Etape n={1}>Choisissez ce que vous voulez changer, puis modifiez les cases. Tout s’enregistre automatiquement.</Etape>
            <Etape n={2}>
              Quand c’est prêt, cliquez sur le bouton vert <strong>« Publier »</strong> en bas à droite.
            </Etape>
            <Etape n={3}>Le site se met à jour tout seul en 1 à 2 minutes.</Etape>
          </Stack>
        </Card>
      </Stack>
    </Container>
  )
}
