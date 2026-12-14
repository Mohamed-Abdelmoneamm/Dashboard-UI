<script setup>
defineProps({
  activePage: { type: String, required: true },
  avatarSource: { type: String, required: true },
  mobileOpen: { type: Boolean, default: false },
})

const emit = defineEmits(['close'])

const navigation = [
  { id: 'dashboard', label: 'Overview', href: 'index.html', icon: 'fa-chart-pie' },
  { id: 'projects', label: 'Projects', href: 'projects.html', icon: 'fa-diagram-project' },
  { id: 'courses', label: 'Courses', href: 'courses.html', icon: 'fa-graduation-cap' },
  { id: 'files', label: 'Files', href: 'files.html', icon: 'fa-folder-open' },
  { id: 'friends', label: 'People', href: 'friends.html', icon: 'fa-users' },
  { id: 'profile', label: 'Profile', href: 'profile.html', icon: 'fa-user' },
  { id: 'plans', label: 'Plans', href: 'plans.html', icon: 'fa-credit-card' },
  { id: 'settings', label: 'Settings', href: 'settings.html', icon: 'fa-gear' },
]
</script>

<template>
  <button
    v-if="mobileOpen"
    class="sidebar-backdrop"
    type="button"
    aria-label="Close navigation"
    @click="emit('close')"
  />
  <aside class="sidebar overflow-y-auto" :class="{ 'sidebar-open': mobileOpen }">
      <a class="brand" href="index.html" aria-label="Min3m workspace home">
        <span class="brand-mark">M</span>
        <span>min3m<span class="text-accent">.</span></span>
      </a>
      <div class="workspace-switcher">
        <span class="workspace-avatar">M</span>
        <span class="workspace-copy"><strong>Personal space</strong><small>Free workspace</small></span>
        <i class="fa-solid fa-chevron-down" aria-hidden="true" />
      </div>
      <p class="mx-2.5 mt-[30px] mb-[11px] text-[10px] font-bold tracking-[1.1px] text-muted">WORKSPACE</p>
      <nav class="grid gap-1" aria-label="Main navigation">
        <a
          v-for="item in navigation"
          :key="item.id"
          :href="item.href"
          class="nav-link"
          :class="{ 'nav-link-active': activePage === item.id }"
          :aria-current="activePage === item.id ? 'page' : undefined"
          @click="emit('close')"
        >
          <i class="fa-solid" :class="item.icon" aria-hidden="true" />
          <span>{{ item.label }}</span>
          <span v-if="item.id === 'projects'" class="nav-count">8</span>
        </a>
      </nav>
      <div class="mt-auto pt-4">
        <div class="upgrade-card">
          <span class="upgrade-icon"><i class="fa-solid fa-star" aria-hidden="true" /></span>
          <strong>Make room for more</strong>
          <p>Unlock more projects and keep your momentum going.</p>
          <a href="plans.html">Explore plans <i class="fa-solid fa-arrow-right" aria-hidden="true" /></a>
        </div>
        <a class="sidebar-user" href="profile.html">
          <img :src="avatarSource" alt="" />
          <span><strong>Mohamed</strong><small>Personal account</small></span>
          <i class="fa-solid fa-ellipsis" aria-hidden="true" />
        </a>
      </div>
  </aside>
</template>
