import React, { useState, useEffect } from 'react';
import './../App.css';
import Header from './Header';
import { useNavigate } from "react-router-dom";


function MusicItem({ item }) {
    const Navigate = useNavigate();
    function handleClickDetail(id) {
    Navigate(`/detail/${id}`);
}
  return (
    <div className="MusicList">
      {item && item.length > 0 ? item.map((itm, index) => (
        <div key={index} className="MusicItem" onClick={()=>handleClickDetail(itm.id)}>

          <img 
            src={
              itm.album?.images?.[0]?.url || // kalau track
              itm.images?.[0]?.url           // kalau album
            } 
            alt={itm.name} 
            className="AlbumArt" 
          />
          <div className="MusicInfo">
            <h3>{itm.name}</h3>
            <p>
              {(itm.artists || itm.album?.artists || [])
                .map(artist => artist.name)
                .join(", ")}
            </p>
          </div>
        </div>
      )) : "Loading..."}
    </div>
  );
}

function NewRelease({getSpotifyToken}) {
  const [tracks, setTracks] = useState([]);

  useEffect(() => {
    getSpotifyToken().then(token => {
 fetch("https://api.spotify.com/v1/browse/new-releases?limit=10", {
  headers: { Authorization: "Bearer " + token }
})
  .then(res => res.json())
  .then(data => setTracks(data.albums.items))
  .catch(err => console.error(err));
    },[getSpotifyToken]);
  });

  return (
   <MusicItem item={tracks} />
  );
}
function SearchResultsTracks({ search, searchName }) {
  return (
    <>  
    <h2 className='TitleName'>Result Search ({searchName})</h2>
    <MusicItem item={search} />
    </>
  );
}

function BannerHero({getSpotifyToken, setSearch, setSearchName}) {
  const [query, setQuery] = useState("");
  const handleSearch = async (e) => {

    e.preventDefault();
    if (!query) {
      setSearch([]); 
    }else{
      setSearchName(query);
    const token = await getSpotifyToken();
    fetch(`https://api.spotify.com/v1/search?q=${encodeURIComponent(query)}&type=track&limit=10`, {
      headers: { Authorization: "Bearer " + token }
    })
      .then(res => res.json())
      .then(data => {
        if (data.tracks) {
          setSearch(data.tracks.items);
          console.log("Search results:", data.tracks.items);
        } else {
          setSearch([]);
        }
      },[getSpotifyToken])
      .catch(err => console.error(err));
  }
}
  return(
     <div className="BannerHero">
      <div className='BannerText'> 
        <h1>Welcome to Box Music</h1>
      <p>Your gateway to endless music discovery</p>
        </div> 
        <div className='SearchBar'>
          <form onSubmit={handleSearch}>
        <input 
        type="text" 
        placeholder="Search for songs, artists, albums..." 
        value={query}
        onChange={e => setQuery(e.target.value)}
        className="SearchInput" />
        <button type="submit" className="SearchButton">Search</button>
          </form>
        </div>
    </div>
  );
}
function Content({getSpotifyToken}) {
  const [search, setSearch] = useState([]);
  const [searchName, setSearchName] = useState("");

  return (
    <>
      <BannerHero getSpotifyToken={getSpotifyToken} setSearch={setSearch} setSearchName={setSearchName} />
      
        
        {search.length > 0 ?
        <SearchResultsTracks search={search} searchName={searchName} />
        : null
         }
       
        <>
          <h2 className='TitleName'>New Release</h2>
          <NewRelease getSpotifyToken={getSpotifyToken}/>
        </>
      
    </>
  );
}
function Home({getSpotifyToken}) {
  return (
   <div className="Container">
    <Header />
    <Content getSpotifyToken={getSpotifyToken } />
      </div>
  );
}

export default Home;