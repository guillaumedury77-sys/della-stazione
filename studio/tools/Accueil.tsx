import {AddIcon} from '@sanity/icons/Add'
import {ChevronRightIcon} from '@sanity/icons/ChevronRight'
import {LaunchIcon} from '@sanity/icons/Launch'
import {WarningOutlineIcon} from '@sanity/icons/WarningOutline'
import {Box, Button, Card, Container, Flex, Stack, Text} from '@sanity/ui'
import {useEffect, useState, type ComponentType, type ReactNode} from 'react'
import {useClient} from 'sanity'
import {useRouter} from 'sanity/router'
import {JOURS} from '../schemas/listes'
import {ApparenceIcon, AvisIcon, BoissonIcon, DessertIcon, HorairesIcon, InfosIcon, OffresIcon, PizzaIcon} from './icones'

const SITE_URL = process.env.SANITY_STUDIO_SITE_URL || 'https://www.dellastazione-marseille.fr'
const API = {apiVersion: '2025-02-19'}

const NOMS: Record<string, string> = {
  pizza: 'Pizza',
  dessert: 'Dessert',
  boisson: 'Boisson',
  infos: 'Téléphone et adresse',
  offres: 'Offres et bandeau',
  horaires: 'Horaires',
  avis: 'Avis Google',
  apparence: 'Apparence du site',
}

interface Brouillon {
  _id: string
  _type: string
  titre?: string
}

type Creneau =
  | {ferme?: boolean; ouverture?: string; fermeture?: string; deuxServices?: boolean; ouverture2?: string; fermeture2?: string}
  | undefined
interface Resume {
  pizzas: number
  desserts: number
  boissons: number
  phone?: string
  promo?: string
  bandeau?: string[]
  formules?: number
  note?: string
  nombre?: number
  horaires?: Record<string, Creneau>
}

const enLigne = (type: string) => `count(*[_type == "${type}" && available != false && !(_id in path("drafts.**"))])`
const RESUME = `{
  "pizzas": ${enLigne('pizza')},
  "desserts": ${enLigne('dessert')},
  "boissons": ${enLigne('boisson')},
  "phone": *[_id == "infos"][0].phone,
  "promo": *[_id == "offres"][0].promo,
  "bandeau": *[_id == "offres"][0].bandeau,
  "formules": count(*[_id == "offres"][0].formules),
  "note": *[_id == "avis"][0].note,
  "nombre": *[_id == "avis"][0].nombre,
  "horaires": *[_id == "horaires"][0]
}`

/** "16:30" -> "16h30", "23:00" -> "23h" */
const heure = (t?: string) => {
  if (!t) return '?'
  const [h, m] = t.split(':')
  return Number(h) >= 24 ? 'minuit' : m === '00' ? `${Number(h)}h` : `${Number(h)}h${m}`
}

/** Résumé d'une ligne : « Lun–jeu 16h30–22h30 · Ven–dim 16h30–23h » */
function resumeHoraires(h?: Record<string, Creneau>) {
  if (!h) return ''
  const cle = (j: string) => {
    const c = h[j]
    if (c?.ferme) return 'fermé'
    const midi = `${heure(c?.ouverture)}–${heure(c?.fermeture)}`
    return c?.deuxServices ? `${midi} et ${heure(c?.ouverture2)}–${heure(c?.fermeture2)}` : midi
  }
  const groupes: string[][] = []
  for (const j of JOURS) {
    const dernier = groupes.at(-1)
    if (dernier && cle(dernier[0]!) === cle(j)) dernier.push(j)
    else groupes.push([j])
  }
  const court = (j: string) => j.slice(0, 3)
  return groupes
    .map((g) => {
      const jours = g.length === 1 ? court(g[0]!) : `${court(g[0]!)}–${court(g.at(-1)!)}`
      return `${jours.charAt(0).toUpperCase()}${jours.slice(1)} ${cle(g[0]!)}`
    })
    .join(' · ')
}

