const CORRECT_PASSWORD = "10092009" // Altere aqui para mudar a senha

const passwordForm = document.getElementById("password-form")
const passwordInput = document.getElementById("password-input")
const errorMessage = document.getElementById("error-message")
const passwordScreen = document.getElementById("password-screen")
const mainContent = document.getElementById("main-content")

passwordForm.addEventListener("submit", (e) => {
  e.preventDefault()
  const enteredPassword = passwordInput.value.trim()

  if (enteredPassword === CORRECT_PASSWORD) {
    // Senha correta - mostrar conteúdo
    passwordScreen.classList.remove("active")
    mainContent.classList.add("active")
    errorMessage.textContent = ""
  } else {
    // Senha incorreta - mostrar erro
    errorMessage.textContent = "Senha incorreta! Tente novamente."
    passwordInput.value = ""
    passwordInput.focus()

    // Animação de shake
    passwordInput.style.animation = "shake 0.5s"
    setTimeout(() => {
      passwordInput.style.animation = ""
    }, 500)
  }
})

const modal = document.getElementById("modal")
const openModalBtn = document.getElementById("open-modal-btn")
const closeModalBtn = document.getElementById("close-modal-btn")

openModalBtn.addEventListener("click", () => {
  modal.classList.add("active")
  document.body.style.overflow = "hidden"
})

closeModalBtn.addEventListener("click", () => {
  modal.classList.remove("active")
  document.body.style.overflow = "auto"
})

// Fechar modal ao clicar fora
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("active")
    document.body.style.overflow = "auto"
  }
})

// Fechar modal com tecla ESC
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("active")) {
    modal.classList.remove("active")
    document.body.style.overflow = "auto"
  }
})

document.addEventListener("DOMContentLoaded", () => {
  // Adicionar scroll suave ao clicar em links internos (se houver)
  const links = document.querySelectorAll('a[href^="#"]')
  links.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault()
      const targetId = link.getAttribute("href")
      const targetSection = document.querySelector(targetId)
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: "smooth" })
      }
    })
  })
})
