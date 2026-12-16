document.querySelector("main").insertAdjacentHTML("beforebegin", `
  <header>
    <h1 id="main-logo"><a href="/"><steller-icon src="/logos/steller.png"></steller-icon>Steller Singers</a></h1>
    <button id="hamburger-button">
      <!-- icons from https://phosphoricons.com/ -->
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 256 256"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"></path></svg>
    </button>
  </header>
  <nav id="hamburger">
    <ul>
      <li class="separator"></li>
      <li>
        <a href="https://www.instagram.com/stellersingers/">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 256 256"><path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160ZM176,24H80A56.06,56.06,0,0,0,24,80v96a56.06,56.06,0,0,0,56,56h96a56.06,56.06,0,0,0,56-56V80A56.06,56.06,0,0,0,176,24Zm40,152a40,40,0,0,1-40,40H80a40,40,0,0,1-40-40V80A40,40,0,0,1,80,40h96a40,40,0,0,1,40,40ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z"></path></svg>
          Instagram
        </a>
      </li>
      <li>
        <a href="https://www.tiktok.com/@stellersingers">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 256 256"><path d="M224,72a48.05,48.05,0,0,1-48-48,8,8,0,0,0-8-8H128a8,8,0,0,0-8,8V156a20,20,0,1,1-28.57-18.08A8,8,0,0,0,96,130.69V88a8,8,0,0,0-9.4-7.88C50.91,86.48,24,119.1,24,156a76,76,0,0,0,152,0V116.29A103.25,103.25,0,0,0,224,128a8,8,0,0,0,8-8V80A8,8,0,0,0,224,72Zm-8,39.64a87.19,87.19,0,0,1-43.33-16.15A8,8,0,0,0,160,102v54a60,60,0,0,1-120,0c0-25.9,16.64-49.13,40-57.6v27.67A36,36,0,1,0,136,156V32h24.5A64.14,64.14,0,0,0,216,87.5Z"></path></svg>
          TikTok
        </a>
      </li>
      <li>
        <a href="https://www.youtube.com/@StellerSingers">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 256 256"><path d="M164.44,121.34l-48-32A8,8,0,0,0,104,96v64a8,8,0,0,0,12.44,6.66l48-32a8,8,0,0,0,0-13.32ZM120,145.05V111l25.58,17ZM234.33,69.52a24,24,0,0,0-14.49-16.4C185.56,39.88,131,40,128,40s-57.56-.12-91.84,13.12a24,24,0,0,0-14.49,16.4C19.08,79.5,16,97.74,16,128s3.08,48.5,5.67,58.48a24,24,0,0,0,14.49,16.41C69,215.56,120.4,216,127.34,216h1.32c6.94,0,58.37-.44,91.18-13.11a24,24,0,0,0,14.49-16.41c2.59-10,5.67-28.22,5.67-58.48S236.92,79.5,234.33,69.52Zm-15.49,113a8,8,0,0,1-4.77,5.49c-31.65,12.22-85.48,12-86,12H128c-.54,0-54.33.2-86-12a8,8,0,0,1-4.77-5.49C34.8,173.39,32,156.57,32,128s2.8-45.39,5.16-54.47A8,8,0,0,1,41.93,68c30.52-11.79,81.66-12,85.85-12h.27c.54,0,54.38-.18,86,12a8,8,0,0,1,4.77,5.49C221.2,82.61,224,99.43,224,128S221.2,173.39,218.84,182.47Z"></path></svg>
          YouTube
        </a>
      </li>
      <li>
        <a href="mailto:stellersingers@gmail.com">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 256 256"><path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48Zm-96,85.15L52.57,64H203.43ZM98.71,128,40,181.81V74.19Zm11.84,10.85,12,11.05a8,8,0,0,0,10.82,0l12-11.05,58,53.15H52.57ZM157.29,128,216,74.18V181.82Z"></path></svg>
          Email
        </a>
      </li>
    </ul>
  </nav>
`)

// make hamburger menu open/close

document.getElementById("hamburger-button").onclick = () => {
  document.getElementById("hamburger").classList.toggle("open")
}

// create links to each section
let sectionLinks = [
  {
    text: "Who We Are",
    link: "/#who-we-are"
  },
  {
    text: "Our Members",
    link: "/#members"
  },
  {
    text: "Concerts",
    link: "/concerts"
  },
  {
    text: "Contact Us",
    link: "/#contact"
  }
]

