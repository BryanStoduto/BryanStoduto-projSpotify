document.addEventListener("DOMContentLoaded", () => {
  const artistsData = [
    { name: "Henrique & Juliano", image: "img/artista-henrique-juliano.jpg" },
    { name: "Jorge & Mateus", image: "img/artista-jorge-mateus.jpg" },
    { name: "Zé Neto & Cristiano", image: "img/artista-ze-neto.jpg" },
    { name: "Gustavo Lima", image: "img/artista-gustavo-limma.jpg" },
    { name: "Luan Santana", image: "img/artista-luan-santana.jpg" },
    { name: "Mateus & Kauan", image: "img/artista-mateus-kauan.jpg" },
  ];

  const albumsData = [
    { name: "White Noise", artist: "Sleepy John", image: "img/album-white-noise.jpg" },
    { name: "Céu Explica", artist: "Sleepy John", image: "img/album-ceu-explica.jpg" },
    { name: "Vida Loka", artist: "Sleepy John", image: "img/album-vida-loka.jpg" },
    { name: "Hit Me", artist: "Sleepy John", image: "img/album-hit-me.jpg" },
    { name: "Caju", artist: "Sleepy John", image: "img/album-caju.jpg" },
    { name: "Escândalo", artist: "Sleepy John", image: "img/album-escandalo.jpg" },
  ];

  const artistGrid = document.querySelector('.artists-grid');
  const albumsGrid = document.querySelector('.albums-grid');

  artistsData.forEach((artist) => {
    const artistCard = document.createElement("div");
    artistCard.classList.add("artist-card");

    artistCard.innerHTML = `
    <img src="${artist.image}"  alt="imagem do ${artist.name}">
    <div>
        <h3>${artist.name}</h3>
        <p> artista </p> 
    </div>

`

    artistGrid.appendChild(artistCard)
  })


   albumsData.forEach((album) => {
    const albumCard = document.createElement("div");
    albumCard.classList.add("album-card");

    albumCard.innerHTML = `
    <img src="${album.image}"  alt="imagem do ${album.name}">
    <div>
        <h3>${album.name}
        <p> ${album.artist} </p> 
    </div>
`

    albumsGrid.appendChild(albumCard)
  })

});
