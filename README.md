# Product Listing Page (PLP)

## Overview

This project is a Product Listing Page with a cart drawer built using vanilla JavaScript, HTML, and CSS.

It follows a modular architecture inspired by Shopify theme extensions, where data is injected into the window object and UI is rendered dynamically.

---

## Features

* Product grid with variant selection
* Add to cart functionality
* Cart drawer with quantity controls
* Dynamic total price calculation
* Toast notifications
* Event delegation for performance
* State-driven UI rendering

---

## Tech Approach

* Used an IIFE (Immediately Invoked Function Expression) to encapsulate logic
* Maintained a centralized state object for products, cart, and UI state
* Used a Map data structure for efficient cart management
* All UI updates are derived from state using render functions
* Event delegation used instead of attaching multiple listeners

---

## Time Spent

Approximately 4–6 hours

---

## Improvements (if given more time)

* Persist cart using localStorage
* Improve UI animations and transitions
* Add better accessibility (ARIA roles, focus management)
* Handle API integration instead of static data

---

## Cart Persistence Strategy

I would store the cart state in localStorage and rehydrate it on page load. This ensures the cart is preserved across sessions.

---

## Shopify Integration Approach

In a real Shopify environment, product data would be injected via Liquid into the window object. The frontend JavaScript would remain mostly unchanged, rendering UI based on injected data.

---

## How to Run

1. Clone the repository
2. Open index.html in browser or use Live Server
