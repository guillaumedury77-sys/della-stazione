import {Box, Button, Flex, Stack, Text, TextInput} from '@sanity/ui'
import {useCallback, useEffect, useState} from 'react'
import {set, unset, type StringInputProps} from 'sanity'

const HEX = /^#([0-9a-f]{6})$/i

/**
 * Choix d'une couleur : nuancier du navigateur + code (#F4A43A) + retour à la couleur d'origine.
 * La couleur d'origine (options.defaut) s'affiche tant que la case est vide.
 */
export function CouleurInput(props: StringInputProps) {
  const {value, onChange, schemaType, readOnly, elementProps} = props
  const defaut = (schemaType.options as {defaut?: string} | undefined)?.defaut ?? '#000000'
  const [texte, setTexte] = useState(value ?? '')

  useEffect(() => setTexte(value ?? ''), [value])

  const choisir = useCallback((couleur: string) => onChange(couleur ? set(couleur.toUpperCase()) : unset()), [onChange])
  const affichee = value && HEX.test(value) ? value : defaut

  return (
    <Stack gap={2}>
      <Flex gap={2} align="center">
        <Box
          as="label"
          style={{
            position: 'relative',
            width: 44,
            height: 36,
            borderRadius: 6,
            border: '1px solid var(--card-border-color)',
            background: affichee,
            cursor: readOnly ? 'default' : 'pointer',
            flex: 'none',
          }}
          title="Choisir dans le nuancier"
        >
          <input
            type="color"
            value={affichee.toLowerCase()}
            disabled={readOnly}
            onChange={(e) => choisir(e.currentTarget.value)}
            style={{position: 'absolute', inset: 0, opacity: 0, width: '100%', height: '100%', cursor: 'inherit'}}
            aria-label="Choisir dans le nuancier"
          />
        </Box>
        <Box flex={1}>
          <TextInput
            {...elementProps}
            value={texte}
            placeholder={`${defaut} (couleur d’origine)`}
            readOnly={readOnly}
            onChange={(e) => {
              const v = e.currentTarget.value.trim()
              setTexte(v)
              const hex = v.startsWith('#') ? v : `#${v}`
              if (!v) choisir('')
              else if (HEX.test(hex)) choisir(hex)
            }}
          />
        </Box>
        {value && !readOnly && <Button mode="ghost" text="Couleur d’origine" onClick={() => choisir('')} />}
      </Flex>
      {texte && !HEX.test(texte.startsWith('#') ? texte : `#${texte}`) && (
        <Text size={1} muted>
          Format attendu : un # suivi de 6 caractères, par exemple #F4A43A.
        </Text>
      )}
    </Stack>
  )
}
