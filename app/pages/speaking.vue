<script setup lang="ts">
const { data: page } = await useAsyncData('speaking', () => {
  return queryCollection('speaking').first()
})
if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Halaman tidak ditemukan',
    fatal: true
  })
}

useSeoMeta({
  title: page.value?.seo?.title || page.value?.title,
  ogTitle: page.value?.seo?.title || page.value?.title,
  description: page.value?.seo?.description || page.value?.description,
  ogDescription: page.value?.seo?.description || page.value?.description
})

const techIcons: Record<string, { icon: string, label: string, color: string }> = {
  nuxt: { icon: 'i-simple-icons-nuxtdotjs', label: 'Nuxt', color: '#00DC82' },
  nextjs: { icon: 'i-simple-icons-nextdotjs', label: 'Next.js', color: '#000000' },
  laravel: { icon: 'i-simple-icons-laravel', label: 'Laravel', color: '#FF2D20' },
  angular: { icon: 'i-simple-icons-angular', label: 'Angular', color: '#DD0031' },
  react: { icon: 'i-simple-icons-react', label: 'React', color: '#61DAFB' },
  vuejs: { icon: 'i-simple-icons-vuedotjs', label: 'Vue.js', color: '#4FC08D' },
  php: { icon: 'i-simple-icons-php', label: 'PHP', color: '#777BB4' },
  tsnative: { icon: 'i-simple-icons-typescript', label: 'TS Native', color: '#3178C6' }
}
</script>

<template>
  <UPage v-if="page">
    <UPageHero
      :title="page.title"
      :description="page.description"
      :ui="{
        title: '!mx-0 text-left',
        description: '!mx-0 text-left',
        links: 'justify-start'
      }"
    />
    <UPageSection
      :ui="{
        container: '!pt-0'
      }"
    >
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <Motion
          v-for="(friend, index) in page.friends"
          :key="friend.name"
          :initial="{ opacity: 0, transform: 'translateY(20px)' }"
          :while-in-view="{ opacity: 1, transform: 'translateY(0)' }"
          :transition="{ delay: 0.1 * index }"
          :in-view-options="{ once: true }"
        >
          <UCard
            class="group hover:ring-primary/50 transition-all duration-300 h-full"
            :ui="{
              root: 'h-full',
              body: 'flex flex-col items-center text-center gap-4 p-6'
            }"
          >
            <template #default>
              <div class="flex flex-col items-center text-center gap-4">
                <NuxtLink
                  :to="friend.url"
                  target="_blank"
                  class="block"
                >
                  <img
                    :src="friend.avatar"
                    :alt="friend.name"
                    class="size-20 rounded-full ring-2 ring-default ring-offset-2 ring-offset-(--ui-bg) object-cover group-hover:scale-110 transition-transform duration-300"
                  >
                </NuxtLink>

                <div class="flex flex-col gap-1">
                  <NuxtLink
                    :to="friend.url"
                    target="_blank"
                    class="text-lg font-semibold text-highlighted hover:text-primary transition-colors"
                  >
                    {{ friend.name }}
                  </NuxtLink>

                  <div
                    v-if="techIcons[friend.tech]"
                    class="inline-flex items-center justify-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full bg-elevated/60"
                  >
                    <UIcon
                      :name="techIcons[friend.tech].icon"
                      class="size-3.5"
                      :style="{ color: techIcons[friend.tech].color }"
                    />
                    <span class="text-muted">{{ techIcons[friend.tech].label }}</span>
                  </div>
                </div>

                <p class="text-sm text-muted leading-relaxed">
                  {{ friend.bio }}
                </p>

                <UButton
                  :to="friend.url"
                  target="_blank"
                  variant="ghost"
                  color="neutral"
                  size="sm"
                  label="Kunjungi Blog"
                  trailing-icon="i-lucide-external-link"
                  class="mt-auto"
                />
              </div>
            </template>
          </UCard>
        </Motion>
      </div>
    </UPageSection>
  </UPage>
</template>
