import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Footer from './components/Footer';
import ProductCard from './components/ProductCard';

const products = [
{
id: 1,
title: "React de A a Z",
tag: "Curso Online",
description: "Domine a biblioteca mais popular do mercado, do zero ao profissional.",
price: 199.90,
imageUrl: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=400&auto=format&fit=crop"
},
{
id: 2,
title: "Guia de CSS Moderno",
tag: "Ebook",
description: "Flexbox, Grid, Animações e as melhores práticas para layouts incríveis.",
price: 49.90,
imageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=400&auto=format&fit=crop"
},
{
id: 3,
title: "Node.js Escalável",
tag: "Curso Online",
description: "Construa APIs robustas e de alta performance com Node.js e TypeScript.",
price: 249.90,
imageUrl: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?q=80&w=400&auto=format&fit=crop"
},
{
id: 4,
title: "UI/UX para Desenvolvedores",
tag: "Ebook",
description: "Princípios de design essenciais para criar interfaces bonitas e intuitivas.",
price: 79.90,
imageUrl: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?q=80&w=400&auto=format&fit=crop"
}
];

export default function App() {
  return (
    <>
      <Header />

      <main className="container">
        <Hero />

        <section className="products">
          <div className="product-grid">
            {products.map(product => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}