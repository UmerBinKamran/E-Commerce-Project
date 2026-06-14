// Shopping Cart Module
const cart = (() => {
  const STORAGE_KEY = 'shopHub_cart';

  const getItems = () => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  };

  const saveItems = (items) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    updateCartCount();
  };

  const addProduct = (product) => {
    const items = getItems();
    items.push(product);
    saveItems(items);
  };

  const removeProduct = (index) => {
    const items = getItems();
    items.splice(index, 1);
    saveItems(items);
  };

  const clear = () => {
    localStorage.removeItem(STORAGE_KEY);
    updateCartCount();
  };

  const getTotal = () => {
    const items = getItems();
    return items.reduce((total, item) => total + item.price, 0);
  };

  const updateCartCount = () => {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
      cartCount.textContent = getItems().length;
    }
  };

  const init = () => {
    updateCartCount();

    const cartLink = document.getElementById('cartLink');
    if (cartLink) {
      cartLink.addEventListener('click', (e) => {
        e.preventDefault();
        if (auth.isLoggedIn()) {
          router.navigate('cart');
        } else {
          showMessage('Please login to view your cart', 'info');
          router.navigate('login');
        }
      });
    }
  };

  return {
    addProduct,
    removeProduct,
    clear,
    getItems,
    getTotal,
    init,
    updateCartCount,
  };
})();
