import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Home from "./page/Home";
import DetailSong from "./page/DetailSong";

const client_id = '87dbe5a9172b417e863a05d7bdcf6654';
const client_secret = '2b5011a169374d3dba39226759fc4158';

async function getSpotifyToken() {
  const response = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Authorization': 'Basic ' + btoa(client_id + ':' + client_secret)
    },
    body: 'grant_type=client_credentials'
  });
  const data = await response.json();
 return data.access_token; // Return the token
}
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home getSpotifyToken={getSpotifyToken} />} />
        <Route path="/detail/:id" element={<DetailSong getSpotifyToken={getSpotifyToken} />} />
      </Routes>
    </Router>
  );
}

export default App;
