import { useMusic } from "../contexts/MusicContext";

function AllSongs() {
  const { allSongs, currentTrackIndex, handlePlaySong } = useMusic();

  return (
    <div className="all-songs">
      <h1>All Songs ({allSongs.length})</h1>

      <div className="songs-grid">
        {allSongs.map((song, index) => (
          <div
            key={song.id}
            className="song-card"
            onClick={() => handlePlaySong(song, index)}
          >
            <div className="song-info">
              <h2>{song.title}</h2>
              <p>{song.artist}</p>
              <span>{song.duration}</span>
            </div>

            <div className="play-button">
              {currentTrackIndex === index ? "♪" : "▶"}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AllSongs;
