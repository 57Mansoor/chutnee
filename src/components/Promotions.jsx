import React from 'react'


const promos = [
{id:1, title:'Monsoon Offer', img:'/images/promo1.jpg'},
{id:2, title:'Weekend Brunch', img:'/images/promo2.jpg'}
]


export default function Promotions(){
return (
<section className="section promos">
<div className="container">
<h2 className="section-title">Promotions &amp; Articles</h2>
<div className="promos-grid">
{promos.map(p=> (
<article key={p.id} className="promo-card">
<img src={p.img} alt={p.title} loading="lazy"/>
<h4>{p.title}</h4>
</article>
))}
</div>
</div>
</section>
)
}