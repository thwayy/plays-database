// referenced from code provided by lecturer
// all information on recorded performances were obtained from the internet movie database/IMDB
const mongoose = require("mongoose");
const Play = require("./models/play");

(async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/playdb");
    await Play.deleteMany({});

    const realPlays = [
  // musicals
  {
    name: "Sunday in the Park with George",
    format: "musical",
    year: 1985,
    rating: 5,
    cast: ["Mandy Patinkin", "Bernadette Peters"],
    creators: [
      { creatorRole: "writer", creatorName: "James Lapine" },
      { creatorRole: "director", creatorName: "James Lapine" },
      { creatorRole: "composer", creatorName: "Stephen Sondheim" },
    ],
  },
  {
    name: "Into the Woods",
    format: "musical",
    year: 1991,
    rating: 4,
    cast: ["Bernadette Peters", "Joanna Gleason"],
    creators: [
      { creatorRole: "writer", creatorName: "James Lapine" },
      { creatorRole: "director", creatorName: "James Lapine" },
      { creatorRole: "composer", creatorName: "Stephen Sondheim" },
    ],
  },
  {
    name: "Passion",
    format: "musical",
    year: 1991,
    rating: 4,
    cast: ["Donna Murphy", "Marin Mazzie"],
    creators: [
      { creatorRole: "writer", creatorName: "James Lapine" },
      { creatorRole: "director", creatorName: "James Lapine" },
      { creatorRole: "composer", creatorName: "Stephen Sondheim" },
    ],
  },
  {
    name: "Victor/Victoria",
    format: "musical",
    year: 1995,
    rating: 3,
    cast: ["Julie Andrews"],
    creators: [
      { creatorRole: "writer", creatorName: "Blake Edwards" },
      { creatorRole: "director", creatorName: "Blake Edwards" },
    ],
  },
  {
    name: "Miss Saigon",
    format: "musical",
    year: 2014,
    rating: 4,
    cast: ["Eva Noblezada", "Jon Jon Briones"],
    creators: [
      { creatorRole: "composer", creatorName: "Claude-Michel Schönberg" },
      { creatorRole: "writer", creatorName: "Alain Boublil" },
    ],
  },
  {
    name: "Miss Saigon",
    format: "musical",
    year: 2000,
    rating: 3,
    cast: ["Lea Salonga"],
    creators: [
      { creatorRole: "composer", creatorName: "Claude-Michel Schönberg" },
      { creatorRole: "writer", creatorName: "Alain Boublil" },
    ],
  },
  {
    name: "Cinderella",
    format: "musical",
    year: 1957,
    rating: 4,
    cast: ["Julie Andrews"],
    creators: [
      { creatorRole: "composer", creatorName: "Richard Rodgers" },
      { creatorRole: "composer", creatorName: "Oscar Hammerstein II" },
    ],
  },

  // plays
  {
    name: "Macbeth",
    format: "play",
    year: 1961,
    rating: 4,
    cast: ["Zoe Caldwell", "Sean Connery"],
    creators: [
      { creatorRole: "writer", creatorName: "William Shakespeare" },
    ],
  },
  {
    name: "Lady Day at Emerson’s Bar & Grill",
    format: "play",
    year: 2016,
    rating: 5,
    cast: ["Audra MacDonald"],
    creators: [{ creatorRole: "writer", creatorName: "Lanie Robertson" },
     { creatorRole: "director", creatorName: "Lonny Price" }],
  },
  {
    name: "The Search for Signs of Intelligent Life in the Universe",
    format: "play",
    year: 1991,
    rating: 3,
    cast: ["Lily Tomlin"],
    creators: [{ creatorRole: "writer", creatorName: "Jane Wagner" }],
  },
  {
    name: "Medea",
    format: "play",
    year: 1959,
    rating: 5,
    cast: ["Judith Anderson"],
    creators: [{ creatorRole: "writer", creatorName: "Euripides" }],
  },
  {
    name: "Medea",
    format: "play",
    year: 1983,
    rating: 4,
    cast: ["Zoe Caldwell", "Judith Anderson"],
    creators: [{ creatorRole: "writer", creatorName: "Euripides" }],
  },
  {
    name: "Hamlet",
    format: "play",
    year: 1980,
    rating: 4,
    cast: ["Derek Jacobi", "Claire Bloom"],
    creators: [
      { creatorRole: "writer", creatorName: "William Shakespeare" },
    ],
  },
  {
    name: "Hamlet at Elsinore",
    format: "play",
    year: 1964,
    rating: 5,
    cast: ["Christopher Plummer", "Michael Caine"],
    creators: [
      { creatorRole: "writer", creatorName: "William Shakespeare" },
    ],
  },
  {
    name: "The Seagull",
    format: "play",
    year: 1978,
    rating: 4,
    cast: ["Zoe Caldwell", "Michael Gambon"],
    creators: [{ creatorRole: "writer", creatorName: "Anton Chekhov" }],
  },
  {
    name: "Three Sisters",
    format: "play",
    year: 1980,
    rating: 4,
    cast: ["Eileen Atkins", "Anthony Hopkins"],
    creators: [{ creatorRole: "writer", creatorName: "Anton Chekhov" }],
  },
{
    name: "Ceasar and Cleopatra",
    format: "play",
    year: 1956,
    rating: 4,
    cast: ["Claire Bloom", "Judith Anderson"],
    creators: [{ creatorRole: "writer", creatorName: "George Benard Shaw" }],
  },


  // opera
  {
    name: "Carmen",
    format: "opera",
    year: 1968,
    rating: 5,
    cast: ["Grace Bumbry"],
    creators: [{ creatorRole: "composer", creatorName: "Georges Bizet" }],
  },

  // concerts
  {
    name: "Les Misérables 10th Anniversary Concert",
    format: "concert",
    year: 1995,
    rating: 4,
    cast: ["Colm Wilkinson", "Philip Quast", "Lea Salonga", "Judy Kuhn"],
    creators: [
      { creatorRole: "writer", creatorName: "Alain Boublil" },
      { creatorRole: "composer", creatorName: "Claude-Michel Schönberg" },
    ],
  },
  {
    name: "Sweeney Todd Live from Lincoln Center",
    format: "concert",
    year: 2019,
    rating: 3,
    cast: ["Bryn Terfel", "Emma Thompson"],
    creators: [
      { creatorRole: "director", creatorName: "Lonny Price" },
      { creatorRole: "composer", creatorName: "Stephen Sondheim" },
    ],
  },
  {
    name: "Chess in Concert",
    format: "concert",
    year: 1989,
    rating: 3,
    cast: ["Judy Khun"],
    creators: [{ creatorRole: "writer", creatorName: "Tim Rice" }],
  },
  {
    name: "Bernadette Peters at Royal Festival Hall",
    format: "concert",
    year: 1998,
    rating: 5,
    cast: ["Bernadette Peters"],
    creators: [{ creatorRole: "director", creatorName: "Gavin Taylor" }],
  },

  //  other
  {
    name: "Lypsinka: Toxic Femininity",
    format: "other",
    year: 1994,
    rating: 3,
    cast: ["Lypsinka"],
    creators: [{ creatorRole: "director", creatorName: "Chloe Sevigny" }],
  },
];
    await Play.insertMany(realPlays);
    console.log("Seed successful. ");
    process.exit(0);
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
})();
