
export interface DropdownItem {
  name: string
  id: string
}

export interface SimpleNavItem {
  type: 'link'
  label: string
  href: string
}

export interface DropdownNavItem {
  type: 'dropdown'
  label: string
  basePath: string
  items: DropdownItem[]
  itemType?: 'pages' | 'anchors'
}

export type NavItem = SimpleNavItem | DropdownNavItem

export interface HeaderNavConfig {
  items: NavItem[]
}

// Header navigation configuration

export const headerNavConfig: HeaderNavConfig = {
  items: [
    {
      type: 'link',
      label: 'Home',
      href: '/'
    },
    {
      type: 'link',
      label: 'About',
      href: '/about'
    },
    {
      type: 'dropdown',
      label: 'Markets',
      basePath: '/hudson-valley',
      items: [
        { name: 'Hudson Valley', id: '/hudson-valley' },
        { name: 'Capital Region', id: '/capital-region' }
      ]
    },
    {
      type: 'link',
      label: 'Buying',
      href: '/buying'
    },
    {
      type: 'link',
      label: 'Selling',
      href: '/selling'
    },
    {
      type: 'dropdown',
      label: 'Investing',
      basePath: '/investing',
      items: [
        { name: 'Capital Region', id: '/capital-region/investing' },
        { name: 'Hudson Valley', id: '/investing#hudson-valley' },
        { name: 'All investor guides', id: '/investing' },
        { name: 'VIP Investor List', id: '/vip-investor-list' }
      ]
    },
    {
      type: 'link',
      label: 'Listings',
      href: '/listings'
    }
  ]
}

/**
 * Converts a label to a consistent expand menu key
 * E.g., "About Us" -> "about-us"
 */
export const getExpandMenuKey = (label: string): string =>
  label.toLowerCase().replace(/\s+/g, '-')
