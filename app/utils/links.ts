import type { NavigationMenuItem } from '@nuxt/ui'

export const navLinks: NavigationMenuItem[] = [{
  label: 'Beranda',
  icon: 'i-lucide-home',
  to: '/'
}, {
  label: 'Proyek',
  icon: 'i-lucide-folder',
  to: '/projects'
}, {
  label: 'Blog',
  icon: 'i-lucide-file-text',
  to: '/blog'
}, {
  label: 'Teman',
  icon: 'i-lucide-users',
  to: '/speaking'
}, {
  label: 'Tentang',
  icon: 'i-lucide-user',
  to: '/about'
}]
