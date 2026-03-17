# Pura Belleza – E-commerce React

## Repositorio

https://github.com/Kevingamarra/ProyectoFinal-React-Gamarra

---

## Descripción

Pura Belleza es una **Single Page Application (SPA) de e-commerce** desarrollada con **React + Vite**.  
La aplicación permite visualizar un catálogo de productos de cosmética, ver el detalle de cada producto, agregar productos al carrito y finalizar la compra.

Los productos se obtienen dinámicamente desde **Firebase Firestore** y al confirmar una compra se genera una **orden en la base de datos**.

---

## Tecnologías utilizadas

- React
- Vite
- React Router
- Context API
- Firebase Firestore
- Bootstrap
- Swiper.js

---

## Funcionalidades

- Catálogo dinámico de productos desde Firestore
- Vista de detalle de productos
- Carrito de compras con Context API
- Selección de cantidad con ItemCount
- Generación de órdenes en Firestore
- Checkout vía WhatsApp
- Navegación con React Router
- Renderizado condicional (carrito vacío, loaders, etc.)

---

## Instalación

Clonar el repositorio:

git clone https://github.com/Kevingamarra/ProyectoFinal-React-Gamarra.git

Instalar dependencias:

npm install

Ejecutar el proyecto:

npm run dev

---

## Base de datos

La aplicación utiliza **Firebase Firestore** con dos colecciones principales:

products → catálogo de productos  
orders → órdenes generadas al finalizar una compra

---

## Autor

Kevin Gamarra  
Proyecto final desarrollado para el curso de **React**.

