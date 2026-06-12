import React from 'react';
export default function Header() {
  return (
    <header>
      <div className="container header-flex">
        <h1 id="logo">
          Ks<span>Tech</span>
        </h1>

        <nav>
          <ul>
            <li><a href="#">Início</a></li>
            <li><a href="#">Cursos</a></li>
            <li><a href="#">Ebooks</a></li>
            <li><a href="#">Contato</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}