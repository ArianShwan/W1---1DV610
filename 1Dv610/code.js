function startGame (size) {
    gameContainer.innerHTML = ''
    flippedCards = []
    matchedCards = []

    // Skapar en array med kort som innehåller två av varje bild. samt sizedropdown
    let rows, cols
    switch (size) {
      case '4x4':
        rows = 4
        cols = 4
        break
      case '4x2':
        rows = 4
        cols = 2
        break
      case '2x2':
        rows = 2
        cols = 2
        break
    }

    //hidsauihdisau
    gameContainer.style.gridTemplateColumns = `repeat(${cols}, 1fr)`
    gameContainer.style.gridAutoRows = '1fr'

    const totalCards = rows * cols
    const selectedImages = images.slice(0, totalCards / 2)
    const cardImages = [...selectedImages, ...selectedImages].sort(() => 0.5 - Math.random())

    cardImages.forEach((imgSrc) => {
      const card = document.createElement('img')
      card.src = backImage
      card.dataset.image = imgSrc
      card.style.width = '100%'
      card.style.height = '80px'
      card.style.objectFit = 'contain'
      card.style.cursor = 'pointer'
      card.style.borderRadius = '5px'

      /**
       * Lyssnar på klick på kortet. Tillåter max två kort att vara uppvända samtidigt.
       *
       * @returns {void}
       */
      card.onclick = () => {
        if (flippedCards.length < 2 && !flippedCards.includes(card) && !matchedCards.includes(card)) {
          card.src = imgSrc
          flippedCards.push(card)
          // ghjklökjh
          if (flippedCards.length === 2) {
            setTimeout(checkMatch, 700)
          }
        }
      }
      gameContainer.appendChild(card)
    })
  }