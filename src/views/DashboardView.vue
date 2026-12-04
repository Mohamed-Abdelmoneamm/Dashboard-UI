<script setup>
import { computed, onMounted, ref } from 'vue'

const props = defineProps({ query: { type: String, default: '' } })

const metrics = [
  { label: 'Total projects', value: '24', change: '+12.8%', icon: 'fa-diagram-project', tone: 'metric-violet' },
  { label: 'Hours focused', value: '128.5', change: '+8.2%', icon: 'fa-clock', tone: 'metric-blue' },
  { label: 'Tasks completed', value: '86', change: '+16.4%', icon: 'fa-circle-check', tone: 'metric-green' },
  { label: 'Monthly earnings', value: '$8,540', change: '+5.6%', icon: 'fa-arrow-trend-up', tone: 'metric-orange' },
]

const projects = [
  { name: 'Brand refresh', category: 'Design system', due: 'Today', progress: 76, color: 'violet', initials: 'BR' },
  { name: 'Product launch', category: 'Marketing', due: 'Jun 18', progress: 48, color: 'blue', initials: 'PL' },
  { name: 'Client portal', category: 'Development', due: 'Jun 24', progress: 31, color: 'green', initials: 'CP' },
]

const visibleProjects = computed(() => projects.filter((project) => `${project.name} ${project.category}`.toLowerCase().includes(props.query.toLowerCase())))
const tasks = ref([
  { id: 1, title: 'Review the new dashboard concept', time: '10:30 AM', done: true },
  { id: 2, title: 'Send the project update to Sarah', time: '12:00 PM', done: false },
  { id: 3, title: 'Finish the client portal wireframes', time: '2:30 PM', done: false },
  { id: 4, title: 'Plan next week’s priorities', time: '4:00 PM', done: false },
])
const draftTitle = ref('')
const draftBody = ref('')
const draftMessage = ref('')
const completedTasks = computed(() => tasks.value.filter((task) => task.done).length)

onMounted(() => {
  const savedDraft = JSON.parse(localStorage.getItem('dashboard-quick-draft') || 'null')
  if (savedDraft) {
    draftTitle.value = savedDraft.title || ''
    draftBody.value = savedDraft.body || ''
  }
  const savedTasks = JSON.parse(localStorage.getItem('dashboard-tasks') || 'null')
  if (savedTasks) tasks.value = savedTasks
})

function saveDraft() {
  if (!draftTitle.value.trim() && !draftBody.value.trim()) {
    draftMessage.value = 'Add a title or a note before saving.'
    return
  }
  localStorage.setItem('dashboard-quick-draft', JSON.stringify({ title: draftTitle.value, body: draftBody.value }))
  draftMessage.value = 'Draft saved to this browser.'
}

function saveTasks() {
  localStorage.setItem('dashboard-tasks', JSON.stringify(tasks.value))
}
</script>