/** Une ligne cliquable d'une liste. */
function Ligne(props: {icon: ComponentType; titre: string; detail?: string; valeur?: string; onClick: () => void}) {
  const Icon = props.icon
  return (
    <Box
      as="div"
      role="button"
      tabIndex={0}
      className="ligne"
      onClick={props.onClick}
      onKeyDown={(e: React.KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          props.onClick()
        }
      }}
      paddingX={4}
      paddingY={3}
    >
      <Flex align="center" gap={4}>
        <Text size={3} muted>
          <Icon />
        </Text>
        <Stack gap={2} flex={1} style={{minWidth: 0}}>
          <Text size={2} weight="medium">
            {props.titre}
          </Text>
          {props.detail && (
            <Text size={1} muted textOverflow="ellipsis">
              {props.detail}
            </Text>
          )}
        </Stack>
        {props.valeur && (
          <span className="ligne__valeur">
            <Text size={1} muted>
              {props.valeur}
            </Text>
          </span>
        )}
        <Text size={2} muted>
          <ChevronRightIcon />
        </Text>
      </Flex>
    </Box>
  )
}

function Section({titre, children}: {titre: string; children: ReactNode}) {
  return (
    <Stack gap={3}>
      <Text size={1} weight="semibold" muted>
        {titre}
      </Text>
      <Card radius={3} border overflow="hidden" className="liste">
        {children}
      </Card>
    </Stack>
  )
}

const STYLE = `
  .entete, .btn { font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
  .entete { padding: 22px 24px; border-radius: 12px; background: #2F4352; color: #FFF8EE; }
  .entete h1 { margin: 0; font-size: 21px; line-height: 1.2; font-weight: 700; letter-spacing: -0.01em; }
  .entete p { margin: 4px 0 0; font-size: 13px; color: rgba(255, 248, 238, 0.72); }
  .entete__actions { display: flex; gap: 8px; flex-wrap: wrap; }
  .btn { display: inline-flex; align-items: center; gap: 6px; height: 38px; padding: 0 14px; border-radius: 8px;
    font-size: 14px; font-weight: 600; line-height: 1; cursor: pointer; text-decoration: none; border: 1px solid transparent; }
  .btn svg { font-size: 20px; }
  .btn--orange { background: #F4A43A; color: #22323e; }
  .btn--orange:hover { background: #f7b45a; }
  .btn--clair { background: transparent; color: #FFF8EE; border-color: rgba(255, 248, 238, 0.35); }
  .btn--clair:hover { background: rgba(255, 248, 238, 0.08); }
  .btn:focus-visible, .ligne:focus-visible { outline: 2px solid #F4A43A; outline-offset: 2px; }
  .liste > .ligne + .ligne { border-top: 1px solid var(--card-border-color); }
  .ligne { cursor: pointer; transition: background-color 100ms ease; }
  .ligne:hover { background: var(--card-muted-bg-color, rgba(0, 0, 0, 0.03)); }
  .colonnes { display: grid; grid-template-columns: minmax(0, 1fr) 280px; gap: 32px; align-items: start; }
  @media (max-width: 900px) { .colonnes { grid-template-columns: minmax(0, 1fr); } }
  @media (max-width: 600px) { .ligne__valeur { display: none; } }
`

