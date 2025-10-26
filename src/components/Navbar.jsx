import React from 'react'


export default function Navbar(){
return (
<header className="nav">
<div className="container nav-inner">
<div className="brand">ChutNee</div>
<nav className="nav-actions">
<button className="nav-btn">Menu</button>
<button className="nav-btn primary">Order</button>
</nav>
</div>
</header>
)
}