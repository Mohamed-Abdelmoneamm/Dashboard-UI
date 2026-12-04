<script setup>
import { computed, onMounted, ref } from 'vue'
import avatarImage from '../../imgs/avatar.png'

const props = defineProps({
  page: { type: String, required: true },
  query: { type: String, default: '' },
})

const projectFilter = ref('All projects')
const peopleFilter = ref('Everyone')
const projectModalOpen = ref(false)
const projectNotice = ref('')
const newProjectName = ref('')
const newProjectType = ref('Design')
const projects = ref([
  { id: 1, name: 'Brand refresh', type: 'Design', status: 'In progress', progress: 76, due: 'Jun 12', members: ['MA', 'SK', 'JL'], color: 'violet' },
  { id: 2, name: 'Product launch', type: 'Marketing', status: 'In progress', progress: 48, due: 'Jun 18', members: ['MA', 'SK'], color: 'blue' },
  { id: 3, name: 'Client portal', type: 'Development', status: 'In review', progress: 92, due: 'Jun 14', members: ['MA', 'JL', 'SK'], color: 'green' },
  { id: 4, name: 'Spring campaign', type: 'Marketing', status: 'Complete', progress: 100, due: 'Jun 05', members: ['SK', 'JL'], color: 'orange' },
])

const courses = ref([
  { id: 1, title: 'Design systems from scratch', instructor: 'Maya Chen', category: 'Design', lessons: 18, complete: 12, tone: 'course-violet', icon: 'fa-pen-ruler', bookmarked: false },
  { id: 2, title: 'Modern JavaScript patterns', instructor: 'Alex Morgan', category: 'Development', lessons: 24, complete: 8, tone: 'course-blue', icon: 'fa-code', bookmarked: false },
  { id: 3, title: 'Creative strategy essentials', instructor: 'Olivia Park', category: 'Business', lessons: 14, complete: 14, tone: 'course-orange', icon: 'fa-lightbulb', bookmarked: false },
  { id: 4, title: 'Product thinking for teams', instructor: 'Sam Rivera', category: 'Business', lessons: 20, complete: 5, tone: 'course-green', icon: 'fa-compass', bookmarked: false },
])
const courseCategory = ref('All')

const friends = ref([
  { id: 1, name: 'Sarah Kim', role: 'Product designer', location: 'New York', initials: 'SK', tone: 'person-coral', projects: 8, following: true },
  { id: 2, name: 'James Lee', role: 'Frontend developer', location: 'Toronto', initials: 'JL', tone: 'person-blue', projects: 12, following: false },
  { id: 3, name: 'Maya Chen', role: 'Brand strategist', location: 'London', initials: 'MC', tone: 'person-gold', projects: 6, following: true },
  { id: 4, name: 'Alex Morgan', role: 'Product manager', location: 'Austin', initials: 'AM', tone: 'person-green', projects: 9, following: false },
  { id: 5, name: 'Olivia Park', role: 'UX researcher', location: 'Seoul', initials: 'OP', tone: 'person-violet', projects: 5, following: true },
  { id: 6, name: 'Sam Rivera', role: 'Creative developer', location: 'Madrid', initials: 'SR', tone: 'person-sky', projects: 11, following: false },
])

const files = ref([
  { id: 1, name: 'Brand guidelines 2025.pdf', type: 'PDF', size: '4.2 MB', date: 'Today, 10:42 AM', initials: 'PDF', tone: 'file-red', createdAt: Date.now() },
  { id: 2, name: 'Homepage wireframes.fig', type: 'Design', size: '18.6 MB', date: 'Yesterday', initials: 'FIG', tone: 'file-violet', createdAt: Date.now() - 86400000 },
  { id: 3, name: 'Campaign assets.zip', type: 'Archive', size: '32.1 MB', date: 'Jun 08, 2025', initials: 'ZIP', tone: 'file-orange', createdAt: Date.now() - 345600000 },
  { id: 4, name: 'Q2 project budget.xlsx', type: 'Spreadsheet', size: '860 KB', date: 'Jun 07, 2025', initials: 'XLS', tone: 'file-green', createdAt: Date.now() - 432000000 },
])

const plans = [
  { id: 'Free', name: 'Free', monthlyPrice: 0, annualPrice: 0, caption: 'For a fresh start', features: ['3 active projects', '1 GB file storage', 'Basic analytics'] },
  { id: 'Basic', name: 'Basic', monthlyPrice: 12, annualPrice: 10, caption: 'For your next big idea', features: ['Unlimited projects', '25 GB file storage', 'Team collaboration', 'Priority support'], featured: true },
  { id: 'Premium', name: 'Premium', monthlyPrice: 29, annualPrice: 24.17, caption: 'For work without limits', features: ['Everything in Basic', 'Unlimited storage', 'Advanced insights', 'Custom workspace'] },
]

const activePlan = ref(localStorage.getItem('dashboard-plan') || 'Basic')
const billingPeriod = ref(localStorage.getItem('dashboard-billing-period') === 'yearly' ? 'yearly' : 'monthly')
const profile = ref({ name: 'Mohamed Abdelmoneam', role: 'Product designer & developer', email: 'mohamed@example.com', location: 'Cairo, Egypt', bio: 'I turn complex ideas into simple, useful digital experiences.', avatar: '' })
const profileEditing = ref(false)
const avatarInput = ref(null)
const avatarNotice = ref('')
const uploadInput = ref(null)
const fileNotice = ref('')
const fileSort = ref('recent')

