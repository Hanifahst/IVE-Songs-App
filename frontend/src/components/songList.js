import { useState, useEffect } from "react";
import songsData from "../data/songs";
import Song from "./song";

function SongList() {
    const [favorites, setFavorites] = useState([]);

    const toggleFavorite = async (id, title) => {
        if (favorites.includes(id)) {
            try {
                await fetch(`http://localhost:5000/api/favorites/${id}`, {
                    method: "DELETE"
                });
                setFavorites(prev => prev.filter(fav => fav !== id));
            } catch (error) {
                console.error("Gagal menghapus favorite:", error);
            }
        } else {
            try {
                await fetch("http://localhost:5000/api/favorites", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ id, title })
                });
                setFavorites(prev => [...prev, id]);
            } catch (error) {
                console.error("Gagal menambahkan favorite:", error);
            }
        }
    };

    useEffect(() => {
        const fetchFavorites = async () => {
            try {
                const res = await fetch("http://localhost:5000/api/favorites");
                const data = await res.json();
                setFavorites(data.map(f => f.id));
            } catch (error) {
                console.error("Gagal mengambil data favorites:", error);
            }
        };
        fetchFavorites();
    }, []);

    return (
        <div style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "0px"
        }}>
            <h1>What's your choice?</h1>

            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "20px",
                marginTop: "20px"
            }}>
                {songsData.map(song => (
                    <Song
                        key={song.id}
                        title={song.title}
                        image={song.image}
                        isFavorite={favorites.includes(song.id)}
                        toggleFavorite={() => toggleFavorite(song.id, song.title)}
                    />
                ))}
            </div>

            <h3 style={{ marginTop: "30px" }}>⭐ Your Favorite Songs ⭐</h3>
            {songsData
                .filter(song => favorites.includes(song.id))
                .map(song => (
                    <p key={song.id}>{song.title}</p>
                ))}
        </div>
    );
}

export default SongList;