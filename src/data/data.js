import ProfileImage from '../assets/user.png';
const users = [
  {
    img: ProfileImage,
    title: "Film Director, Producer",
    price: "€14/hour",
    username: "Jeffrey Abrams, 51",
    location: "New York, United States",
    description: "Abrams was born in New York City and raised in Los Angeles.",
    status: "Online",
    skills: ["Directing", "Producing", "Writing"]
  },
  {
    img: ProfileImage,
    title: "Actor, Film Director",
    price: "€9/hour",
    username: "Baltasar Kormákur, 52",
    location: "Reykjavík, Iceland",
    description: "Icelandic actor, theater and film director, and film producer.",
    status: "Last seen",
    lastSeen: new Date(Date.now() - 3 * 60 * 60 * 1000),
    skills: ["Acting", "Directing", "Screenwriting"]
  },
  {
    img: ProfileImage,
    title: "Screenwriter",
    price: "€11/hour",
    username: "Sofia Alvarez, 39",
    location: "Los Angeles, USA",
    description: "Known for romantic comedies and drama screenplays.",
    status: "Last seen",
    lastSeen: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), 
    skills: ["Screenwriting", "Story Editing", "Dialogue Writing"]
  },
  {
    img: ProfileImage,
    title: "Music Composer",
    price: "€20/hour",
    username: "Hans Zimmer, 66",
    location: "Frankfurt, Germany",
    description: "Award-winning composer known for epic film scores.",
    status: "Last seen",
    lastSeen: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000), 
    skills: ["Composing", "Orchestration", "Music Production"]
  },
  {
    img: ProfileImage,
    title: "Cinematographer",
    price: "€15/hour",
    username: "Roger Deakins, 74",
    location: "Torquay, UK",
    description: "Renowned cinematographer with a career spanning decades.",
    status: "Online",
    skills: ["Cinematography", "Lighting", "Camera Operation"]
  },
  {
    img: ProfileImage,
    title: "Film Editor",
    price: "€12/hour",
    username: "Thelma Schoonmaker, 83",
    location: "New York, USA",
    description: "Academy Award-winning film editor.",
    status: "Last seen",
    lastSeen: new Date(Date.now() - 40 * 60 * 1000), 
    skills: ["Editing", "Post Production", "Storytelling"]
  }
];

export default users;