<template>
  <div class="dashboard-view">
    <section class="metric-grid" aria-label="Workspace summary">
      <article v-for="metric in metrics" :key="metric.label" class="metric-card panel">
        <div class="metric-top"><span class="metric-icon" :class="metric.tone"><i class="fa-solid" :class="metric.icon" aria-hidden="true" /></span><span class="metric-change"><i class="fa-solid fa-arrow-up" aria-hidden="true" /> {{ metric.change }}</span></div>
        <p>{{ metric.label }}</p><strong>{{ metric.value }}</strong><span class="metric-footnote">Compared with last month</span>
      </article>
    </section>

    <section class="dashboard-main-grid">
      <article class="panel focus-panel">
        <div class="panel-heading"><div><h2>Productivity overview</h2><p>Your focus time is trending up this month.</p></div><button class="select-button" type="button">Last 7 days <i class="fa-solid fa-chevron-down" aria-hidden="true" /></button></div>
        <div class="chart-summary"><strong>32h 40m</strong><span class="pill pill-success">+14.2%</span><span class="muted">vs. previous week</span></div>
        <div class="chart-area">
          <div class="chart-y-labels"><span>40h</span><span>30h</span><span>20h</span><span>10h</span><span>0h</span></div>
          <svg class="focus-chart" viewBox="0 0 700 190" role="img" aria-label="Focus time rises from Monday through Friday, then eases over the weekend">
            <defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#716bff" stop-opacity=".2" /><stop offset="100%" stop-color="#716bff" stop-opacity="0" /></linearGradient></defs>
            <path class="chart-gridline" d="M0 15H700 M0 55H700 M0 95H700 M0 135H700 M0 175H700" />
            <path class="chart-fill" d="M8 142 C52 127 61 132 105 115 S166 118 204 98 S267 104 305 74 S371 84 408 61 S471 78 509 53 S574 65 610 40 S669 49 692 24 L692 180 L8 180Z" />
            <path class="chart-line" d="M8 142 C52 127 61 132 105 115 S166 118 204 98 S267 104 305 74 S371 84 408 61 S471 78 509 53 S574 65 610 40 S669 49 692 24" />
            <circle cx="509" cy="53" r="5" /><circle class="chart-point-muted" cx="692" cy="24" r="5" />
          </svg>
        </div>
        <div class="chart-x-labels"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
      </article>

      <article class="panel goal-panel">
        <div class="panel-heading"><div><h2>Weekly focus goal</h2><p>Small steps add up.</p></div><span class="goal-icon"><i class="fa-solid fa-bullseye" aria-hidden="true" /></span></div>
        <div class="goal-ring" role="img" aria-label="82 percent of weekly focus goal completed"><div><strong>82%</strong><span>of your goal</span></div></div>
        <p class="goal-caption"><strong>32.8 hours</strong> focused this week</p>
        <div class="goal-meta"><span>Goal: 40 hours</span><span>7.2h to go</span></div>
        <progress class="progress-track progress-violet" value="82" max="100" aria-label="Weekly focus goal progress">82%</progress>
        <a class="text-link goal-link" href="projects.html">View your projects <i class="fa-solid fa-arrow-right" aria-hidden="true" /></a>
      </article>
    </section>

    <section class="dashboard-bottom-grid">
      <article class="panel projects-panel">
        <div class="panel-heading"><div><h2>Active projects</h2><p>Keep an eye on what’s moving.</p></div><a class="text-link" href="projects.html">View all <i class="fa-solid fa-arrow-right" aria-hidden="true" /></a></div>
        <div v-if="visibleProjects.length" class="project-list">
          <div v-for="project in visibleProjects" :key="project.name" class="project-row">
            <span class="project-avatar" :class="`avatar-${project.color}`">{{ project.initials }}</span>
            <div class="project-info"><strong>{{ project.name }}</strong><span>{{ project.category }}</span></div>
            <div class="project-progress"><div><span>{{ project.progress }}%</span><span class="muted">{{ project.due }}</span></div><progress class="progress-track" :class="`progress-${project.color}`" :value="project.progress" max="100">{{ project.progress }}%</progress></div>
          </div>
        </div>
        <div v-else class="empty-state">No projects match your search.</div>
      </article>

      <article class="panel draft-panel">
        <div class="panel-heading"><div><h2>Quick draft</h2><p>Capture a thought before it gets away.</p></div><span class="draft-icon"><i class="fa-regular fa-pen-to-square" aria-hidden="true" /></span></div>
        <form class="draft-form" @submit.prevent="saveDraft">
          <label class="field-label" for="draft-title">Title<input id="draft-title" v-model="draftTitle" class="form-control" maxlength="80" placeholder="A new idea..." /></label>
          <label class="field-label" for="draft-body">Your note<textarea id="draft-body" v-model="draftBody" class="form-control draft-textarea" maxlength="500" placeholder="Write a quick note" /></label>
          <div class="draft-footer"><span role="status">{{ draftMessage }}</span><button class="primary-button" type="submit"><i class="fa-solid fa-check" aria-hidden="true" /> Save draft</button></div>
        </form>
      </article>

      <article class="panel tasks-panel">
        <div class="panel-heading"><div><h2>Today’s tasks</h2><p>{{ completedTasks }} of {{ tasks.length }} completed</p></div><a class="text-link" href="projects.html">Open board <i class="fa-solid fa-arrow-right" aria-hidden="true" /></a></div>
        <div class="task-list">
          <label v-for="task in tasks" :key="task.id" class="task-row" :class="{ 'task-done': task.done }"><input v-model="task.done" type="checkbox" @change="saveTasks" /><span class="task-check" /><span class="task-copy"><strong>{{ task.title }}</strong><small>{{ task.time }}</small></span><i class="fa-solid fa-ellipsis" aria-hidden="true" /></label>
        </div>
      </article>
    </section>
  </div>
