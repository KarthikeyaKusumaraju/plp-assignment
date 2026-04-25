(function () {
  //  Double load guard
  if (window.__plpLoaded) return;
  window.__plpLoaded = true;

  var plp = {

    state: {
      products: [],
      cart: new Map(),
      isDrawerOpen: false
    },

    // Selectors 
    selectors: {
      grid: "[data-grid-mount]",
      drawer: "[data-drawer-mount]",
      cartBtn: "[data-cart-toggle]",
      cartCount: "[data-cart-count]",
      toast: "[data-toast]",
      addBtn: ".plpAddBtn",
      incBtn: ".inc",
      decBtn: ".dec",
      closeBtn: ".plpCloseBtn",
      variantSelect: ".plpVariantSelect"
    },

    //--------------------------------------------------
    init: function () {
      if (!window.shopifyLiquidValuesPLP) {
        console.error("Missing data");
        return;
      }

      this.state.products = window.shopifyLiquidValuesPLP.products;

      document.querySelector("[data-collection-title]").textContent = "Drinkware";
      document.querySelector("[data-collection-subtitle]").textContent = "Small-batch ceramics and glassware.";

      this.render.grid();
      this.render.drawer();
      this.bindEvents();
    },

    //--------------------------------------------------
    render: {

      grid: function () {
        var grid = document.querySelector(plp.selectors.grid);
        if (!grid) return;

        grid.innerHTML = plp.state.products.map(function (product) {
          return `
            <div class="plpCard">
              <div class="plpImage"></div>

              <div class="plpCardBody">
                <h3>${product.name}</h3>
                <p class="price">₹${product.price}</p>

                <select class="plpVariantSelect">
                  ${product.variants.map(function (v) {
                    return `<option value="${v.id}">${v.name}</option>`;
                  }).join("")}
                </select>

                <button class="plpAddBtn" data-product-id="${product.id}">
                  Add
                </button>
              </div>
            </div>
          `;
        }).join("");
      },

      drawer: function () {
        var drawer = document.querySelector(plp.selectors.drawer);
        if (!drawer) return;

        drawer.innerHTML = `
          <div class="plpDrawerOverlay ${plp.state.isDrawerOpen ? "open" : ""}">
            <div class="plpDrawerPanel">
              <button class="plpCloseBtn">X</button>
              <h2>Cart</h2>

              ${plp.render.cartItems()}

              <p>Total: ₹${plp.getTotal()}</p>
            </div>
          </div>
        `;
      },

      cartItems: function () {
        if (plp.state.cart.size === 0) return "<p>Cart is empty</p>";

        var html = "";

        plp.state.cart.forEach(function (item, key) {
          var product = plp.getProductById(item.productId);
          var variant = product.variants.find(function (v) {
            return v.id == item.variantId;
          });

          html += `
            <div class="plpCartItem">
              <p>${product.name} - ${variant.name}</p>
              <p>₹${variant.price}</p>

              <button class="inc" data-key="${key}">+</button>
              ${item.qty}
              <button class="dec" data-key="${key}">-</button>
            </div>
          `;
        });

        return html;
      }
    },

    //--------------------------------------------------
    bindEvents: function () {
      var self = this;

      document.addEventListener("click", function (e) {

        // ADD TO CART
        var addBtn = e.target.closest(self.selectors.addBtn);
        if (addBtn) {
          var productId = addBtn.dataset.productId;
          var select = addBtn.parentElement.querySelector(self.selectors.variantSelect);
          var variantId = select.value;

          self.addToCart(productId, variantId);
          self.showToast("Added to cart");
        }

        // OPEN DRAWER
        if (e.target.closest(self.selectors.cartBtn)) {
          self.state.isDrawerOpen = true;
          self.render.drawer();
        }

        // CLOSE DRAWER
        if (e.target.closest(self.selectors.closeBtn)) {
          self.state.isDrawerOpen = false;
          self.render.drawer();
        }

        // OVERLAY CLOSE
        if (e.target.classList.contains("plpDrawerOverlay")) {
          self.state.isDrawerOpen = false;
          self.render.drawer();
        }

        // INCREASE
        var inc = e.target.closest(self.selectors.incBtn);
        if (inc) {
          var item = self.state.cart.get(inc.dataset.key);
          item.qty++;
          self.render.drawer();
          self.updateCartCount();
        }

        // DECREASE
        var dec = e.target.closest(self.selectors.decBtn);
        if (dec) {
          var item = self.state.cart.get(dec.dataset.key);
          item.qty--;

          if (item.qty <= 0) {
            self.state.cart.delete(dec.dataset.key);
          }

          self.render.drawer();
          self.updateCartCount();
        }

      });

      // ESC KEY
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
          self.state.isDrawerOpen = false;
          self.render.drawer();
        }
      });
    },

    //--------------------------------------------------
    addToCart: function (productId, variantId) {
      var key = productId + "::" + variantId;

      if (this.state.cart.has(key)) {
        this.state.cart.get(key).qty++;
      } else {
        this.state.cart.set(key, {
          productId: productId,
          variantId: variantId,
          qty: 1
        });
      }

      this.updateCartCount();
    },

    updateCartCount: function () {
      var total = 0;

      this.state.cart.forEach(function (item) {
        total += item.qty;
      });

      document.querySelector(plp.selectors.cartCount).textContent = total;
    },

    getProductById: function (id) {
      return this.state.products.find(function (p) {
        return p.id == id;
      });
    },

    getTotal: function () {
      var total = 0;

      this.state.cart.forEach(function (item) {
        var product = plp.getProductById(item.productId);
        var variant = product.variants.find(function (v) {
          return v.id == item.variantId;
        });

        total += item.qty * variant.price;
      });

      return total;
    },

    showToast: function (msg) {
      var t = document.querySelector(plp.selectors.toast);
      if (!t) return;

      t.textContent = msg;
      t.classList.add("show");

      setTimeout(function () {
        t.classList.remove("show");
      }, 2000);
    }

  };

  //expose for debugging
  window.plpApp = plp;

  plp.init();

})();