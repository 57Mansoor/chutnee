import React from 'react'


export default function Footer(){
return (
<footer className="site-footer">
<div className="container footer-inner">
<p>© {new Date().getFullYear()} ChutNee — All rights reserved</p>
<div className="socials">Instagram • Facebook • Twitter</div>
</div>
</footer>
)
}