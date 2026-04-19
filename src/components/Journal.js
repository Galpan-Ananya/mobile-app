export default function Journal() {
    return (
        <section className="journal">
            <div className="journal-header">
                <h2>The Bloom Journal</h2>
                <p>Discover expert insights, mindful tips, and guided practices to help you find balance and inner peace—one breath at a time.</p>
            </div>

            <div className="featured-article">
                <div className="f-article-img">
                    <img src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80" alt="Featured Article - Calm Mind" className="img-pulse" />
                </div>
                <div className="f-article-content">
                    <span className="article-badge">LATEST ARTICLE</span>
                    <h3>A Simple Habit for a Calmer Mind</h3>
                    <a href="#" className="btn-article">Read article</a>
                </div>
            </div>

            <div className="article-grid">
                <div className="article-card">
                    <img src="https://framerusercontent.com/images/RFVKdlAONU3NkxzQm1vVOs4ks.png?scale-down-to=512" alt="Sleep Meditation" />
                    <div className="article-text">
                        <h3>How to Use Meditation for Better Sleep</h3>
                    </div>
                </div>
                <div className="article-card">
                    <img src="https://framerusercontent.com/images/JvkqLFd17wuhUQFTUQADM4OzXcQ.png?scale-down-to=512" alt="Morning Routine" />
                    <div className="article-text">
                        <h3>How to Create a Mindful Morning Routine</h3>
                    </div>
                </div>
                <div className="article-card">
                    <img src="https://framerusercontent.com/images/JdOLTJxpcCuDw1tNrj3MwQ5psA.png?scale-down-to=512" alt="Release Stress" />
                    <div className="article-text">
                        <h3>How to Release Stress and Find Inner Peace</h3>
                    </div>
                </div>
            </div>
        </section>
    );
}