sectionLinks.reverse()

for (let i of sectionLinks) {
  let hamburgerLink = document.createElement("li")
  hamburgerLink.innerHTML = `
    <a href="${i.link}">${i.text}</a>
  `
  document.querySelector("#hamburger > ul").prepend(hamburgerLink)

  let headerLink = document.createElement("a")
  headerLink.href = i.link
  headerLink.innerText = i.text
  headerLink.id = `header-link-${i.text.toLowerCase().replaceAll(" ", "-")}`
  document.getElementById("main-logo").after(headerLink)
  let musicNote = document.createElement("div")
  musicNote.classList.add("music-note")
  musicNote.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 256 256"><path d="M212.92,17.69a8,8,0,0,0-6.86-1.45l-128,32A8,8,0,0,0,72,56V166.08A36,36,0,1,0,88,196V62.25l112-28v99.83A36,36,0,1,0,216,164V24A8,8,0,0,0,212.92,17.69Z"></path></svg>`
  document.getElementById("main-logo").after(musicNote)
}

let spacer = document.createElement("div")
spacer.style.flexGrow = "1"
document.getElementById("main-logo").after(spacer)

// make hamburger links animate fancily
for (let i of document.querySelectorAll("#hamburger a, #socials a")) {
  let newLink = i.cloneNode(true)
  newLink.classList.add("hamburger-link-overlay")
  newLink.setAttribute("aria-hidden", true)
  newLink.style.pointerEvents = "none"
  newLink.tabIndex = "-1"
  i.after(newLink)

  i.onmouseenter = i.onfocus = () => {
    i.style.setProperty("--rotation-modifier", [-1, 1][Math.floor(Math.random() * 2)])
  }
}

// custom element for steller logo
class StellerIcon extends HTMLElement {
  static get observedAttributes() {
    return ["src"]
  }

  constructor() {
    super()
  }

  connectedCallback() {
    this.updateMask()
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name == "src" && oldValue !== newValue) {
      this.updateMask()
    }
  }

  updateMask() {
    let src = this.getAttribute("src")
    if (!src) return
    this.style.maskImage = `url("${src}")`
    this.style.webkitMaskImage = `url("${src}")`
  }
}

customElements.define("steller-icon", StellerIcon)

let grid = document.getElementById("featured-videos")

let normalGridSize = 300, gridSize = normalGridSize, gap = 16

function masonry() {
  let gridWidth = 2

  console.log("gridSize", innerWidth, gridSize, gridWidth, innerWidth - 32, (normalGridSize * 2) + gap, innerWidth - 32 <= (normalGridSize * 2) + gap)
  
  if (innerWidth - 32 < (normalGridSize * 2) + gap * 2) {
    console.log("TRUEEE")
    gridSize = Math.floor((innerWidth - 32 - gap) / 2)
    console.log(gridSize, (gridSize * 2) + gap, innerWidth - 32)
  } else {
    gridSize = normalGridSize
    gridWidth = Math.floor((innerWidth - 32) / (gridSize + gap))
  }

  let masonryGrid = []

  let row = 0, column = 0

  for (let iframe of grid.querySelectorAll("iframe")) {
    if (iframe.dataset.placed == "true") continue
    while (true) {
      masonryGrid[row] ||= Array(gridWidth).fill(false)

      let placed = false
      let candidates = []

      if (iframe.classList.contains("instagram-media")) {
        if (!masonryGrid[row][column]) {
          masonryGrid[row][column] = iframe
          masonryGrid[row + 1] ||= Array(gridWidth).fill(false)
          masonryGrid[row + 1][column] = true
          placed = true
        }
      } else {
        if (!masonryGrid[row][column] && masonryGrid[row][column + 1] === false) {
          masonryGrid[row][column] = iframe
          masonryGrid[row][column + 1] = true
          placed = true
        }
      }

      column++
      if (column >= gridWidth) {
        column = 0
        row++
      }

      if (placed) break
    }
  }

  for (let i = 0; i < masonryGrid.length; i++) {
    for (let j = 0; j < masonryGrid[i].length; j++) {
      let elem = masonryGrid[i][j]
      if (elem && elem != true) {
        let elemPos = i
        if (elem.classList.contains("instagram-media")) {
          while (elemPos != 0 && !masonryGrid[elemPos - 1][j]) {
            masonryGrid[elemPos - 1][j] = elem
            masonryGrid[elemPos][j] = true
            masonryGrid[elemPos + 1][j] = false
            elemPos--
          }
        } else {
          while (elemPos != 0 && !masonryGrid[elemPos - 1][j] && !masonryGrid[elemPos - 1][j + 1]) {
            masonryGrid[elemPos - 1][j] = elem
            masonryGrid[elemPos - 1][j + 1] = true
            masonryGrid[elemPos][j + 1] = false
            masonryGrid[elemPos][j] = false
            elemPos--
          }
        }
      }
    }
  }

  for (let i = 0; i < masonryGrid.length; i++) {
    for (let j = 0; j < masonryGrid[i].length; j++) {
      let elem = masonryGrid[i][j]
      if (elem && elem != true) {
        elem.style.position = "absolute"
        elem.style.top = (i * (gridSize + gap)) + "px"
        elem.style.left = (j * (gridSize + gap)) + "px"
        if (elem.classList.contains("instagram-media")) {
          elem.style.width = gridSize + "px"
          elem.style.height = (gridSize * 2) + gap + "px"
        } else {
          elem.style.width = (gridSize * 2) + gap + "px"
          elem.style.height = gridSize + "px"
        }
      }
    }
  }

  grid.style.height = (masonryGrid.length * (gridSize + gap)) - gap + "px"
  grid.style.width = (gridWidth * (gridSize + gap)) - gap + "px"
}

