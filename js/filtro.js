const form = document.querySelector("#pesquisa")
const input = document.querySelector("#buscador")
const resultado = document.querySelector("#resultado")



const info = Array.from(document.querySelectorAll('.cards'))



info.forEach((card, index) => {
    card.id = `noticia-${index + 1}`
})



function buscar(event) {
  event.preventDefault()

const termo = input.value.toLowerCase().trim()
resultado.innerHTML = ""



  if (termo === "") return


const filtrados = info.filter(card =>
    card.textContent.toLowerCase().includes(termo)
  )


if (filtrados.length === 0) {
    resultado.innerHTML = "<li>Nenhuma notícia encontrada.</li>"
    return
    }


filtrados.forEach(card => {
    const li = document.createElement("li")
    const link = document.createElement("a")


    link.href = `#${card.id}`
    link.textContent = card.querySelector("h3").textContent


    li.appendChild(link)
    resultado.appendChild(li)
});
}


form.addEventListener("submit", buscar)
