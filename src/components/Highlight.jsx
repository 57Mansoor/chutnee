import React from 'react'


export default function Highlight(){
return (
<section className="section highlight">
<div className="container highlight-inner">
<div className="highlight-card animate-fade">
<div className="left">
<h3>Best Seller: ChutNee Special</h3>
<p>Our signature chutney platter with freshly baked snacks.</p>
<button className="btn primary">Order the Platter</button>
</div>
<div className="right">
<img src="/images/highlight.png" alt="highlight" loading="lazy"/>
</div>
</div>
</div>
</section>
)
}