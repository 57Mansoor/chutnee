import React from 'react'


const drinks = [
{id:1, title:'Masala Chai', price:'₹79', img:'/images/drink1.jpg'},
{id:2, title:'Filter Coffee', price:'₹89', img:'/images/drink2.jpg'},
{id:3, title:'Lassi', price:'₹99', img:'/images/drink3.jpg'}
]


export default function Drinks(){
return (
<section className="section drinks">
<div className="container">
<h2 className="section-title">Popular Drinks</h2>
<div className="drinks-grid">
{drinks.map(d => (
<article key={d.id} className="card drink-card">
<div className="media"><img src={d.img} alt={d.title} loading="lazy"/></div>
<div className="body">
<h3>{d.title}</h3>
<p className="muted">{d.price}</p>
</div>
</article>
))}
</div>
</div>
</section>
)
}