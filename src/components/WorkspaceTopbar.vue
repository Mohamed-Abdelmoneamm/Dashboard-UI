<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

defineProps({
  pageTitle: { type: String, required: true },
  avatarSource: { type: String, required: true },
  dark: { type: Boolean, default: false },
  modelValue: { type: String, default: '' },
  mobileMenuOpen: { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue', 'toggle-theme', 'toggle-menu'])
const searchInput = ref(null)
const notificationsOpen = ref(false)
const unreadNotifications = ref(true)

function focusSearch(event) {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    searchInput.value?.focus()
  }
}

onMounted(() => window.addEventListener('keydown', focusSearch))
onBeforeUnmount(() => window.removeEventListener('keydown', focusSearch))
</script>

<template>
  <header class="topbar">
    <button
      class="icon-button mobile-menu-button"
      type="button"
      :aria-expanded="mobileMenuOpen"
      :aria-label="mobileMenuOpen ? 'Close navigation' : 'Open navigation'"
      @click="emit('toggle-menu')"
    >
      <i class="fa-solid fa-bars" aria-hidden="true" />
    </button>
    <div class="breadcrumb"><span>Workspace</span><i class="fa-solid fa-chevron-right" aria-hidden="true" /><strong>{{ pageTitle }}</strong></div>
    <div class="flex items-center gap-[5px] min-[961px]:gap-3.5">
      <label class="global-search">
        <i class="fa-solid fa-magnifying-glass" aria-hidden="true" />
        <input
          ref="searchInput"
          :value="modelValue"
          type="search"
          placeholder="Search this page…"
          aria-label="Search this page"
          @input="emit('update:modelValue', $event.target.value)"
        />
        <kbd>⌘ K</kbd>
      </label>
      <button class="icon-button theme-button" type="button" :aria-label="dark ? 'Use light theme' : 'Use dark theme'" @click="emit('toggle-theme')">
        <i class="fa-solid" :class="dark ? 'fa-sun' : 'fa-moon'" aria-hidden="true" />
      </button>
      <div class="relative">
        <button class="icon-button notification-button" type="button" :aria-expanded="notificationsOpen" aria-label="Notifications" @click="notificationsOpen = !notificationsOpen">
          <i class="fa-regular fa-bell" aria-hidden="true" /><span v-if="unreadNotifications" class="notification-dot" />
        </button>
        <div v-if="notificationsOpen" class="notification-popover">
          <div class="mb-3 flex justify-between text-[13px]"><strong>Notifications</strong><span class="text-[11px] text-accent">{{ unreadNotifications ? '2 new' : 'All caught up' }}</span></div>
          <p><span class="activity-dot dot-blue" /> Your project review is due tomorrow.</p>
          <p><span class="activity-dot dot-violet" /> You completed a learning milestone.</p>
          <button type="button" @click="unreadNotifications = false; notificationsOpen = false">Mark all as read</button>
        </div>
      </div>
      <a class="topbar-profile" href="profile.html" aria-label="Open profile"><img :src="avatarSource" alt="" /></a>
    </div>
  </header>
</template>
