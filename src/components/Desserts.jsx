import React from 'react'


const desserts = [
{id:1, title:'Gulab Jamun', img:'/images/dessert1.jpg'},
{id:2, title:'Rasgulla', img:'/images/dessert2.jpg'},
{id:3, title:'Jalebi', img:'/images/dessert3.jpg'}
]


export default function Desserts(){
return (
<section className="section desserts">
<div className="container">
<h2 className="section-title">Desserts</h2>
<div className="desserts-grid">
{desserts.map(d=> (
<article key={d.id} className="dessert-card card">
<img src={d.img} alt={d.title} loading="lazy"/>
<h4>{d.title}</h4>
</article>
))}
</div>
</div>
</section>
)
}