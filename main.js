const title = 0
const genres = 1
const bin = 2

const genToBin = {
	"None": 0,
	"Animation": 1,
	"Action": Math.pow(2, 6),
	"Adventure": Math.pow(2, 2),
	"Drama": Math.pow(2, 3),
	"Western": Math.pow(2, 4),
	"Crime": Math.pow(2, 5),
	"Thriller": Math.pow(2, 1),
}

const data = [
	["Kpop demon hunters", "Animation, Action, Adventure"],
	["The Good, the Bad and the Ugly", "Adventure, Drama, Western"],
	["El Camino", "Crime, Drama, Thriller"]
]

for (let movie of data) {
	movie[genres] = movie[genres].split(", ")
	// console.log(movie[genres])
	movie.push(createBinary(movie[genres]))
}

function createBinary(gen) {
	let binary = 0
	for (let i of gen) {
		typeof i == "number" ? binary |= i : binary |= genToBin[i]
	}
	return binary
}

function toBinString(number) {
	return (number.toString(2).padStart(8, "0"))
}

const all = document.getElementById("all")
const filter = document.getElementById("filter")
const result = document.getElementById("result")
const partial = document.getElementById("partial_result")

for (movie of data) {
	let row = document.createElement("tr")
	
	for (let i of movie) {
		let td = document.createElement("td")
		typeof i == "number"? td.innerHTML = toBinString(i) : td.innerHTML = i
		td.innerHTML = td.innerHTML.replace(",", ", ")
		row.appendChild(td)
	}

	all.appendChild(row)
}

let selectors = document.getElementsByClassName("s")

for (let s of selectors) {
	for (let i in genToBin) {
		let opt = document.createElement("option")
		opt.value = genToBin[i]
		opt.innerHTML = i

		s.appendChild(opt)
	}
}

let filterButton = document.createElement("button")
filterButton.innerHTML = "filter"
filter.appendChild(filterButton)

let filterBinary = document.getElementById("filterBinary")

let blankTable = result.innerHTML

filterButton.addEventListener("click", evt => {
	let f = []
	for (let i of selectors) {
		f.push(parseInt(i.value))
	}
	let binary = createBinary(f)

	filterBinary.innerHTML = "filter binary: " + toBinString(binary)

	let res = []
	let part_res = []
	result.innerHTML = blankTable
	partial.innerHTML = blankTable
	for (let i of data) {
		let movieBin = i[bin]

		if ((movieBin & binary) == binary) {
			res.push(i)
		}
		console.log(movieBin & binary)
		if ((movieBin & binary)) {
			part_res.push(i)
		}
	}

	for (let movie of res) {
		let row = document.createElement("tr")
	
		for (let i of movie) {
			let td = document.createElement("td")
			typeof i == "number"? td.innerHTML = toBinString(i) : td.innerHTML = i
			td.innerHTML = td.innerHTML.replace(",", ", ")
			row.appendChild(td)
		}

		result.appendChild(row)
	}

	for (let movie of part_res) {
		let row = document.createElement("tr")
	
		for (let i of movie) {
			let td = document.createElement("td")
			typeof i == "number"? td.innerHTML = toBinString(i) : td.innerHTML = i
			td.innerHTML = td.innerHTML.replace(",", ", ")
			row.appendChild(td)
		}

		partial.appendChild(row)
	}
})