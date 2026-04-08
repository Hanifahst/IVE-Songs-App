import SongList from "./components/songList";

function App() {
  return (
    <div>
      <h1 style={{
          fontSize: "50px",
          textAlign: "center",
          fontFamily: "Telma-Bold",       
          marginTop: "20px",         
          color: "#333"
      }}>
         IVE's Song App
      </h1>
      <SongList />
    </div>
  );
}

export default App;