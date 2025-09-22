import type { CSSProperties } from "react";

const firtsName = 'Luis';
const lastName = 'Sierra';

const favoriteGames = ['Elden Ring', 'Smash', 'Final Fantasy' ];
const isActive = true;

const adress = {
    zipCode: 'ABC-123',
    country: 'Canadá'
}



export function MyAwesomeApp(){

    return (
        <>
          <h1>{ firtsName }</h1>
          <h3>{ lastName }</h3>

          <p>{ favoriteGames.join(', ') }</p>
          <p>{2 + 2}</p>

          <p>{ isActive.toString() }</p>
          <p>{ JSON.stringify(adress) }</p>
        </>

    )
}