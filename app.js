const search = document.querySelector('input')
const category = document.querySelector('select')
const more = document.querySelector('#more')
const list = document.querySelector('#list')
let limit = 8
for (const field of new Set(projects.map(project => project.category))) {
  category.add(new Option(field, field))
}
function render() {
  const term = search.value.trim().toLowerCase()
  const matches = projects.filter(project =>
    (!category.value || category.value === project.category) &&
    Object.values(project).join(' ').toLowerCase().includes(term))
  list.replaceChildren()
  for (const project of matches.slice(0, limit)) {
    const link = document.createElement('a')
    link.href = project.url
    link.className = 'row'
    for (const [tag, text] of [['small', project.category], ['span', project.title], ['p', project.description], ['ins', '↗']]) {
      const element = document.createElement(tag)
      element.textContent = text
      link.append(element)
    }
    list.append(link)
  }
  if (!matches.length) list.textContent = 'No matches. Try a different term or choose All fields.'
  document.querySelector('output').textContent = list.childElementCount + ' of ' + matches.length
  more.hidden = matches.length <= limit
}
function resetResults() {
  limit = 8
  render()
}
search.addEventListener('input', resetResults)
category.addEventListener('change', resetResults)
more.addEventListener('click', () => {
  const next = limit
  limit += 8
  render()
  list.children[next]?.focus({preventScroll:true})
})
for (const fork of forks) {
  const link = document.createElement('a')
  link.href = fork.url
  link.textContent = fork.title + ' ↗'
  document.querySelector('#forks').append(link)
}
render()

const sceneButtons = document.querySelectorAll('.dock button')
const scenes = document.querySelectorAll('.scenery img')
sceneButtons.forEach((button, index) => {
  button.addEventListener('click', () => {
    sceneButtons.forEach((item, position) => {
      const selected = position === index
      item.setAttribute('aria-pressed', String(selected))
      scenes[position].classList.toggle('active', selected)
    })
    document.getElementById('scene').textContent = button.dataset.caption
  })
})