export function Accueil() {
  const router = useRouter()
  const client = useClient(API)
  const [brouillons, setBrouillons] = useState<Brouillon[]>([])
  const [resume, setResume] = useState<Resume | null>(null)

  useEffect(() => {
    const qBrouillons = `*[_id in path("drafts.**") && _type in $types] | order(_updatedAt desc)[0...20]{_id, _type, "titre": name}`
    const types = Object.keys(NOMS)
    const charger = () => {
      client.fetch<Brouillon[]>(qBrouillons, {types}).then(setBrouillons, () => setBrouillons([]))
      client.fetch<Resume>(RESUME).then(setResume, () => setResume(null))
    }
    charger()
    const sub = client.listen(`*[_type in $types]`, {types}, {visibility: 'query'}).subscribe(() => charger())
    return () => sub.unsubscribe()
  }, [client])

  const ouvrir = (chemin: string) => router.navigateUrl({path: `/modifier/${chemin}`})
  const ajouterPizza = () => router.navigateIntent('create', {type: 'pizza'})
  const modifierDoc = (id: string, type: string) => router.navigateIntent('edit', {id: id.replace(/^drafts\./, ''), type})
  const n = (x: number | undefined, mot: string) => (x === undefined ? undefined : `${x} ${mot}`)

  return (
    <Container width={3} padding={4} paddingY={5} style={{boxSizing: 'border-box'}}>
      <style>{STYLE}</style>
      <Stack gap={5}>
        <Flex className="entete" align="center" justify="space-between" gap={4} wrap="wrap">
          <div>
            <h1>Pizzeria Della Stazione</h1>
            <p>
              Espace gérant
              {resume && ` · ${resume.pizzas} pizzas, ${resume.desserts} desserts et ${resume.boissons} boissons en ligne`}
            </p>
          </div>
          <div className="entete__actions">
            <button type="button" className="btn btn--orange" onClick={ajouterPizza}>
              <AddIcon /> Ajouter une pizza
            </button>
            {SITE_URL && (
              <a className="btn btn--clair" href={SITE_URL} target="_blank" rel="noopener noreferrer">
                Voir le site <LaunchIcon />
              </a>
            )}
          </div>
        </Flex>

        {brouillons.length > 0 && (
          <Card padding={4} radius={3} tone="caution" border>
            <Flex gap={3} align="flex-start">
              <Text size={2}>
                <WarningOutlineIcon />
              </Text>
              <Stack gap={3} flex={1}>
                <Text size={2} weight="semibold">
                  {brouillons.length === 1
                    ? '1 modification n’est pas encore en ligne'
                    : `${brouillons.length} modifications ne sont pas encore en ligne`}
                </Text>
                <Text size={1}>
                  {brouillons.length === 1 ? 'Ouvrez-la' : 'Ouvrez chacune'} et cliquez sur « Publier », en bas à droite.
                </Text>
                <Flex gap={2} wrap="wrap">
                  {brouillons.map((b) => (
                    <Button
                      key={b._id}
                      mode="ghost"
                      fontSize={1}
                      text={b.titre ? `${NOMS[b._type]} : ${b.titre}` : NOMS[b._type]}
                      onClick={() => modifierDoc(b._id, b._type)}
                    />
                  ))}
                </Flex>
              </Stack>
            </Flex>
          </Card>
        )}

        <div className="colonnes">
          <Stack gap={5}>
            <Section titre="La carte">
              <Ligne icon={PizzaIcon} titre="Pizzas" detail="Prix, photos, ingrédients, ordre d’affichage" valeur={n(resume?.pizzas, 'en ligne')} onClick={() => ouvrir('pizzas')} />
              <Ligne icon={DessertIcon} titre="Desserts" valeur={n(resume?.desserts, 'en ligne')} onClick={() => ouvrir('desserts')} />
              <Ligne icon={BoissonIcon} titre="Boissons" valeur={n(resume?.boissons, 'en ligne')} onClick={() => ouvrir('boissons')} />
            </Section>

            <Section titre="Le restaurant">
              <Ligne icon={HorairesIcon} titre="Horaires" detail={resumeHoraires(resume?.horaires) || 'Heures d’ouverture et fermetures exceptionnelles'} onClick={() => ouvrir('horaires')} />
              <Ligne
                icon={OffresIcon}
                titre="Offres et bandeau"
                detail={resume?.bandeau?.filter(Boolean).join(' · ') || resume?.promo || 'Formules, livraison gratuite, bandeau du haut'}
                valeur={n(resume?.formules, 'formules')}
                onClick={() => ouvrir('offres')}
              />
              <Ligne icon={InfosIcon} titre="Téléphone et adresse" detail="Numéro, adresse, slogan, liens Uber Eats et Deliveroo" valeur={resume?.phone} onClick={() => ouvrir('infos')} />
              <Ligne
                icon={AvisIcon}
                titre="Avis Google"
                detail="Avis mis en avant. La note se met à jour chaque nuit."
                valeur={resume?.note ? `${resume.note} · ${resume.nombre ?? '?'} avis` : undefined}
                onClick={() => ouvrir('avis')}
              />
            </Section>

            <Section titre="Le site">
              <Ligne
                icon={ApparenceIcon}
                titre="Apparence du site"
                detail="Couleurs du site et du bandeau, forme et bord des photos de pizzas"
                onClick={() => ouvrir('apparence')}
              />
            </Section>
          </Stack>

          <Card padding={4} radius={3} tone="transparent" border style={{alignSelf: 'start'}}>
            <Stack gap={4}>
              <Text size={1} weight="semibold">
                Mettre le site à jour
              </Text>
              {[
                'Ouvrez ce que vous voulez changer. Chaque saisie est enregistrée automatiquement.',
                'Cliquez sur « Publier », en bas à droite de la page.',
                'Le site est à jour 1 à 2 minutes plus tard.',
              ].map((t, i) => (
                <Flex key={t} gap={3}>
                  <Text size={1} weight="semibold" muted style={{width: 14, flex: 'none'}}>
                    {i + 1}.
                  </Text>
                  <Text size={1} muted>
                    {t}
                  </Text>
                </Flex>
              ))}
            </Stack>
          </Card>
        </div>
      </Stack>
    </Container>
  )
}
