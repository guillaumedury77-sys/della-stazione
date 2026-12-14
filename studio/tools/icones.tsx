/**
 * Icônes de l'admin : jeu d'icônes au trait de Sanity, plus une pizza dessinée dans le même style.
 */
import {BottleIcon} from '@sanity/icons/Bottle'
import {ClockIcon} from '@sanity/icons/Clock'
import {ColorWheelIcon} from '@sanity/icons/ColorWheel'
import {HomeIcon} from '@sanity/icons/Home'
import {IceCreamIcon} from '@sanity/icons/IceCream'
import {PinIcon} from '@sanity/icons/Pin'
import {StarIcon} from '@sanity/icons/Star'
import {TagIcon} from '@sanity/icons/Tag'
import {ThListIcon} from '@sanity/icons/ThList'

/** Pizza vue de dessus avec une part, au trait (même grille 25×25 que @sanity/icons). */
export function PizzaIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      data-sanity-icon="pizza"
      width="1em"
      height="1em"
      viewBox="0 0 25 25"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.2}
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12.5 12.5 L12.5 5 A7.5 7.5 0 1 0 19.4 9.6 Z" />
      <path d="M14.5 10.5 L14.5 3.3 A8 8 0 0 1 21.4 7.8 Z" />
      <circle cx="9.5" cy="12" r="1" />
      <circle cx="12" cy="16.5" r="1" />
      <circle cx="15.8" cy="14.6" r="1" />
    </svg>
  )
}

export const AccueilIcon = HomeIcon
export const DessertIcon = IceCreamIcon
export const BoissonIcon = BottleIcon
export const OffresIcon = TagIcon
export const HorairesIcon = ClockIcon
export const InfosIcon = PinIcon
export const AvisIcon = StarIcon
export const ApparenceIcon = ColorWheelIcon
export const ListeIcon = ThListIcon
