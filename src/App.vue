<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import WorkspaceSidebar from './components/WorkspaceSidebar.vue'
import WorkspaceTopbar from './components/WorkspaceTopbar.vue'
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

const currentPage = document.body.dataset.page || 'dashboard'
const page = computed(() => pages[currentPage] || pages.dashboard)
const avatarSource = ref(localStorage.getItem('dashboard-profile-avatar') || avatarImage)
const searchQuery = ref('')
const mobileMenuOpen = ref(false)
const isDark = ref(localStorage.getItem('dashboard-theme') === 'dark')

watch(isDark, (enabled) => {
  document.documentElement.dataset.theme = enabled ? 'dark' : 'light'
  localStorage.setItem('dashboard-theme', enabled ? 'dark' : 'light')
}, { immediate: true })

function closeOverlays() {
  mobileMenuOpen.value = false
}

function handleAvatarUpdate(event) {
  avatarSource.value = event.detail || avatarImage
}

onMounted(() => window.addEventListener('dashboard-avatar-updated', handleAvatarUpdate))
onBeforeUnmount(() => window.removeEventListener('dashboard-avatar-updated', handleAvatarUpdate))
</script>

<template>
  <div class="min-h-screen" @keydown.esc="closeOverlays">
    <WorkspaceSidebar
      :active-page="currentPage"
      :avatar-source="avatarSource"
      :mobile-open="mobileMenuOpen"
      @close="closeOverlays"
    />

    <div class="min-h-screen min-[961px]:ml-[248px]">
      <WorkspaceTopbar
        v-model="searchQuery"
        :page-title="page.title"
        :avatar-source="avatarSource"
        :dark="isDark"
        :mobile-menu-open="mobileMenuOpen"
        @toggle-theme="isDark = !isDark"
        @toggle-menu="mobileMenuOpen = !mobileMenuOpen"
      />

      <main class="mx-auto w-full max-w-[1440px] px-4 pt-6 pb-[30px] min-[961px]:p-7 min-[1101px]:px-[42px] min-[1101px]:pt-8 min-[1101px]:pb-[42px]">
        <div class="page-heading mb-5 flex items-end justify-between gap-5 min-[961px]:mb-[27px]">
          <div>
            <p class="m-0 mb-1.5 text-[9px] font-bold tracking-[1.3px] text-accent">YOUR WORKSPACE</p>
            <h1>{{ page.title }}</h1>
            <p>{{ page.description }}</p>
          </div>
          <div class="hidden items-center gap-2 rounded-lg border border-solid border-line bg-surface px-3 py-[9px] text-[11px] text-muted min-[961px]:flex">
            <i class="fa-regular fa-calendar text-accent" aria-hidden="true" />
            <span>{{ new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) }}</span>
          </div>
        </div>
        <component :is="page.component" :page="currentPage" :query="searchQuery" />
      </main>

      <footer class="flex justify-between gap-3 border-0 border-t border-solid border-line p-4 text-[9px] text-muted min-[961px]:px-7 min-[961px]:py-[18px] min-[961px]:text-[10px] min-[1101px]:px-[42px]">
        <span>© {{ new Date().getFullYear() }} min3m workspace</span>
        <span>Made for meaningful work <i class="fa-solid fa-heart ml-1 text-danger" aria-hidden="true" /></span>
      </footer>
    </div>
  </div>
</template>
