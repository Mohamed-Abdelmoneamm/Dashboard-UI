<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import DashboardView from './views/DashboardView.vue'
import SettingsView from './views/SettingsView.vue'
import WorkspaceView from './views/WorkspaceView.vue'
import avatarImage from '../imgs/avatar.png'

const pages = {
  dashboard: { title: 'Dashboard', description: 'A clear view of your work, goals, and recent activity.', component: DashboardView },
  settings: { title: 'Settings', description: 'Make your workspace feel right for you.', component: SettingsView },
  profile: { title: 'Profile', description: 'Your profile and recent activity.', component: WorkspaceView },
  projects: { title: 'Projects', description: 'Keep every project moving in the right direction.', component: WorkspaceView },
  courses: { title: 'Courses', description: 'Build skills with focused, practical learning.', component: WorkspaceView },
  friends: { title: 'People', description: 'Stay connected with your learning community.', component: WorkspaceView },
  files: { title: 'Files', description: 'Find and organize your recent files.', component: WorkspaceView },
  plans: { title: 'Plans', description: 'Choose the workspace plan that fits your goals.', component: WorkspaceView },
}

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

const currentPage = document.body.dataset.page || 'dashboard'
const page = computed(() => pages[currentPage] || pages.dashboard)
const avatarSource = ref(localStorage.getItem('dashboard-profile-avatar') || avatarImage)
const searchQuery = ref('')
const searchInput = ref(null)
const mobileMenuOpen = ref(false)
const notificationsOpen = ref(false)
const unreadNotifications = ref(true)
const isDark = ref(localStorage.getItem('dashboard-theme') === 'dark')

watch(isDark, (enabled) => {
  document.documentElement.dataset.theme = enabled ? 'dark' : 'light'
  localStorage.setItem('dashboard-theme', enabled ? 'dark' : 'light')
}, { immediate: true })

function closeOverlays() {
  mobileMenuOpen.value = false
  notificationsOpen.value = false
}

function handleSearchShortcut(event) {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    searchInput.value?.focus()
  }
}

function handleAvatarUpdate(event) {
  avatarSource.value = event.detail || avatarImage
}

onMounted(() => {
  window.addEventListener('keydown', handleSearchShortcut)
  window.addEventListener('dashboard-avatar-updated', handleAvatarUpdate)
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleSearchShortcut)
  window.removeEventListener('dashboard-avatar-updated', handleAvatarUpdate)
})
</script>

<template>
  <div class="app-shell" @keydown.esc="closeOverlays">
    <button
      v-if="mobileMenuOpen"
      class="sidebar-backdrop"
      type="button"
      aria-label="Close navigation"
      @click="mobileMenuOpen = false"
    />

    <aside class="sidebar" :class="{ 'sidebar-open': mobileMenuOpen }">
      <a class="brand" href="index.html" aria-label="Min3m workspace home">
        <span class="brand-mark">M</span>
        <span>min3m<span class="brand-period">.</span></span>
      </a>
      <div class="workspace-switcher">
        <span class="workspace-avatar">M</span>
        <span class="workspace-copy"><strong>Personal space</strong><small>Free workspace</small></span>
        <i class="fa-solid fa-chevron-down" aria-hidden="true" />
      </div>
      <p class="nav-label">WORKSPACE</p>
      <nav class="main-nav" aria-label="Main navigation">
        <a
          v-for="item in navigation"
          :key="item.id"
          :href="item.href"
          class="nav-link"
          :class="{ 'nav-link-active': currentPage === item.id }"
          :aria-current="currentPage === item.id ? 'page' : undefined"
          @click="closeOverlays"
        >
          <i class="fa-solid" :class="item.icon" aria-hidden="true" />
          <span>{{ item.label }}</span>
          <span v-if="item.id === 'projects'" class="nav-count">8</span>
        </a>
      </nav>
      <div class="sidebar-bottom">
        <div class="upgrade-card">
          <span class="upgrade-icon"><i class="fa-solid fa-sparkles" aria-hidden="true" /></span>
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

    <div class="main-area">
      <header class="topbar">
        <button
          class="icon-button mobile-menu-button"
          type="button"
          :aria-expanded="mobileMenuOpen"
          aria-label="Open navigation"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <i class="fa-solid fa-bars" aria-hidden="true" />
        </button>
        <div class="breadcrumb"><span>Workspace</span><i class="fa-solid fa-chevron-right" aria-hidden="true" /><strong>{{ page.title }}</strong></div>
        <div class="topbar-actions">
          <label class="global-search">
            <i class="fa-solid fa-magnifying-glass" aria-hidden="true" />
            <input ref="searchInput" v-model="searchQuery" type="search" placeholder="Search anything..." aria-label="Search this page" />
            <kbd>⌘ K</kbd>
          </label>
          <button class="icon-button theme-button" type="button" :aria-label="isDark ? 'Use light theme' : 'Use dark theme'" @click="isDark = !isDark">
            <i class="fa-solid" :class="isDark ? 'fa-sun' : 'fa-moon'" aria-hidden="true" />
          </button>
          <div class="notification-wrap">
            <button class="icon-button notification-button" type="button" :aria-expanded="notificationsOpen" aria-label="Notifications" @click="notificationsOpen = !notificationsOpen">
              <i class="fa-regular fa-bell" aria-hidden="true" /><span v-if="unreadNotifications" class="notification-dot" />
            </button>
            <div v-if="notificationsOpen" class="notification-popover">
              <div class="popover-heading"><strong>Notifications</strong><span>{{ unreadNotifications ? '2 new' : 'All caught up' }}</span></div>
              <p><span class="activity-dot dot-blue" /> Your project review is due tomorrow.</p>
              <p><span class="activity-dot dot-violet" /> You completed a learning milestone.</p>
              <button type="button" @click="unreadNotifications = false; notificationsOpen = false">Mark all as read</button>
            </div>
          </div>
          <a class="topbar-profile" href="profile.html" aria-label="Open profile"><img :src="avatarSource" alt="" /></a>
        </div>
      </header>

      <main class="page-content">
        <div class="page-heading">
          <div><p class="eyebrow">YOUR WORKSPACE</p><h1>{{ page.title }}</h1><p>{{ page.description }}</p></div>
          <div class="heading-date"><i class="fa-regular fa-calendar" aria-hidden="true" /><span>{{ new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) }}</span></div>
        </div>
        <component :is="page.component" :page="currentPage" :query="searchQuery" />
      </main>
      <footer class="app-footer"><span>© {{ new Date().getFullYear() }} min3m workspace</span><span>Made for meaningful work <i class="fa-solid fa-heart" aria-hidden="true" /></span></footer>
    </div>
  </div>
</template>
