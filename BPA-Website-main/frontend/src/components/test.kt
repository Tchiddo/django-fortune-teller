plugins {
    kotlin("js") version "2.0.0"
}

kotlin {
    js(IR) {
        browser {
            binaries.executable()
        }
    }
}


import kotlinx.browser.document

fun main() {
  val message = document.createElement("p")
  message.textContent = "This is Kotlin running on the browser!"
  
  message.style.color = "red"
  message.style.fontSize = "20px"
  
  document.body?.appendChild(message)
}