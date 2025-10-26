import React from 'react'


const menu = [
{id:1, title:'Paneer Tikka', price:'₹249', img:'/images/food1.jpg'},
{id:2, title:'Samosa', price:'₹69', img:'/images/food2.jpg'},
{id:3, title:'Vada Pav', price:'₹89', img:'/images/food3.jpg'},
{id:4, title:'Dosa', price:'₹159', img:'/images/food4.jpg'}
]


export default function Menu(){
return (
<section className="section menu">
<div className="container">
<h2 className="section-title">Our Menu</h2>
<div className="menu-grid">
{menu.map(item => (
<article className="card menu-card" key={item.id}>
<img src={item.img} alt={item.title} loading="lazy"/>
<div className="menu-body">
<h4>{item.title}</h4>
<p className="muted">{item.price}</p>
</div>
</article>
))}
</div>
</div>
</section>
)
}