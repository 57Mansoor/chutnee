import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Drinks from './components/Drinks'
import Highlight from './components/Highlight'
import Interior from './components/Interior'
import Menu from './components/Menu'
import Promotions from './components/Promotions'
import Desserts from './components/Desserts'
import Footer from './components/Footer'


export default function App(){
return (
<div className="app-root">
<Navbar />
<main>
<Hero />
<Drinks />
<Highlight />
<Interior />
<Menu />
<Promotions />
<Desserts />
</main>
<Footer />
</div>
)
}