</template>

<style scoped>
.dashboard-view { display: grid; gap: 18px; }
.metric-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; }
.metric-card { padding: 17px; }
.metric-top { display: flex; align-items: center; justify-content: space-between; }
.metric-icon { display: grid; width: 34px; height: 34px; place-items: center; border-radius: 10px; font-size: 13px; }
.metric-violet { background: var(--accent-soft); color: var(--accent); }
.metric-blue { background: #eaf2ff; color: #4a78d1; }
.metric-green { background: var(--green-soft); color: var(--green); }
.metric-orange { background: var(--orange-soft); color: var(--orange); }
.metric-change { color: var(--green); font-size: 10px; font-weight: 700; }
.metric-change i { font-size: 9px; }
.metric-card > p { margin: 15px 0 4px; color: var(--muted); font-size: 11px; }
.metric-card > strong { display: block; font: 800 23px Manrope, sans-serif; letter-spacing: -.8px; }
.metric-footnote { display: block; margin-top: 6px; color: var(--muted); font-size: 9px; }
.dashboard-main-grid { display: grid; grid-template-columns: minmax(0, 1.8fr) minmax(250px, .9fr); gap: 16px; }
.select-button { min-height: 31px; padding: 0 9px; border: 1px solid var(--line); border-radius: 7px; background: var(--surface); color: var(--muted); font-size: 10px; cursor: pointer; }
.select-button i { margin-left: 7px; font-size: 9px; }
.chart-summary { display: flex; align-items: center; gap: 10px; margin: 3px 0 8px; }
.chart-summary > strong { font: 800 23px Manrope, sans-serif; }
.chart-summary > .muted { font-size: 10px; }
.chart-area { display: grid; height: 165px; grid-template-columns: 34px 1fr; gap: 10px; }
.chart-y-labels { display: flex; flex-direction: column; justify-content: space-between; padding: 5px 0 2px; color: var(--muted); font-size: 9px; }
.focus-chart { width: 100%; height: 100%; overflow: visible; }
.chart-gridline { fill: none; stroke: var(--line); stroke-dasharray: 4 5; stroke-width: 1; }
.chart-fill { fill: url(#chartFill); }
.chart-line { fill: none; stroke: var(--accent); stroke-linecap: round; stroke-width: 3; }
.focus-chart circle { fill: var(--surface); stroke: var(--accent); stroke-width: 3; }
.focus-chart .chart-point-muted { fill: var(--accent); }
.chart-x-labels { display: flex; justify-content: space-between; margin: 7px 0 0 44px; color: var(--muted); font-size: 9px; }
.goal-icon, .draft-icon { display: grid; width: 33px; height: 33px; place-items: center; border-radius: 10px; background: var(--accent-soft); color: var(--accent); }
.goal-icon { background: var(--green-soft); color: var(--green); }
.goal-ring { display: grid; width: 146px; height: 146px; place-items: center; margin: 11px auto 9px; border-radius: 50%; background: conic-gradient(var(--green) 0 82%, var(--green-soft) 82% 100%); }
.goal-ring > div { display: grid; width: 119px; height: 119px; align-content: center; justify-items: center; border-radius: 50%; background: var(--surface); }
.goal-ring strong { font: 800 27px Manrope, sans-serif; }
.goal-ring span { margin-top: 4px; color: var(--muted); font-size: 10px; }
.goal-caption { margin: 0 0 16px; color: var(--muted); font-size: 10px; text-align: center; }
.goal-caption strong { color: var(--ink); }
.goal-meta { display: flex; justify-content: space-between; margin-bottom: 7px; color: var(--muted); font-size: 9px; }
.progress-track { display: block; width: 100%; height: 6px; overflow: hidden; border: 0; border-radius: 20px; background: var(--surface-soft); appearance: none; }
.progress-track::-webkit-progress-bar { border-radius: 20px; background: var(--surface-soft); }
.progress-track::-webkit-progress-value { border-radius: 20px; background: var(--accent); }
.progress-track::-moz-progress-bar { border-radius: 20px; background: var(--accent); }
.progress-green::-webkit-progress-value, .progress-green::-moz-progress-bar { background: #3ca88a; }
.progress-blue::-webkit-progress-value, .progress-blue::-moz-progress-bar { background: #5284dc; }
.goal-panel .progress-track::-webkit-progress-value, .goal-panel .progress-track::-moz-progress-bar { background: var(--green); }
.goal-link { display: block; margin-top: 17px; text-align: center; }
.goal-link i, .text-link i { margin-left: 4px; font-size: 9px; }
.dashboard-bottom-grid { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(260px, .9fr) minmax(260px, 1fr); gap: 16px; }
.project-list { display: grid; }
.project-row { display: flex; align-items: center; gap: 11px; padding: 12px 0; border-top: 1px solid var(--line); }
.project-avatar { display: grid; width: 34px; height: 34px; flex: 0 0 auto; place-items: center; border-radius: 10px; font-size: 9px; font-weight: 800; }
.avatar-violet { background: var(--accent-soft); color: var(--accent); }
.avatar-blue { background: #eaf2ff; color: #4a78d1; }
.avatar-green { background: var(--green-soft); color: var(--green); }
.project-info { display: grid; min-width: 88px; gap: 4px; }
.project-info strong { font-size: 10px; }
.project-info span { color: var(--muted); font-size: 9px; }
.project-progress { min-width: 80px; flex: 1; margin-left: auto; }
.project-progress > div { display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 9px; }
.draft-form { display: grid; gap: 11px; }
.draft-textarea { min-height: 74px; resize: vertical; }
.draft-footer { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.draft-footer [role='status'] { color: var(--green); font-size: 9px; }
.task-list { display: grid; }
.task-row { display: flex; align-items: center; gap: 10px; padding: 11px 0; border-top: 1px solid var(--line); cursor: pointer; }
.task-row input { position: absolute; width: 1px; height: 1px; opacity: 0; }
.task-check { display: grid; width: 17px; height: 17px; flex: 0 0 auto; place-items: center; border: 1px solid var(--line); border-radius: 5px; }
.task-row input:focus-visible + .task-check { outline: 2px solid var(--accent); outline-offset: 2px; }
.task-row input:checked + .task-check { border-color: var(--accent); background: var(--accent); }
.task-row input:checked + .task-check::after { content: '✓'; color: white; font-size: 11px; }
.task-copy { display: grid; min-width: 0; flex: 1; gap: 4px; }
.task-copy strong { overflow: hidden; font-size: 10px; font-weight: 600; text-overflow: ellipsis; white-space: nowrap; }
.task-copy small { color: var(--muted); font-size: 9px; }
.task-row > i { color: var(--muted); font-size: 12px; }
.task-done .task-copy strong { color: var(--muted); text-decoration: line-through; }

@media (max-width: 1150px) {
  .dashboard-bottom-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .tasks-panel { grid-column: 1 / -1; }
}
@media (max-width: 900px) {
  .metric-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .dashboard-main-grid { grid-template-columns: minmax(0, 1.4fr) minmax(230px, .8fr); }
}
@media (max-width: 650px) {
  .dashboard-main-grid, .dashboard-bottom-grid { grid-template-columns: 1fr; }
  .tasks-panel { grid-column: auto; }
  .metric-card { padding: 14px; }
  .metric-card > strong { font-size: 20px; }
  .panel { padding: 16px; }
}
</style>
