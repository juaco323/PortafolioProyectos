import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["toggle", "icon", "label"]

  connect() {
    this.initTheme()
  }

  initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark'
    this.setTheme(savedTheme)
  }

  toggle(event) {
    event.preventDefault()
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark'
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark'
    this.setTheme(newTheme)
  }

  setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)

    if (this.hasLabelTarget) {
      if (theme === 'dark') {
        this.labelTarget.innerHTML = '🌙 Modo nocturno'
      } else {
        this.labelTarget.innerHTML = '☀️ Modo día'
      }
    }
  }
}

