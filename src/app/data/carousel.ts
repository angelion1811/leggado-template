import Miguel from "../../assets/media/images/Miguel Angel.jpeg"

export interface Carousel{
  start:number;
  index:number;
  url:string;
  user:string;
  note:string;
}
export const CarouselData :Carousel[] = [
  {
    start: 4,
    index: 0,
    url: "https://leggado.digital/wp-content/uploads/2023/01/Victor-Millan.jpg",
    user: "Víctor Millán Periodista y teclista en escribe.pro",
    note: "infocard.note1",
  },
  {
    start: 3,
    index: 1,
    url: "https://leggado.digital/wp-content/uploads/2023/02/Ruben-Alonso-200x200-circulo.png.webp",
    user: "Rubén Alonso Bloguero y SEO lover. ",
    note: "infocard.note2",
  },
  {
    start: 5,
    index: 2,
    url: Miguel,
    user: "Miguel Ángel Galán CEO de empresa",
    note: "infocard.note3",
  },
  {
    start: 2,
    index: 3,
    url: "https://leggado.digital/wp-content/uploads/2023/02/1612859413642.jpg",
    user: "Manuel Más MundoAlfombra.com",
    note: "infocard.note4",
  },
  {
    start: 1,
    index: 4,
    url: "https://leggado.digital/wp-content/uploads/2023/02/hoXWyEFP_400x400.jpg",
    user: "Mario Armenta Emprendedor digital",
    note: "infocard.note5",
  },
  {
    start: 6,
    index: 5,
    url: "https://leggado.digital/wp-content/uploads/2023/02/4WEJ86dn_400x400.jpg",
    user: "Víctor Correal Emprendedor y creador de contenidos",
    note: "infocard.note6",
  },
];
