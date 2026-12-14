import {Card, Flex, Grid, Text} from '@sanity/ui'
import {set, type StringInputProps} from 'sanity'

/** Mêmes rayons que le site (src/data/theme.ts). */
export const FORMES = [
  {value: 'rond', title: 'Rond', rayon: '50%'},
  {value: 'arrondi', title: 'Carré arrondi', rayon: '18%'},
  {value: 'carre', title: 'Carré', rayon: '0'},
  {value: 'arche', title: 'Arche', rayon: '50% 50% 6% 6% / 42% 42% 6% 6%'},
  {value: 'feuille', title: 'Feuille', rayon: '50% 6%'},
] as const

/** Choix de la forme du cadre des photos, avec un aperçu de chaque forme. */
export function FormeInput(props: StringInputProps) {
  const {value, onChange, readOnly} = props
  const actuelle = value ?? 'rond'
  return (
    <Grid gridTemplateColumns={[2, 3, 5]} gap={2}>
      {FORMES.map((f) => {
        const choisie = actuelle === f.value
        return (
          <Card
            key={f.value}
            as="button"
            type="button"
            padding={3}
            radius={2}
            border
            tone={choisie ? 'primary' : 'default'}
            disabled={readOnly}
            onClick={() => onChange(set(f.value))}
            aria-pressed={choisie}
            style={{cursor: readOnly ? 'default' : 'pointer', outline: choisie ? '2px solid #F4A43A' : undefined}}
          >
            <Flex direction="column" align="center" gap={3}>
              <span
                aria-hidden="true"
                style={{
                  display: 'block',
                  width: 48,
                  height: 48,
                  borderRadius: f.rayon,
                  background: 'radial-gradient(circle at 40% 35%, #f6c26b, #c8742a 70%)',
                  boxShadow: '0 0 0 3px #fff, 0 4px 10px rgba(0,0,0,0.25)',
                }}
              />
              <Text size={1} weight={choisie ? 'semibold' : 'regular'}>
                {f.title}
              </Text>
            </Flex>
          </Card>
        )
      })}
    </Grid>
  )
}