const visibleProjects = computed(() => projects.value.filter((project) => {
  const matchesQuery = `${project.name} ${project.type} ${project.status}`.toLowerCase().includes(props.query.toLowerCase())
  const matchesStatus = projectFilter.value === 'Archived'
    ? project.archived
    : !project.archived && (projectFilter.value === 'All projects' || project.status === projectFilter.value)
  return matchesQuery && matchesStatus
}))
const visibleCourses = computed(() => courses.value.filter((course) => {
  const matchesQuery = `${course.title} ${course.instructor} ${course.category}`.toLowerCase().includes(props.query.toLowerCase())
  const matchesCategory = courseCategory.value === 'All' || courseCategory.value === 'Saved' || course.category === courseCategory.value
  const matchesBookmark = courseCategory.value !== 'Saved' || course.bookmarked
  return matchesQuery && matchesCategory && matchesBookmark
}))
const visibleFriends = computed(() => friends.value.filter((person) => {
  const matchesQuery = `${person.name} ${person.role} ${person.location}`.toLowerCase().includes(props.query.toLowerCase())
  return matchesQuery && (peopleFilter.value === 'Everyone' || person.following)
}))
const visibleFiles = computed(() => {
  const matchingFiles = files.value.filter((file) => `${file.name} ${file.type}`.toLowerCase().includes(props.query.toLowerCase()))
  return matchingFiles.sort((first, second) => {
    if (fileSort.value === 'name') return first.name.localeCompare(second.name)
    if (fileSort.value === 'size') return parseFileSize(second.size) - parseFileSize(first.size)
    return (second.createdAt || second.id) - (first.createdAt || first.id)
  })
})

onMounted(() => {
  const savedProjects = JSON.parse(localStorage.getItem('dashboard-projects') || 'null')
  if (savedProjects) projects.value = savedProjects
  const savedCourses = JSON.parse(localStorage.getItem('dashboard-courses') || 'null')
  if (savedCourses) courses.value = savedCourses
  const savedFiles = JSON.parse(localStorage.getItem('dashboard-files') || 'null')
  if (savedFiles) files.value = savedFiles
  const savedFriends = JSON.parse(localStorage.getItem('dashboard-friends') || 'null')
  if (savedFriends) friends.value = savedFriends
  const savedProfile = JSON.parse(localStorage.getItem('dashboard-profile') || 'null')
  if (savedProfile) profile.value = savedProfile
})

function saveProjects() {
  localStorage.setItem('dashboard-projects', JSON.stringify(projects.value))
}

function advanceProjectStatus(project) {
  if (project.archived) return
  const statuses = ['In progress', 'In review', 'Complete']
  project.status = statuses[(statuses.indexOf(project.status) + 1) % statuses.length]
  if (project.status === 'Complete') project.progress = 100
  saveProjects()
}

function toggleProjectArchive(project) {
  project.archived = !project.archived
  saveProjects()
  projectNotice.value = `${project.name} ${project.archived ? 'archived' : 'restored'}.`
}

function addProject() {
  const name = newProjectName.value.trim()
  if (!name) return
  projects.value.unshift({ id: Date.now(), name, type: newProjectType.value, status: 'In progress', progress: 0, due: 'Set a due date', members: ['MA'], color: 'violet' })
  saveProjects()
  newProjectName.value = ''
  projectModalOpen.value = false
  projectNotice.value = `${name} was added to your projects.`
}

function continueCourse(course) {
  if (course.complete < course.lessons) course.complete += 1
  localStorage.setItem('dashboard-courses', JSON.stringify(courses.value))
}

function toggleCourseBookmark(course) {
  course.bookmarked = !course.bookmarked
  localStorage.setItem('dashboard-courses', JSON.stringify(courses.value))
}

function toggleFollow(person) {
  person.following = !person.following
  localStorage.setItem('dashboard-friends', JSON.stringify(friends.value))
}

function handleUpload(event) {
  const selected = [...(event.target.files || [])]
  if (!selected.length) return
  selected.forEach((file) => {
    files.value.unshift({ id: Date.now() + Math.random(), name: file.name, type: file.name.split('.').pop()?.toUpperCase() || 'FILE', size: `${Math.max(1, Math.round(file.size / 1024))} KB`, date: 'Just now', initials: (file.name.split('.').pop() || 'FILE').slice(0, 3).toUpperCase(), tone: 'file-violet', createdAt: Date.now() })
  })
  localStorage.setItem('dashboard-files', JSON.stringify(files.value))
  fileNotice.value = `${selected.length} ${selected.length === 1 ? 'file' : 'files'} added to this browser.`
  event.target.value = ''
}

function removeFile(file) {
  if (!window.confirm(`Remove ${file.name} from this browser list?`)) return
  files.value = files.value.filter((entry) => entry.id !== file.id)
  localStorage.setItem('dashboard-files', JSON.stringify(files.value))
  fileNotice.value = `${file.name} was removed from the list.`
}

function parseFileSize(size) {
  const [amount, unit = 'KB'] = size.split(' ')
  const multiplier = unit === 'GB' ? 1073741824 : unit === 'MB' ? 1048576 : 1024
  return Number(amount) * multiplier
}

function selectPlan(planId) {
  activePlan.value = planId
  localStorage.setItem('dashboard-plan', planId)
}

function updateBillingPeriod(period) {
  billingPeriod.value = period
  localStorage.setItem('dashboard-billing-period', period)
}

function formatPlanPrice(plan) {
  return `$${(billingPeriod.value === 'yearly' ? plan.annualPrice : plan.monthlyPrice).toFixed(2)}`
}

