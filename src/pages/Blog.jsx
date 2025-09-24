import React from "react";
import "./Blog.css";

export default function Blog() {
  return (
    <div className="blog-page">
      <aside className="sidebar">
        <div className="sidebar-top">
          <div className="sidebar-brand">Style Naija</div>

          <div className="currently-trending">
            <h3>Currently trending</h3>
            <div className="trending-thumbs">
              <img src="/assets/trend1.jpg" alt="trend1" />
              <img src="/assets/trend2.jpg" alt="trend2" />
              <img src="/assets/trend3.jpg" alt="trend3" />
              <img src="/assets/trend4.jpg" alt="trend4" />
            </div>
          </div>
        </div>

        <div className="featured-card">
          <img src="/assets/feature1.jpg" alt="feature" className="feature-img" />
          <div className="featured-text">
            <h4>The best mini and midi dress styles for different bodies</h4>
            <p className="excerpt">
              Mini dresses are a forever favorite. They’re flirty, fun, and versatile. This makes them perfect for brunch dates, rooftop parties, or that spontaneous night out.
            </p>
            <button className="read-btn">Read the post</button>
          </div>
        </div>

        <div className="small-grid">
          <div className="grid-item">
            <img src="/assets/grid1.jpg" alt="g1" />
            <h5>How to style black clothes</h5>
            <button className="read-btn small">Read the post</button>
          </div>

          <div className="grid-item">
            <img src="/assets/grid2.jpg" alt="g2" />
            <h5>How to wear purple</h5>
            <button className="read-btn small">Read the post</button>
          </div>

          <div className="grid-item">
            <img src="/assets/grid3.jpg" alt="g3" />
            <h5>Summer dress ideas</h5>
            <button className="read-btn small">Read the post</button>
          </div>
        </div>
      </aside>

      <main className="post-main">
        <h1 className="post-title">The best everyday bags!</h1>

        <div className="meta-box">
          <p>
            A requested round-up of the best everyday tote bags that are versatile and timeless. If you've been feeling torn on whether to invest in a designer bag or something more price-pointed, this round up will help solve your problem!
          </p>
        </div>

        <article className="post-body">
          <p>
            Whether you're commuting in Lagos, packing your laptop and a lip balm (you know I love them), or hopping on a plane, these totes carry it all while looking very pulled together.
          </p>

          <h2 className="section-heading">If You're Thinking About Buying A New Bag</h2>
          <ul className="bullet-list">
            <li><strong>Can it work across all seasons?</strong> Think about fabric, structure, and color.</li>
            <li><strong>Will it hold up to wear?</strong> Look for high-quality leather, coated canvas, or durable materials that won’t show every scratch.</li>
            <li><strong>Does it match your style now—and later?</strong> A versatile tote should age with your wardrobe, not against it.</li>
          </ul>

          <h2 className="section-heading">The Best Everyday Tote Bags At Different Price Points</h2>

          <p>Here's an edit of versatile totes that are chic, practical, and should be in the running for the best everyday tote bag!</p>

          <div className="post-image">
            <img src="/assets/post-large.jpg" alt="post large" />
          </div>

          <p>Totes that balance form and function stand out. Choose a neutral color if you want maximum outfit compatibility; choose a structured design if you carry heavier items daily.</p>

          <h3 className="section-sub">How I test a bag</h3>
          <p>I put each bag through a week-long real-world test: commuting, running errands, and a night out. I pay attention to handles, weight distribution, and internal organization.</p>

          <p className="closing">If you want direct links to each of the styles shown here, let me know which price bracket you're aiming for and I'll list my top picks.</p>
        </article>
      </main>
    </div>
  );
}
