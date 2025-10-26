import React from 'react'


export default function Hero(){
return (
<section className="hero">
<div className="container hero-inner">
<div className="hero-text">
<h1>Experience authentic Chutneys &amp; Snacks</h1>
<p>Freshly made, hand-crafted flavours. Order now or explore our menu.</p>
<div className="hero-ctas">
<button className="btn primary">Order Now</button>
<button className="btn outline">View Menu</button>
</div>
</div>
<div className="hero-media">
<div className="hero-card animate-pop">
<img src="/images/hero.jpg" alt="hero" loading="lazy" />
</div>
</div>
</div>
</section>
)
}