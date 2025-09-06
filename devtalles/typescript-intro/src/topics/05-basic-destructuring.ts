// Objetos

interface AudioPlayer {
  audioVolume: number;
  songDuration: number;
  song: string;
  details: Details;
}

interface Details {
  author: string;
  year: number;
}

const audioPlayer: AudioPlayer = {
  audioVolume: 100,
  songDuration: 4,
  song: "fantasmas",
  details: {
    author: "HUMBE",
    year: 2020,
  },
};

const song = "New Song";

const {
  song: music,
  details: { author },
} = audioPlayer;

// console.log(`Song: ${music} - Author: ${author}`);

// Arreglos
const [, , , p4]: string[] = ["Goku", "Vegeta", "Gohan", "Trunks"];

console.log("Personaje - ", p4 || "No existe");
