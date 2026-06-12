
import './App.css'
import FavoriteMovie from "./components/ FavoriteMovie.tsx";
import type {MovieType} from "./types/MovieType.ts";

function App() {
  const interstellar: MovieType = {
    title: "Interstellar",
    director: "Christopher Nolan",
    graduationYear: 2014,
    studio: "Paramount Pictures",
    poster: `https://image.tmdb.org/t/p/original/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg`,
    genres: ["Science Fiction", "Drama", "Adventure"],
    description:
        "A team of explorers travels through a wormhole in space in search" +
        " of a new home for humanity as Earth becomes increasingly uninhabitable.",
    cast: [
      "Matthew McConaughey",
      "Anne Hathaway",
      "Jessica Chastain",
      "Michael Caine",
      "Mackenzie Foy",
      "Matt Damon"
    ]
  };
  return (
    <>
<FavoriteMovie movie={interstellar} />
    </>
  )
}

export default App