let masonryReady = false

onresize = () => {
  if (masonryReady) masonry()
}

function whenInstagramEmbedsReady(callback, timeout = 10000) {
  let total = document.querySelectorAll("blockquote.instagram-media").length
  let reported = new Set()
  let done = false

  let finish = () => {
    if (done) return
    done = true
    window.removeEventListener("message", onMessage)
    clearTimeout(timer)
    callback()
  }

  let onMessage = (e) => {
    if (!e.origin.includes("instagram.com")) return
    reported.add(e.source)
    if (reported.size >= total) finish()
  }

  window.addEventListener("message", onMessage)
  let timer = setTimeout(finish, timeout)
}

whenInstagramEmbedsReady(() => {
  setTimeout(() => {
    masonry()
    masonryReady = true
  })
})

// create bios

fetch("/data/bios.txt").then(r => {
  if (r.ok) return r.text()
}).then(text => {
  let bios = text.split("===\n")
  for (let i of bios) {
    let data = i.split("\n")
    /*
      0: name
      1: image
      2: bio
    */
    let bioWrapper = document.createElement("div")
    bioWrapper.classList.add("bio-wrapper")
    bioWrapper.innerHTML = `
      <h3>${data[0]}</h3>
      <img src="./data/member_images/${data[1]}">
      <div class="bio">
        ${marked.parse(data[2])}
      </div>
    `
    document.getElementById("members")?.append(bioWrapper)
  }
})

function hasDatePassed(dateString) {
  let targetTimestamp = Date.parse(dateString)
  if (Number.isNaN(targetTimestamp)) {
    throw new Error(`Invalid date string: "${dateString}"`)
  }

  return targetTimestamp < Date.now()
}

fetch("/data/concerts.txt").then(r => {
  if (r.ok) return r.text()
}).then(text => {
  let concerts = text.split("===\n")
  for (let i of concerts) {
    let data = i.split("\n")
    /*
      0: title
      1: date
      2: location
      3: desc
    */
    let concertWrapper = document.createElement("div")
    concertWrapper.classList.add("concert-wrapper")
    concertWrapper.innerHTML = `
    <div>
      <span class="concert-location">${marked.parse(data[2])}</span>
      <div class="concert-info-wrapper">
        <div class="concert-date">
          <span><span>${data[1].split(", ")[0].split(" ").join("</span><span>")}</span></span>
          <span class="concert-year"><div class="date-line"></div>${data[1].split(", ")[1]}<div class="date-line"></div></span>
          <span>${data[1].split(", ")[2]}</span>
        </div>
        <div class="concert-info">
          <div class="main-concert-info">
            <h3>${data[0]}</h3>
            <div>${marked.parse(data[3])}</div>
          </div>
        </div>
      </div>
    </div>
    `
    if (hasDatePassed(data[1])) {
      document.querySelector("#concerts > .past")?.append(concertWrapper)
    } else {
      document.querySelector("#concerts > .present")?.append(concertWrapper)
    }
  }
})
