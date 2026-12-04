<script setup>
import { onMounted, reactive, ref, watch } from 'vue'

const savedMessage = ref('Changes save automatically in this browser.')
const defaultSettings = {
  profileDiscoverable: true,
  emailNotifications: true,
  taskReminders: true,
  productUpdates: false,
  twoFactor: true,
  backupFrequency: 'Weekly',
  weekStartsOn: 'Monday',
}
const settings = reactive({ ...defaultSettings })

onMounted(() => {
  const savedSettings = JSON.parse(localStorage.getItem('dashboard-settings') || 'null')
  if (savedSettings) Object.assign(settings, savedSettings)
})

watch(settings, (value) => {
  localStorage.setItem('dashboard-settings', JSON.stringify(value))
  savedMessage.value = 'Settings saved.'
}, { deep: true })

function exportSettings() {
  const file = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), settings }, null, 2)], { type: 'application/json' })
  const downloadUrl = URL.createObjectURL(file)
  const downloadLink = document.createElement('a')
  downloadLink.href = downloadUrl
  downloadLink.download = 'min3m-settings.json'
  downloadLink.click()
  URL.revokeObjectURL(downloadUrl)
  savedMessage.value = 'Settings exported.'
}

function resetSettings() {
  if (!window.confirm('Reset workspace preferences to their defaults?')) return
  Object.assign(settings, defaultSettings)
  savedMessage.value = 'Preferences reset to defaults.'
}
</script>

<template>
  <div class="settings-view">
    <div class="settings-layout">
      <nav class="settings-nav panel" aria-label="Settings sections">
        <a href="#preferences" class="settings-nav-link settings-nav-active"><i class="fa-solid fa-sliders" aria-hidden="true" /> Preferences</a>
        <a href="#notifications" class="settings-nav-link"><i class="fa-regular fa-bell" aria-hidden="true" /> Notifications</a>
        <a href="#security" class="settings-nav-link"><i class="fa-solid fa-shield-halved" aria-hidden="true" /> Security</a>
        <a href="#data" class="settings-nav-link"><i class="fa-solid fa-hard-drive" aria-hidden="true" /> Data & backup</a>
      </nav>

      <div class="settings-sections">
        <section id="preferences" class="panel settings-panel">
          <div class="panel-heading"><div><h2>Workspace preferences</h2><p>Set up your personal workspace defaults.</p></div><span class="settings-section-icon icon-violet"><i class="fa-solid fa-sliders" aria-hidden="true" /></span></div>
          <label class="setting-row"><span><strong>Discoverable profile</strong><small>Let people in your workspace find your profile.</small></span><span class="toggle-control"><input v-model="settings.profileDiscoverable" type="checkbox" aria-label="Discoverable profile" /><span /></span></label>
          <div class="setting-row setting-select-row"><span><strong>Week starts on</strong><small>Choose how weekly views organize your schedule.</small></span><select v-model="settings.weekStartsOn" class="form-control language-select" aria-label="First day of the week"><option>Monday</option><option>Sunday</option></select></div>
        </section>

        <section id="notifications" class="panel settings-panel">
          <div class="panel-heading"><div><h2>Notifications</h2><p>Decide which updates deserve your attention.</p></div><span class="settings-section-icon icon-blue"><i class="fa-regular fa-bell" aria-hidden="true" /></span></div>
          <label class="setting-row"><span><strong>Email notifications</strong><small>Receive important workspace updates by email.</small></span><span class="toggle-control"><input v-model="settings.emailNotifications" type="checkbox" aria-label="Email notifications" /><span /></span></label>
          <label class="setting-row"><span><strong>Task reminders</strong><small>Get a reminder when a due date is coming up.</small></span><span class="toggle-control"><input v-model="settings.taskReminders" type="checkbox" aria-label="Task reminders" /><span /></span></label>
          <label class="setting-row"><span><strong>Product news</strong><small>Occasional notes about new workspace features.</small></span><span class="toggle-control"><input v-model="settings.productUpdates" type="checkbox" aria-label="Product news" /><span /></span></label>
        </section>

        <section id="security" class="panel settings-panel">
          <div class="panel-heading"><div><h2>Security</h2><p>Keep your account protected.</p></div><span class="settings-section-icon icon-green"><i class="fa-solid fa-shield-halved" aria-hidden="true" /></span></div>
          <div class="setting-row"><span><strong>Two-factor authentication</strong><small>Add a second step when signing in.</small></span><span class="security-status"><i class="fa-solid fa-circle-check" aria-hidden="true" /> Protected</span></div>
          <label class="setting-row"><span><strong>Enable two-factor authentication</strong><small>This demo stores the setting locally and does not change account security.</small></span><span class="toggle-control"><input v-model="settings.twoFactor" type="checkbox" aria-label="Enable two-factor authentication" /><span /></span></label>
          <button class="secondary-button security-button" type="button">Review active sessions <i class="fa-solid fa-arrow-right" aria-hidden="true" /></button>
        </section>

        <section id="data" class="panel settings-panel">
          <div class="panel-heading"><div><h2>Data & backup</h2><p>Choose how often you want a workspace reminder.</p></div><span class="settings-section-icon icon-orange"><i class="fa-solid fa-hard-drive" aria-hidden="true" /></span></div>
          <div class="setting-row setting-select-row"><span><strong>Backup reminder</strong><small>Pick a reminder cadence for your work.</small></span><select v-model="settings.backupFrequency" class="form-control language-select" aria-label="Backup reminder frequency"><option>Daily</option><option>Weekly</option><option>Monthly</option><option>Off</option></select></div>
          <div class="backup-note"><i class="fa-solid fa-circle-info" aria-hidden="true" /><span>This workspace demo stores preferences and drafts in your browser. It does not upload account data.</span></div>
          <div class="settings-data-actions"><button class="secondary-button" type="button" @click="exportSettings"><i class="fa-solid fa-download" aria-hidden="true" /> Export preferences</button><button class="quiet-button" type="button" @click="resetSettings">Reset to defaults</button></div>
        </section>
      </div>
    </div>
    <p class="settings-save-status" role="status"><i class="fa-solid fa-circle-check" aria-hidden="true" /> {{ savedMessage }}</p>
  </div>
