let url = "https://fakestoreapi.com/products"

let box = document.querySelector(".box")
let err = document.querySelector(".err")

fetch(url)
    .then((res) => {
        return res.json()
    })
    .then((data) => {

        data.forEach((item) => {

            let card = document.createElement("div")
            card.className = "card"

            card.innerHTML = `<img src="${item.image}" />
        <p>${item.title}</p>`

            box.append(card)

        })

    })
    .catch((e) => {

        let msg = document.createElement("div")
        msg.innerHTML = `<h3>${e}</h3>`
        err.append(msg)

        console.log(e)


    })
