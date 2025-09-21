import { useParams } from "react-router-dom";
import { useState, useEffect } from 'react';
import './../App.css';
import Header from './Header';

function BannerHero({ nameSong }) {
    return (
        <div className="BannerHero">
        <div className="BannerText">
          <h1>Detail Song Page {nameSong}</h1>
          <p>Detail your favorite song here</p>
          </div>
        </div>
    );
}

function Details({ song }) {
    console.log(song);
    return (
        <div className="Details">
            <h2>{song.name || "Loading..."}</h2>
            <img 
                src={song.album?.images?.[0]?.url || ""} 
                alt={song.name || "Album Art"}
                className="DetailAlbumArt"
            />
            <p> 
                Artists: {(song.artists || []).map(artist => artist.name).join(", ") || "Loading..."}
            </p>
            <p>Album: {song.album?.name || "Loading..."}</p>
            <p>Release Date: {song.album?.release_date || "Loading..."}</p>
            <p>Popularity: {song.popularity || "Loading..."}</p>
            {song.preview_url ? (
                <audio controls>
                    <source src={song.preview_url} type="audio/mpeg" />
                    Your browser does not support the audio element.
                </audio>
            ) : (
                <p>No preview available</p>
            )}
        </div>
    );
}

function DetailSong({getSpotifyToken}) {
    console.log(getSpotifyToken);
    const { id } = useParams();
    const [song, setSong] = useState([]);
    useEffect(() => {
        getSpotifyToken().then(token => {
            fetch(`https://api.spotify.com/v1/tracks/${id}`, {
                headers: { Authorization: "Bearer " + token }
            })
            .then(res => res.json())
            .then(data => setSong(data))
            .catch(err => console.error(err));
            
        });
    }, [id, getSpotifyToken]);
    

    return (
        <>
        <div className="Container">
        <Header />
        <BannerHero nameSong={song.name} />
        <Details song={song} />
        </div>
        </>
    );
}

export default DetailSong;