</template>

<style scoped>
.settings-view { display: grid; gap: 12px; }
.settings-layout { display: grid; grid-template-columns: 190px minmax(0, 1fr); align-items: start; gap: 16px; }
.settings-nav { position: sticky; top: 88px; display: grid; gap: 4px; padding: 10px; }
.settings-nav-link { display: flex; align-items: center; gap: 9px; min-height: 38px; padding: 0 10px; border-radius: 7px; color: var(--muted); font-size: 10px; font-weight: 600; }
.settings-nav-link i { width: 14px; text-align: center; }
.settings-nav-link:hover { background: var(--surface-soft); color: var(--ink); }
.settings-nav-active { background: var(--accent-soft); color: var(--accent); }
.settings-sections { display: grid; gap: 15px; }
.settings-panel { scroll-margin-top: 88px; }
.settings-section-icon { display: grid; width: 34px; height: 34px; flex: 0 0 auto; place-items: center; border-radius: 10px; }
.icon-blue { background: #eaf2ff; color: #4a78d1; }
.icon-green { background: var(--green-soft); color: var(--green); }
.icon-orange { background: var(--orange-soft); color: var(--orange); }
.setting-row { display: flex; min-height: 59px; align-items: center; justify-content: space-between; gap: 16px; padding: 11px 0; border-top: 1px solid var(--line); cursor: pointer; }
.setting-row > span:first-child { display: grid; gap: 4px; }
.setting-row strong { font-size: 10px; font-weight: 600; }
.setting-row small { color: var(--muted); font-size: 9px; line-height: 1.5; }
.toggle-control { position: relative; display: inline-flex; width: 36px; height: 21px; flex: 0 0 auto; }
.toggle-control input { position: absolute; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.toggle-control > span { width: 100%; height: 100%; border-radius: 20px; background: var(--line); transition: background .18s; }
.toggle-control > span::after { position: absolute; top: 3px; left: 3px; width: 15px; height: 15px; border-radius: 50%; background: white; box-shadow: 0 1px 3px rgb(15 20 30 / 20%); content: ''; transition: transform .18s; }
.toggle-control input:checked + span { background: var(--accent); }
.toggle-control input:checked + span::after { transform: translateX(15px); }
.toggle-control input:focus-visible + span { outline: 2px solid var(--accent); outline-offset: 2px; }
.language-select { width: 135px; min-height: 34px; padding: 6px 9px; font-size: 10px; }
.setting-select-row { cursor: default; }
.security-status { color: var(--green); font-size: 9px; font-weight: 700; white-space: nowrap; }
.security-status i { margin-right: 3px; }
.security-button { margin-top: 12px; }
.security-button i { margin-left: 6px; font-size: 9px; }
.backup-note { display: flex; gap: 8px; margin-top: 11px; padding: 11px; border-radius: 8px; background: var(--surface-soft); color: var(--muted); font-size: 9px; line-height: 1.6; }
.backup-note i { margin-top: 2px; color: var(--accent); }
.settings-data-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
.settings-save-status { margin: 0; color: var(--muted); font-size: 9px; }
.settings-save-status i { margin-right: 4px; color: var(--green); }

@media (max-width: 760px) {
  .settings-layout { grid-template-columns: 1fr; }
  .settings-nav { position: static; display: flex; overflow-x: auto; }
  .settings-nav-link { flex: 0 0 auto; }
}
</style>
