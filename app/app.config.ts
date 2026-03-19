export default defineAppConfig({
  global: {
    picture: {
      dark: '/profile/im.png',
      light: '/profile/im.png',
      alt: 'Foto profil Kaka Viangi'
    },
    meetingLink: 'https://cal.com/destkaa',
    email: 'destkaa@gmail.com',
    available: true
  },
  ui: {
    colors: {
      primary: 'blue',
      neutral: 'neutral'
    },
    pageHero: {
      slots: {
        container: 'py-18 sm:py-24 lg:py-32',
        title: 'mx-auto max-w-xl text-pretty text-3xl sm:text-4xl lg:text-5xl',
        description: 'mt-2 text-md mx-auto max-w-2xl text-pretty sm:text-md text-muted'
      }
    }
  },
  footer: {
    credits: `Dibuat dengan Nuxt UI • © ${new Date().getFullYear()} Kaka Viangi`,
    colorMode: false,
    links: [{
      'icon': 'i-simple-icons-instagram',
      'to': 'https://instagram.com/destkaa',
      'target': '_blank',
      'aria-label': 'Kaka Viangi di Instagram'
    }, {
      'icon': 'i-simple-icons-x',
      'to': 'https://x.com/destkaa',
      'target': '_blank',
      'aria-label': 'Kaka Viangi di X'
    }, {
      'icon': 'i-simple-icons-github',
      'to': 'https://github.com/destkaa',
      'target': '_blank',
      'aria-label': 'Kaka Viangi di GitHub'
    }]
  }
})
