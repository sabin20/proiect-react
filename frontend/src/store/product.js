import { create } from "zustand";

export const useProductStore = create((set) => ({
  products: [],
  setProducts: (products) => set({ products }),

  createProduct: async (newProduct) => {
    if (!newProduct.name || !newProduct.image || !newProduct.price) {
      return { success: false, message: "Please fill in all fields." };
    }

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProduct),
      });

      if (!res.ok) {
        throw new Error(`Server responded with status ${res.status}`);
      }

      const data = await res.json();
      // Presupunem că serverul returnează { success, data: { _id, name, price, image } }
      set((state) => ({ products: [...state.products, data.data] }));

      return { success: true, message: "Product created successfully" };
    } catch (error) {
      console.error("Error in createProduct:", error);
      return { success: false, message: error.message };
    }
  },

  fetchProducts: async () => {
    try {
      const res = await fetch("/api/products");
      if (!res.ok) {
        throw new Error(`Server responded with status ${res.status}`);
      }
      const data = await res.json();
      // Presupunem că serverul returnează { success, data: [ ... ] }
      set({ products: data.data });
    } catch (error) {
      console.error("Error in fetchProducts:", error);
      // Poți da un fallback: set({ products: [] });
    }
  },

  deleteProduct: async (id) => {
    try {
      const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
      const data = await res.json();

      if (!data.success) {
        return { success: false, message: data.message };
      }

      set((state) => ({
        products: state.products.filter((prod) => prod._id !== id),
      }));

      return { success: true, message: data.message };
    } catch (error) {
      console.error("Error in deleteProduct:", error);
      return { success: false, message: error.message };
    }
  },

  // Funcție de actualizare a produsului
  updateProduct: async (pid, updatedProduct) => {
    try {
      const res = await fetch(`/api/products/${pid}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedProduct),
      });
      const data = await res.json();

      if (!data.success) {
        return { success: false, message: data.message };
      }

      // Actualizăm produsul în array (substituim obiectul vechi cu cel nou)
      set((state) => ({
        products: state.products.map((product) =>
          product._id === pid ? data.data : product
        ),
      }));

      return { success: true, message: "Product updated successfully" };
    } catch (error) {
      console.error("Error in updateProduct:", error);
      return { success: false, message: error.message };
    }
  },
}));
