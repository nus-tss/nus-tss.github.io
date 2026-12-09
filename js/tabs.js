// Tabs on the Fuzz Testing "People" page.
// Click, Enter or Space selects a tab; Left/Right/Home/End move between tabs.
const tabs = Array.from(document.querySelectorAll('[data-tab-target]'))
const tabContents = document.querySelectorAll('[data-tab-content]')

function selectTab(tab, moveFocus) {
  const target = document.querySelector(tab.dataset.tabTarget)
  tabContents.forEach(tabContent => tabContent.classList.remove('active'))
  tabs.forEach(t => {
    t.classList.remove('active')
    t.setAttribute('aria-selected', 'false')
    t.setAttribute('tabindex', '-1')
  })
  tab.classList.add('active')
  tab.setAttribute('aria-selected', 'true')
  tab.setAttribute('tabindex', '0')
  target.classList.add('active')
  if (moveFocus) tab.focus()
}

tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => selectTab(tab, false))
  tab.addEventListener('keydown', event => {
    let next = null
    if (event.key === 'Enter' || event.key === ' ') next = tab
    else if (event.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length]
    else if (event.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length]
    else if (event.key === 'Home') next = tabs[0]
    else if (event.key === 'End') next = tabs[tabs.length - 1]
    if (next) {
      event.preventDefault()
      selectTab(next, true)
    }
  })
})
