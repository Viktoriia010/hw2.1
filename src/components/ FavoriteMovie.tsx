import type {MovieType} from "../types/MovieType.ts";

function FavoriteMovie(props:{movie:MovieType}){
    return (<>
     <h2>{props.movie.title}</h2>
     <p>director: {props.movie.director}</p>
     <p>year: {props.movie.graduationYear}</p>
     <p>studio: {props.movie.studio}</p>
        poster: <img src={props.movie.poster} width="600"/>
        <ul>genres: {props.movie.genres.map((genre:string, index:number)=>{
            return(<li key={index}>{genre}</li>)
        })}</ul>
        <p>description: {props.movie.description}</p>
        <ul>cast: {props.movie.cast.map((act:string, index:number)=>{
            return(<li key={index}>{act}</li>)
        })}</ul>
 </>)
}
export default FavoriteMovie;