function saveProfile() {
  localStorage.setItem('dashboard-profile', JSON.stringify(profile.value))
  profileEditing.value = false
}

function handleAvatarUpload(event) {
  const file = event.target.files?.[0]
  if (!file) return
  if (!file.type.startsWith('image/')) {
    avatarNotice.value = 'Choose an image file.'
    event.target.value = ''
    return
  }
  if (file.size > 2 * 1024 * 1024) {
    avatarNotice.value = 'Choose an image smaller than 2 MB.'
    event.target.value = ''
    return
  }
  const reader = new FileReader()
  reader.onload = () => {
    profile.value.avatar = String(reader.result)
    localStorage.setItem('dashboard-profile-avatar', profile.value.avatar)
    localStorage.setItem('dashboard-profile', JSON.stringify(profile.value))
    window.dispatchEvent(new CustomEvent('dashboard-avatar-updated', { detail: profile.value.avatar }))
    avatarNotice.value = 'Profile photo updated in this browser.'
  }
  reader.readAsDataURL(file)
  event.target.value = ''
}
</script>

<template>
  <div class="workspace-view">
    <template v-if="page === 'projects'">
      <section class="workspace-toolbar panel">
        <div class="toolbar-copy"><span class="toolbar-icon icon-violet"><i class="fa-solid fa-layer-group" aria-hidden="true" /></span><div><strong>Project portfolio</strong><p>Track the work you’re moving forward.</p></div></div>
        <div class="toolbar-actions"><label class="filter-label" for="project-filter">Filter by status</label><select id="project-filter" v-model="projectFilter" class="form-control filter-select"><option>All projects</option><option>In progress</option><option>In review</option><option>Complete</option><option>Archived</option></select><button class="primary-button" type="button" @click="projectModalOpen = true"><i class="fa-solid fa-plus" aria-hidden="true" /> New project</button></div>
      </section>
      <p v-if="projectNotice" class="inline-notice" role="status">{{ projectNotice }}</p>
      <section class="project-card-grid" aria-label="Projects">
        <article v-for="project in visibleProjects" :key="project.id" class="panel project-card">
          <div class="project-card-top"><span class="project-symbol" :class="`symbol-${project.color}`">{{ project.name.slice(0, 1) }}</span><button class="quiet-button card-more" type="button" :aria-label="project.archived ? `Restore ${project.name}` : `Archive ${project.name}`" @click="toggleProjectArchive(project)"><i class="fa-solid" :class="project.archived ? 'fa-box-open' : 'fa-box-archive'" aria-hidden="true" /></button></div>
          <div class="project-card-heading"><button class="pill project-status-button" :class="project.archived ? '' : project.status === 'Complete' ? 'pill-success' : project.status === 'In review' ? 'pill-warning' : 'pill-accent'" type="button" :disabled="project.archived" :aria-label="project.archived ? `${project.name} is archived` : `Change ${project.name} status from ${project.status}`" @click="advanceProjectStatus(project)">{{ project.archived ? 'Archived' : project.status }}</button><span class="project-kind">{{ project.type }}</span></div>
          <h2>{{ project.name }}</h2><p class="project-card-description">A focused space for planning, collaboration, and getting the details right.</p>
          <div class="project-card-progress"><div><strong>Progress</strong><span>{{ project.progress }}%</span></div><progress class="progress-track" :value="project.progress" max="100" :aria-label="`${project.name} progress`" /></div>
          <div class="project-card-footer"><div class="avatar-stack"><span v-for="member in project.members" :key="member">{{ member }}</span></div><span><i class="fa-regular fa-calendar" aria-hidden="true" /> {{ project.due }}</span></div>
        </article>
        <div v-if="!visibleProjects.length" class="panel empty-state">No projects match this filter.</div>
      </section>
      <div v-if="projectModalOpen" class="modal-backdrop" @click.self="projectModalOpen = false"><section class="modal-card" role="dialog" aria-modal="true" aria-labelledby="new-project-title"><button class="modal-close" type="button" aria-label="Close" @click="projectModalOpen = false"><i class="fa-solid fa-xmark" aria-hidden="true" /></button><p class="eyebrow">START SOMETHING NEW</p><h2 id="new-project-title">Create a project</h2><form class="modal-form" @submit.prevent="addProject"><label class="field-label" for="project-name">Project name<input id="project-name" v-model="newProjectName" class="form-control" required maxlength="70" placeholder="e.g. Website redesign" /></label><label class="field-label" for="project-type">Project type<select id="project-type" v-model="newProjectType" class="form-control"><option>Design</option><option>Development</option><option>Marketing</option><option>Research</option></select></label><button class="primary-button" type="submit">Create project</button></form></section></div>
    </template>

    <template v-else-if="page === 'courses'">
      <section class="course-summary-grid"><article class="panel course-summary"><span class="metric-icon metric-violet"><i class="fa-solid fa-book-open" aria-hidden="true" /></span><span><small>Courses in progress</small><strong>{{ courses.filter((course) => course.complete < course.lessons).length }}</strong></span></article><article class="panel course-summary"><span class="metric-icon metric-green"><i class="fa-solid fa-circle-check" aria-hidden="true" /></span><span><small>Courses completed</small><strong>{{ courses.filter((course) => course.complete === course.lessons).length }}</strong></span></article><article class="panel course-summary"><span class="metric-icon metric-orange"><i class="fa-solid fa-clock" aria-hidden="true" /></span><span><small>Learning streak</small><strong>6 days</strong></span></article></section>
      <div class="collection-toolbar"><div class="filter-chips" aria-label="Filter courses"><button v-for="category in ['All', 'Design', 'Development', 'Business', 'Saved']" :key="category" class="filter-chip" :class="{ 'filter-chip-active': courseCategory === category }" type="button" @click="courseCategory = category">{{ category }}</button></div><span class="muted collection-count">{{ visibleCourses.length }} courses</span></div>
      <section class="course-grid" aria-label="Courses"><article v-for="course in visibleCourses" :key="course.id" class="panel course-card"><div class="course-art" :class="course.tone"><span class="course-art-icon"><i class="fa-solid" :class="course.icon" aria-hidden="true" /></span><span class="course-art-label">{{ course.category }}</span><span class="course-art-orb" /></div><div class="course-content"><div class="course-instructor"><span class="course-instructor-copy"><span class="mini-avatar">{{ course.instructor.split(' ').map((part) => part[0]).join('') }}</span>{{ course.instructor }}</span><button class="course-bookmark" type="button" :aria-pressed="Boolean(course.bookmarked)" :aria-label="`${course.bookmarked ? 'Remove' : 'Save'} ${course.title} ${course.bookmarked ? 'from' : 'to'} bookmarks`" @click="toggleCourseBookmark(course)"><i class="fa-solid fa-bookmark" aria-hidden="true" /></button></div><h2>{{ course.title }}</h2><div class="course-progress-label"><span>{{ course.complete === course.lessons ? 'Completed' : `${course.complete} of ${course.lessons} lessons` }}</span><strong>{{ Math.round((course.complete / course.lessons) * 100) }}%</strong></div><progress class="progress-track" :value="course.complete" :max="course.lessons" :aria-label="`${course.title} completion`" /><button class="secondary-button course-action" type="button" :disabled="course.complete === course.lessons" @click="continueCourse(course)">{{ course.complete === course.lessons ? 'Course completed' : 'Continue learning' }}<i class="fa-solid fa-arrow-right" aria-hidden="true" /></button></div></article><div v-if="!visibleCourses.length" class="panel empty-state">No courses found. Try another search.</div></section>
    </template>

    <template v-else-if="page === 'friends'">
      <section class="people-summary panel"><div><span class="people-summary-icon"><i class="fa-solid fa-users" aria-hidden="true" /></span><div><strong>Good work grows together.</strong><p>Connect with people you’ve worked and learned with.</p></div></div><span class="pill pill-accent">{{ friends.length }} connections</span></section>
      <div class="collection-toolbar"><div class="filter-chips" aria-label="Filter people"><button v-for="filter in ['Everyone', 'Following']" :key="filter" class="filter-chip" :class="{ 'filter-chip-active': peopleFilter === filter }" type="button" @click="peopleFilter = filter">{{ filter }}</button></div><span class="muted collection-count">{{ visibleFriends.length }} people</span></div>
      <section class="people-grid" aria-label="People"><article v-for="person in visibleFriends" :key="person.id" class="panel person-card"><button class="quiet-button person-more" type="button" :aria-label="`More options for ${person.name}`"><i class="fa-solid fa-ellipsis" aria-hidden="true" /></button><span class="person-avatar" :class="person.tone">{{ person.initials }}</span><h2>{{ person.name }}</h2><p class="person-role">{{ person.role }}</p><p class="person-location"><i class="fa-solid fa-location-dot" aria-hidden="true" /> {{ person.location }}</p><div class="person-stats"><span><strong>{{ person.projects }}</strong> shared projects</span><span><i class="fa-regular fa-message" aria-hidden="true" /> Message</span></div><button class="secondary-button person-follow" type="button" :aria-pressed="person.following" @click="toggleFollow(person)"><i class="fa-solid" :class="person.following ? 'fa-check' : 'fa-plus'" aria-hidden="true" /> {{ person.following ? 'Following' : 'Connect' }}</button></article><div v-if="!visibleFriends.length" class="panel empty-state">No people match your search.</div></section>
    </template>

    <template v-else-if="page === 'files'">
      <section class="files-toolbar panel"><div><span class="metric-icon metric-violet"><i class="fa-solid fa-cloud-arrow-up" aria-hidden="true" /></span><div><strong>Your project files</strong><p>Files you add appear here in this browser.</p></div></div><div><input ref="uploadInput" class="visually-hidden" type="file" multiple aria-label="Choose files to upload" @change="handleUpload" /><button class="primary-button" type="button" @click="uploadInput?.click()"><i class="fa-solid fa-upload" aria-hidden="true" /> Upload files</button></div></section>
      <p v-if="fileNotice" class="inline-notice" role="status">{{ fileNotice }}</p>
      <section class="panel files-table-panel"><div class="panel-heading"><div><h2>Recent files</h2><p>{{ visibleFiles.length }} items · browser-only demo storage</p></div><label class="visually-hidden" for="file-sort">Sort files</label><select id="file-sort" v-model="fileSort" class="form-control files-sort"><option value="recent">Most recent</option><option value="name">Name A–Z</option><option value="size">Largest first</option></select></div><div class="table-scroll"><table class="files-table"><thead><tr><th scope="col">Name</th><th scope="col">Type</th><th scope="col">Size</th><th scope="col">Last modified</th><th scope="col"><span class="visually-hidden">Actions</span></th></tr></thead><tbody><tr v-for="file in visibleFiles" :key="file.id"><td><span class="file-name"><span class="file-badge" :class="file.tone">{{ file.initials }}</span><strong>{{ file.name }}</strong></span></td><td>{{ file.type }}</td><td>{{ file.size }}</td><td>{{ file.date }}</td><td><button class="quiet-button" type="button" :aria-label="`Remove ${file.name}`" @click="removeFile(file)"><i class="fa-solid fa-trash" aria-hidden="true" /></button></td></tr></tbody></table><div v-if="!visibleFiles.length" class="empty-state">No files match your search.</div></div></section>
    </template>

    <template v-else-if="page === 'plans'">
      <section class="plan-intro panel"><span class="plan-spark"><i class="fa-solid fa-sparkles" aria-hidden="true" /></span><div><strong>One plan for work that matters.</strong><p>Start small and move up whenever you’re ready.</p></div><span class="pill pill-success"><i class="fa-solid fa-shield-halved" aria-hidden="true" /> No hidden fees</span></section>
      <div class="billing-toggle" role="group" aria-label="Billing period"><button type="button" :class="{ 'billing-choice-active': billingPeriod === 'monthly' }" :aria-pressed="billingPeriod === 'monthly'" @click="updateBillingPeriod('monthly')">Monthly</button><button type="button" :class="{ 'billing-choice-active': billingPeriod === 'yearly' }" :aria-pressed="billingPeriod === 'yearly'" @click="updateBillingPeriod('yearly')">Yearly <span>2 months free</span></button></div>
      <section class="plan-grid" aria-label="Available plans"><article v-for="plan in plans" :key="plan.id" class="panel plan-card" :class="{ 'plan-featured': plan.featured }"><span v-if="plan.featured" class="popular-label">MOST POPULAR</span><p class="plan-name">{{ plan.name }}</p><p class="plan-caption">{{ plan.caption }}</p><p class="plan-price"><strong>{{ formatPlanPrice(plan) }}</strong><span>/ month</span></p><p v-if="billingPeriod === 'yearly' && plan.monthlyPrice" class="annual-note">Billed annually at ${{ (plan.annualPrice * 12).toFixed(2) }}</p><button class="plan-button" :class="activePlan === plan.id ? 'secondary-button' : 'primary-button'" type="button" @click="selectPlan(plan.id)">{{ activePlan === plan.id ? 'Current plan' : `Choose ${plan.name}` }}</button><div class="plan-divider" /><p class="plan-includes">What’s included</p><ul><li v-for="feature in plan.features" :key="feature"><i class="fa-solid fa-check" aria-hidden="true" />{{ feature }}</li></ul></article></section>
      <p class="plan-note"><i class="fa-regular fa-circle-question" aria-hidden="true" /> Plan selection is saved locally for this demo.</p>
    </template>

    <template v-else>
      <section class="profile-cover panel"><div class="profile-cover-pattern" /><div class="profile-overview"><div class="profile-avatar-shell"><img :src="profile.avatar || avatarImage" :alt="`${profile.name} profile photo`" /><input ref="avatarInput" class="visually-hidden" type="file" accept="image/*" aria-label="Choose a profile photo" @change="handleAvatarUpload" /><button class="avatar-upload-button" type="button" @click="avatarInput?.click()"><i class="fa-solid fa-camera" aria-hidden="true" /> Change photo</button></div><div><span class="pill pill-success"><span class="online-indicator" /> Available for projects</span><h2>{{ profile.name }}</h2><p>{{ profile.role }}</p><span class="avatar-notice" role="status">{{ avatarNotice }}</span></div><button class="secondary-button profile-edit-button" type="button" @click="profileEditing = !profileEditing"><i class="fa-solid fa-pen" aria-hidden="true" /> {{ profileEditing ? 'Cancel' : 'Edit profile' }}</button></div><div class="profile-bio">{{ profile.bio }}</div><div class="profile-facts"><span><i class="fa-regular fa-envelope" aria-hidden="true" /> {{ profile.email }}</span><span><i class="fa-solid fa-location-dot" aria-hidden="true" /> {{ profile.location }}</span><span><i class="fa-solid fa-briefcase" aria-hidden="true" /> 24 projects</span><span><i class="fa-regular fa-calendar" aria-hidden="true" /> Joined March 2022</span></div></section>
      <form v-if="profileEditing" class="panel profile-edit-form" @submit.prevent="saveProfile"><div class="panel-heading"><div><h2>Edit profile</h2><p>Changes are saved in this browser.</p></div></div><div class="profile-form-grid"><label class="field-label">Full name<input v-model="profile.name" class="form-control" required /></label><label class="field-label">Role<input v-model="profile.role" class="form-control" /></label><label class="field-label">Email<input v-model="profile.email" class="form-control" type="email" /></label><label class="field-label">Location<input v-model="profile.location" class="form-control" /></label><label class="field-label profile-bio-field">Bio<textarea v-model="profile.bio" class="form-control" maxlength="180" /></label></div><button class="primary-button" type="submit">Save profile</button></form>
      <section class="profile-bottom-grid"><article class="panel"><div class="panel-heading"><div><h2>My skills</h2><p>Things I enjoy working on.</p></div><button class="quiet-button" type="button" aria-label="Edit skills"><i class="fa-solid fa-pen" aria-hidden="true" /></button></div><div class="skill-list"><span>Product design</span><span>Prototyping</span><span>Vue.js</span><span>Design systems</span><span>Research</span><span>Accessibility</span></div></article><article class="panel"><div class="panel-heading"><div><h2>Recent activity</h2><p>Your latest workspace updates.</p></div><a class="text-link" href="index.html">See overview</a></div><div class="profile-activity"><p><span class="activity-dot dot-violet" /><span><strong>Updated the Brand refresh project</strong><small>Today · 10:42 AM</small></span></p><p><span class="activity-dot dot-green" /><span><strong>Completed Design systems from scratch</strong><small>Yesterday · 4:18 PM</small></span></p><p><span class="activity-dot dot-orange" /><span><strong>Joined the Product launch team</strong><small>Jun 8 · 11:05 AM</small></span></p></div></article></section>
    </template>
  </div>
