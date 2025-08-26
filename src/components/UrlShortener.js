import React, { useState } from "react";
import axios from "axios";

function UrlShortener() {
    const [originalUrl, setOriginalUrl] = useState("");
    const [shortUrl, setShortUrl] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!originalUrl) {
            alert("Please enter a valid URL");
            return;
        }
        setLoading(true);
        try {
            const res = await axios.post("http://localhost:5000/api/shorten", { longUrl: originalUrl });
            setShortUrl(res.data.shortUrl);
        } catch (err) {
            console.error(err);
            alert("Error shortening URL");
        }
        setLoading(false);
    };

    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-b from-gray-900 via-gray-800 to-black text-white font-sans">
            
            {/* Header */}
            <header className="py-6 text-center border-b border-gray-700">
                <h1 className="text-4xl font-bold text-blue-400">🔗 Shortify</h1>
                <p className="text-gray-300 mt-2 italic">Making your links short & shareable</p>
            </header>

            {/* Main */}
            <main className="flex-grow flex flex-col items-center justify-center px-4">
                <div className="bg-gray-800 p-6 rounded-2xl shadow-lg w-full max-w-lg">
                    <h2 className="text-2xl font-semibold mb-4 text-center">Shorten Your Link</h2>
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        <input
                            type="url"
                            placeholder="Enter your URL here..."
                            value={originalUrl}
                            onChange={(e) => setOriginalUrl(e.target.value)}
                            className="p-3 rounded-lg border border-gray-600 bg-gray-900 text-white focus:outline-none focus:border-blue-400"
                        />
                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-blue-500 hover:bg-blue-600 transition-colors p-3 rounded-lg font-semibold"
                        >
                            {loading ? "Shortening..." : "Shorten URL"}
                        </button>
                    </form>

                    {shortUrl && (
                        <div className="mt-4 text-center">
                            <p className="text-green-400 mb-2">Your shortened link:</p>
                            <a
                                href={shortUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-400 hover:underline break-all"
                            >
                                {shortUrl}
                            </a>
                        </div>
                    )}
                </div>

                {/* About */}
                <div className="mt-10 max-w-2xl text-center">
                    <h3 className="text-2xl font-bold text-blue-400 mb-2">About Shortify</h3>
                    <p className="text-gray-300 leading-relaxed">
                        Shortify is a simple and fast tool to shrink your long URLs into short, 
                        easy-to-share links. Whether you’re sending links on social media, 
                        emails, or presentations, Shortify keeps it clean and professional.  
                        We believe in making the internet a little tidier — one link at a time.
                    </p>
                </div>
            </main>

            {/* Footer */}
            <footer className="bg-gray-950 text-gray-500 text-center text-sm py-4 border-t border-gray-800">
                <p>
                    ⚖ Disclaimer: Shortify does not allow the shortening of URLs leading to harmful,
                    illegal, or spam content. Use of this service is subject to our terms of use.
                </p>
                <p className="mt-2">&copy; {new Date().getFullYear()} Shortify. All rights reserved.</p>
            </footer>
        </div>
    );
}

export default UrlShortener;