/** Icônes en emoji : plus parlantes qu'un pictogramme pour un usage quotidien. */
const emoji = (char: string, label: string) => {
  const Icon = () => (
    <span role="img" aria-label={label} style={{fontSize: '1.15em', lineHeight: 1}}>
      {char}
    </span>
  )
  Icon.displayName = `Icone(${label})`
  return Icon
}

export const AccueilIcon = emoji('🏠', 'Accueil')
export const PizzaIcon = emoji('🍕', 'Pizza')
export const DessertIcon = emoji('🍰', 'Dessert')
export const BoissonIcon = emoji('🥤', 'Boisson')
export const OffresIcon = emoji('🏷️', 'Offres')
export const HorairesIcon = emoji('🕐', 'Horaires')
export const InfosIcon = emoji('📞', 'Téléphone')
export const AvisIcon = emoji('⭐', 'Avis')
export const ListeIcon = emoji('📋', 'Liste')