</template>

<style scoped>
.workspace-view { display: grid; gap: 16px; }
.workspace-toolbar, .files-toolbar { display: flex; align-items: center; justify-content: space-between; gap: 18px; }
.toolbar-copy, .files-toolbar > div:first-child { display: flex; align-items: center; gap: 12px; }
.toolbar-copy > div, .files-toolbar > div:first-child > div { display: grid; gap: 4px; }
.toolbar-copy strong, .files-toolbar strong { font-size: 12px; }
.toolbar-copy p, .files-toolbar p { margin: 0; color: var(--muted); font-size: 10px; }
.toolbar-icon, .files-toolbar .metric-icon { display: grid; width: 39px; height: 39px; flex: 0 0 auto; place-items: center; border-radius: 11px; }
.icon-violet { background: var(--accent-soft); color: var(--accent); }
.toolbar-actions { display: flex; align-items: center; gap: 9px; }
.filter-label { color: var(--muted); font-size: 10px; }
.filter-select { width: 140px; min-height: 35px; }
.inline-notice { margin: 0; color: var(--green); font-size: 11px; }
.project-card-grid, .course-grid, .people-grid, .plan-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 15px; }
.project-card { padding: 18px; }
.project-card-top { display: flex; align-items: center; justify-content: space-between; }
.project-symbol { display: grid; width: 40px; height: 40px; place-items: center; border-radius: 12px; font: 800 15px Manrope, sans-serif; }
.symbol-violet { background: var(--accent-soft); color: var(--accent); }
.symbol-blue { background: #eaf2ff; color: #4a78d1; }
.symbol-green { background: var(--green-soft); color: var(--green); }
.symbol-orange { background: var(--orange-soft); color: var(--orange); }
.card-more { min-height: 30px; }
.project-status-button { border: 0; cursor: pointer; }
.project-status-button:disabled { cursor: default; }
.project-card-heading { display: flex; align-items: center; justify-content: space-between; margin-top: 18px; }
.project-kind { color: var(--muted); font-size: 10px; }
.project-card h2 { margin: 13px 0 6px; font: 700 16px Manrope, sans-serif; }
.project-card-description { min-height: 34px; margin: 0; color: var(--muted); font-size: 10px; line-height: 1.6; }
.project-card-progress { margin-top: 18px; }
.project-card-progress > div, .course-progress-label { display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 10px; }
.project-card-progress strong { font-weight: 600; }
.project-card-progress span { color: var(--muted); }
.project-card-footer { display: flex; align-items: center; justify-content: space-between; margin-top: 16px; padding-top: 13px; border-top: 1px solid var(--line); color: var(--muted); font-size: 9px; }
.project-card-footer i { margin-right: 4px; }
.avatar-stack { display: flex; padding-left: 3px; }
.avatar-stack span { display: grid; width: 24px; height: 24px; margin-left: -3px; place-items: center; border: 2px solid var(--surface); border-radius: 50%; background: var(--surface-soft); color: var(--muted); font-size: 7px; font-weight: 700; }
.modal-backdrop { position: fixed; z-index: 60; inset: 0; display: grid; place-items: center; padding: 18px; background: rgb(18 23 35 / 50%); }
.modal-card { position: relative; width: min(420px, 100%); padding: 25px; border: 1px solid var(--line); border-radius: 15px; background: var(--surface); box-shadow: var(--shadow); }
.modal-card h2 { margin: 0 0 18px; font: 800 20px Manrope, sans-serif; }
.modal-close { position: absolute; top: 14px; right: 14px; display: grid; width: 30px; height: 30px; place-items: center; border: 0; border-radius: 8px; background: var(--surface-soft); color: var(--muted); cursor: pointer; }
.modal-form { display: grid; gap: 13px; }
.course-summary-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
.course-summary { display: flex; align-items: center; gap: 13px; }
.course-summary > span:last-child { display: grid; gap: 4px; }
.course-summary small { color: var(--muted); font-size: 10px; }
.course-summary strong { font: 800 19px Manrope, sans-serif; }
.collection-toolbar { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.filter-chips { display: flex; flex-wrap: wrap; gap: 6px; }
.filter-chip { padding: 8px 12px; border: 1px solid var(--line); border-radius: 8px; background: var(--surface); color: var(--muted); font-size: 10px; cursor: pointer; }
.filter-chip-active { border-color: var(--accent); background: var(--accent-soft); color: var(--accent); font-weight: 700; }
.collection-count { font-size: 10px; }
.course-card { overflow: hidden; padding: 0; }
.course-art { position: relative; display: flex; height: 138px; align-items: flex-start; justify-content: space-between; overflow: hidden; padding: 18px; }
.course-violet { background: linear-gradient(135deg, #eeeaff, #dcd5ff); color: #6456c9; }
.course-blue { background: linear-gradient(135deg, #e1efff, #c9e2ff); color: #3f76b9; }
.course-orange { background: linear-gradient(135deg, #fff0dc, #ffd9af); color: #b87531; }
.course-green { background: linear-gradient(135deg, #e0f4eb, #c5ead9); color: #32876c; }
.course-art-icon { display: grid; width: 46px; height: 46px; place-items: center; border: 1px solid rgb(255 255 255 / 60%); border-radius: 14px; background: rgb(255 255 255 / 44%); font-size: 19px; }
.course-art-label { padding: 7px 9px; border-radius: 7px; background: rgb(255 255 255 / 58%); font-size: 9px; font-weight: 700; }
.course-art-orb { position: absolute; right: 58px; bottom: -41px; width: 105px; height: 105px; border: 1px solid rgb(255 255 255 / 40%); border-radius: 50%; }
.course-content { padding: 16px; }
.course-instructor { display: flex; align-items: center; justify-content: space-between; gap: 7px; margin: 0; color: var(--muted); font-size: 9px; }
.course-instructor-copy { display: flex; align-items: center; gap: 7px; }
.course-bookmark { display: grid; width: 26px; height: 26px; place-items: center; border: 0; border-radius: 7px; background: transparent; color: var(--muted); cursor: pointer; }
.course-bookmark:hover, .course-bookmark[aria-pressed='true'] { background: var(--accent-soft); color: var(--accent); }
.course-bookmark i { font-size: 10px; }
.mini-avatar { display: grid; width: 22px; height: 22px; place-items: center; border-radius: 50%; background: var(--surface-soft); color: var(--accent); font-size: 8px; font-weight: 700; }
.course-content h2 { min-height: 38px; margin: 12px 0 15px; font: 700 13px Manrope, sans-serif; line-height: 1.45; }
.course-progress-label { color: var(--muted); font-size: 9px; }
.course-progress-label strong { color: var(--ink); }
.course-action { width: 100%; margin-top: 15px; }
.course-action i { margin-left: auto; font-size: 9px; }
.course-action:disabled { cursor: default; opacity: .7; }
.people-summary { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.people-summary > div { display: flex; align-items: center; gap: 12px; }
.people-summary-icon { display: grid; width: 40px; height: 40px; place-items: center; border-radius: 11px; background: var(--accent-soft); color: var(--accent); }
.people-summary strong { font-size: 12px; }
.people-summary p { margin: 4px 0 0; color: var(--muted); font-size: 10px; }
.person-card { position: relative; display: grid; justify-items: center; padding: 22px 16px 16px; text-align: center; }
.person-more { position: absolute; top: 10px; right: 10px; min-height: 30px; }
.person-avatar { display: grid; width: 58px; height: 58px; place-items: center; border: 4px solid var(--surface-soft); border-radius: 50%; font: 800 15px Manrope, sans-serif; }
.person-coral { background: #ffebe6; color: #b66156; }
.person-blue { background: #e7f0ff; color: #4b75bd; }
.person-gold { background: #fff0d6; color: #a97830; }
.person-green { background: #e4f5eb; color: #398367; }
.person-violet { background: #eeeaff; color: #6a5ac7; }
.person-sky { background: #e4f6f8; color: #3c8990; }
.person-card h2 { margin: 12px 0 4px; font: 700 13px Manrope, sans-serif; }
.person-role, .person-location { margin: 0; color: var(--muted); font-size: 10px; }
.person-location { margin-top: 8px; }
.person-location i { margin-right: 4px; }
.person-stats { display: flex; width: 100%; justify-content: space-between; margin: 16px 0 13px; padding: 12px 0; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); color: var(--muted); font-size: 9px; }
.person-stats strong { color: var(--ink); }
.person-stats i { color: var(--accent); }
.person-follow { width: 100%; }
.files-toolbar .primary-button { white-space: nowrap; }
.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; clip-path: inset(50%); }
.files-table-panel { overflow: hidden; }
.files-sort { width: 150px; min-height: 34px; padding: 6px 9px; font-size: 10px; }
.table-scroll { overflow-x: auto; }
.files-table { width: 100%; border-collapse: collapse; text-align: left; white-space: nowrap; }
.files-table th { padding: 11px 9px; border-bottom: 1px solid var(--line); color: var(--muted); font-size: 9px; font-weight: 600; }
.files-table td { padding: 12px 9px; border-bottom: 1px solid var(--line); color: var(--muted); font-size: 10px; }
.files-table tr:last-child td { border-bottom: 0; }
.files-table td:first-child { color: var(--ink); }
.files-table td:last-child { width: 35px; }
.file-name { display: flex; align-items: center; gap: 10px; }
.file-name strong { font-weight: 600; }
.file-badge { display: grid; width: 33px; height: 36px; place-items: center; border-radius: 7px; font-size: 7px; font-weight: 800; }
.file-red { background: #ffeded; color: #c65d5d; }
.file-violet { background: var(--accent-soft); color: var(--accent); }
.file-orange { background: var(--orange-soft); color: var(--orange); }
.file-green { background: var(--green-soft); color: var(--green); }
.plan-intro { display: flex; align-items: center; gap: 13px; }
.plan-spark { display: grid; width: 40px; height: 40px; flex: 0 0 auto; place-items: center; border-radius: 12px; background: var(--accent-soft); color: var(--accent); }
.plan-intro > div { flex: 1; }
.plan-intro strong { font-size: 12px; }
.plan-intro p { margin: 4px 0 0; color: var(--muted); font-size: 10px; }
.billing-toggle { display: flex; width: max-content; gap: 4px; padding: 4px; border: 1px solid var(--line); border-radius: 9px; background: var(--surface); }
.billing-toggle button { min-height: 32px; padding: 0 10px; border: 0; border-radius: 6px; background: transparent; color: var(--muted); font-size: 9px; cursor: pointer; }
.billing-toggle button span { margin-left: 4px; color: var(--green); font-size: 8px; font-weight: 700; }
.billing-toggle .billing-choice-active { background: var(--accent-soft); color: var(--accent); font-weight: 700; }
.plan-grid { align-items: stretch; padding-top: 4px; }
.plan-card { position: relative; padding: 23px; }
.plan-featured { border-color: var(--accent); box-shadow: 0 8px 28px color-mix(in srgb, var(--accent) 12%, transparent); }
.popular-label { position: absolute; top: -1px; right: 17px; padding: 6px 9px; border-radius: 0 0 7px 7px; background: var(--accent); color: white; font-size: 8px; font-weight: 700; letter-spacing: .5px; }
.plan-name { margin: 5px 0 6px; font: 800 17px Manrope, sans-serif; }
.plan-caption { margin: 0; color: var(--muted); font-size: 10px; }
.plan-price { display: flex; align-items: baseline; gap: 6px; margin: 22px 0 17px; }
.plan-price strong { font: 800 30px Manrope, sans-serif; letter-spacing: -1px; }
.plan-price span { color: var(--muted); font-size: 10px; }
.annual-note { margin: -12px 0 14px; color: var(--muted); font-size: 9px; }
.plan-button { width: 100%; }
.plan-divider { height: 1px; margin: 19px 0 15px; background: var(--line); }
.plan-includes { margin: 0; color: var(--muted); font-size: 10px; font-weight: 600; }
.plan-card ul { display: grid; gap: 12px; margin: 14px 0 0; padding: 0; list-style: none; }
.plan-card li { display: flex; gap: 8px; color: var(--muted); font-size: 10px; }
.plan-card li i { color: var(--green); font-size: 10px; }
.plan-note { display: flex; justify-content: center; gap: 6px; margin: 0; color: var(--muted); font-size: 9px; }
.profile-cover { position: relative; overflow: hidden; padding: 0; }
.profile-cover-pattern { height: 100px; background: linear-gradient(110deg, #e4e1ff, #d9efff 55%, #e5f5ee); }
.profile-overview { position: relative; display: flex; align-items: flex-end; gap: 15px; padding: 0 22px; margin-top: -38px; }
.profile-avatar-shell { position: relative; flex: 0 0 auto; }
.profile-avatar-shell > img { width: 82px; height: 82px; border: 5px solid var(--surface); border-radius: 50%; object-fit: cover; }
.avatar-upload-button { position: absolute; right: -9px; bottom: -5px; padding: 5px 7px; border: 1px solid var(--line); border-radius: 7px; background: var(--surface); color: var(--muted); font-size: 8px; cursor: pointer; }
.avatar-upload-button:hover { color: var(--accent); }
.avatar-notice { display: block; min-height: 12px; margin-top: 4px; color: var(--muted); font-size: 8px; }
.profile-overview > div { flex: 1; padding-bottom: 5px; }
.profile-overview h2 { margin: 8px 0 3px; font: 800 20px Manrope, sans-serif; }
.profile-overview p { margin: 0; color: var(--muted); font-size: 10px; }
.profile-edit-button { margin-bottom: 6px; }
.profile-bio { margin: 14px 22px 13px; color: var(--muted); font-size: 11px; }
.profile-facts { display: flex; flex-wrap: wrap; gap: 12px 24px; padding: 13px 22px; border-top: 1px solid var(--line); color: var(--muted); font-size: 9px; }
.profile-facts i { margin-right: 5px; color: var(--accent); }
.online-indicator { width: 6px; height: 6px; border-radius: 50%; background: var(--green); }
.profile-edit-form { display: grid; gap: 15px; }
.profile-form-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 13px; }
.profile-bio-field { grid-column: 1 / -1; }
.profile-bio-field textarea { min-height: 70px; resize: vertical; }
.profile-bottom-grid { display: grid; grid-template-columns: .8fr 1.2fr; gap: 16px; }
.skill-list { display: flex; flex-wrap: wrap; gap: 8px; }
.skill-list span { padding: 7px 10px; border-radius: 7px; background: var(--surface-soft); color: var(--muted); font-size: 9px; }
.profile-activity { display: grid; }
.profile-activity > p { display: flex; gap: 9px; margin: 0; padding: 9px 0; border-top: 1px solid var(--line); }
.profile-activity > p > span:last-child { display: grid; gap: 4px; }
.profile-activity strong { font-size: 10px; font-weight: 600; }
.profile-activity small { color: var(--muted); font-size: 9px; }

@media (max-width: 1000px) {
  .project-card-grid, .course-grid, .people-grid, .plan-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 700px) {
  .workspace-toolbar, .files-toolbar { align-items: flex-start; flex-direction: column; }
  .toolbar-actions { width: 100%; flex-wrap: wrap; }
  .filter-label { display: none; }
  .filter-select { flex: 1; }
  .project-card-grid, .course-grid, .people-grid, .plan-grid, .course-summary-grid { grid-template-columns: 1fr; }
  .plan-intro { align-items: flex-start; flex-wrap: wrap; }
  .plan-intro > div { min-width: calc(100% - 60px); }
  .profile-overview { align-items: center; flex-wrap: wrap; padding: 0 16px; }
  .profile-avatar-shell > img { width: 68px; height: 68px; }
  .profile-overview > div { min-width: calc(100% - 100px); }
  .profile-edit-button { margin-left: auto; }
  .profile-bio { margin-right: 16px; margin-left: 16px; }
  .profile-facts { padding-right: 16px; padding-left: 16px; }
  .profile-form-grid, .profile-bottom-grid { grid-template-columns: 1fr; }
  .profile-bio-field { grid-column: auto; }
}
</style>
