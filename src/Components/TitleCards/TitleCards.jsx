import React, {useEffect, useRef, useState} from 'react'
import './TitleCards.css'
import cards_data from '../../assets/cards/Cards_data'
import {Link} from 'react-router-dom'


const TitleCards = ({title,category }) => {

  const[apiData, setApiData]=useState([]);
  const cardsRef = useRef();

  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3N2UxNTYyYzA3NmRhYmRiYTY0ZjJhZWVjOTdjMjFkZCIsIm5iZiI6MTc3MTIyMzYxMS4xNjMsInN1YiI6IjY5OTJiYTNiZjQxNTRkYTEzZTI4N2ExYyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.cJ5DJ1plBOM6QJA3jbwm1S4fq6pa9n3pN5jn4PMSTmI'
  }
};


useEffect(() => {

  fetch(`https://api.themoviedb.org/3/movie/${category ? category:"now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results))
  .catch(err => console.error(err));

  cardsRef.current.addEventListener('wheel', (e) => {
    e.preventDefault();
    cardsRef.current.scrollLeft += e.deltaY;
  })
}, [])
  return (
    <div className='title-cards'>
      <h2>{title?title:"Popular on Netflix"}</h2>
      <div className="card-list" ref={cardsRef} >
        {apiData.map((card, index) => {
          return  <Link to ={`/player/${card.id}`}className='card' key={index}>
            <img src={`https://image.tmdb.org/t/p/w500`+card.backdrop_path} alt="" />
            <p>{card.original_title}</p>
          </Link>
        })}
      </div>
    </div>
  )
}

export default TitleCards