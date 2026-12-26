import React, { useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Search,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { toast } from "sonner";
import {
  addProduct,
  updateProduct,
  deleteProduct,
  resetCatalog,
} from "../../store/slices/productsSlice";

const EMPTY_FORM = {
  name: "",
  sku: "",
  category: "Outerwear",
  gender: "Men",
  brand: "KOVA ATELIER",
  collection: "Monolith AW26",
  material: "100% Virgin Wool",
  care: "Dry clean only.",
  price: 220,
  discountPrice: "",
  countInStock: 15,
  sizes: "S, M, L, XL",
  colors: "Black, Charcoal",
  description: "",
  imageUrl:
    "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=900&q=85",
};

const PAGE_SIZE = 8;

const AdminProductsPage = () => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.items);

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [page, setPage] = useState(1);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCat =
        categoryFilter === "All" || p.category === categoryFilter;
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [products, search, categoryFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      sku: product.sku,
      category: product.category,
      gender: product.gender,
      brand: product.brand,
      collection: product.collection,
      material: product.material,
      care: product.care,
      price: product.price,
      discountPrice: product.discountPrice ?? "",
      countInStock: product.countInStock,
      sizes: product.sizes.join(", "),
      colors: product.colors.join(", "),
      description: product.description,
      imageUrl: product.images[0]?.url || "",
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      name: form.name.trim(),
      sku: form.sku.trim() || `KV-AW26-${Math.floor(100 + Math.random() * 900)}`,
      category: form.category,
      gender: form.gender,
      brand: form.brand.trim() || "KOVA ATELIER",
      collection: form.collection.trim() || "Monolith AW26",
      material: form.material.trim(),
      care: form.care.trim(),
      price: Number(form.price),
      discountPrice: form.discountPrice ? Number(form.discountPrice) : null,
      countInStock: Number(form.countInStock),
      sizes: form.sizes
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      colors: form.colors
        .split(",")
        .map((c) => c.trim())
        .filter(Boolean),
      description: form.description.trim(),
      images: [
        {
          url:
            form.imageUrl.trim() ||
            "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=900&q=85",
          alt: form.name.trim(),
        },
      ],
    };

    if (editingId) {
      dispatch(updateProduct({ id: editingId, ...payload }));
      toast.success("Product updated.");
    } else {
      dispatch(addProduct(payload));
      toast.success("New piece added to catalog.");
    }
    setModalOpen(false);
  };

  const handleDelete = (product) => {
    dispatch(deleteProduct(product.id));
    toast(`Deleted "${product.name}".`);
  };

  return (
    <div className="space-y-8">
      <div className="pb-6 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="font-mono-num text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
            Inventory Management
          </div>
          <h1 className="font-display text-4xl mt-1">
            Products ({products.length})
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              dispatch(resetCatalog());
              toast("Demo catalog restored.");
            }}
            className="px-4 py-2.5 border border-[var(--border)] text-xs uppercase tracking-[0.14em] text-[var(--muted)] hover:text-[var(--ink)] hover:border-[var(--ink)] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Reset Seed</span>
          </button>
          <button
            type="button"
            onClick={openCreate}
            className="px-5 py-2.5 bg-[var(--cta-bg)] text-[var(--cta-ink)] text-xs uppercase tracking-[0.16em] inline-flex items-center gap-1.5 hover:opacity-90 cursor-pointer"
          >
            <Plus className="w-4 h-4" strokeWidth={1.5} />
            <span>Add Piece</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px] max-w-sm">
          <Search
            className="w-3.5 h-3.5 text-[var(--muted)] absolute left-3 top-1/2 -translate-y-1/2"
            strokeWidth={1.5}
          />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search by title or SKU..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-[var(--bg)] border border-[var(--border)] focus:outline-none focus:border-[var(--ink)]"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => {
            setCategoryFilter(e.target.value);
            setPage(1);
          }}
          className="px-3 py-2 text-xs bg-[var(--bg)] border border-[var(--border)] focus:outline-none focus:border-[var(--ink)] cursor-pointer"
        >
          <option value="All">All Categories</option>
          <option value="Outerwear">Outerwear</option>
          <option value="Top Wear">Top Wear</option>
          <option value="Bottom Wear">Bottom Wear</option>
          <option value="Knitwear">Knitwear</option>
          <option value="Accessories">Accessories</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto border border-[var(--border)]">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-[var(--surface)] border-b border-[var(--border)] text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
              <th className="py-3.5 px-4 font-medium">Piece</th>
              <th className="py-3.5 px-4 font-medium">SKU</th>
              <th className="py-3.5 px-4 font-medium">Category</th>
              <th className="py-3.5 px-4 font-medium">Price</th>
              <th className="py-3.5 px-4 font-medium">Stock</th>
              <th className="py-3.5 px-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {paginated.map((product) => (
              <tr key={product.id} className="hover:bg-[var(--surface)]">
                <td className="py-3 px-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={product.images[0]?.url}
                      alt={product.name}
                      className="w-10 h-12 object-cover bg-[var(--surface-alt)] border border-[var(--border)] shrink-0"
                    />
                    <div>
                      <div className="font-medium text-sm">{product.name}</div>
                      <div className="text-[11px] text-[var(--muted)]">
                        {product.gender} · {product.material}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4 font-mono-num text-[var(--muted)]">
                  {product.sku}
                </td>
                <td className="py-3 px-4">{product.category}</td>
                <td className="py-3 px-4 font-mono-num">
                  {product.discountPrice ? (
                    <div className="flex items-center gap-2">
                      <span className="text-[var(--accent)] font-bold">
                        ${product.discountPrice}
                      </span>
                      <span className="line-through text-[var(--muted)]">
                        ${product.price}
                      </span>
                    </div>
                  ) : (
                    <span>${product.price}</span>
                  )}
                </td>
                <td className="py-3 px-4 font-mono-num">
                  {product.countInStock}
                </td>
                <td className="py-3 px-4 text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openEdit(product)}
                      aria-label="Edit product"
                      className="p-1.5 border border-[var(--border)] hover:border-[var(--ink)] cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(product)}
                      aria-label="Delete product"
                      className="p-1.5 border border-[var(--border)] text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-2">
          <span className="font-mono-num text-xs text-[var(--muted)]">
            PAGE {safePage} OF {totalPages}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => setPage((p) => p - 1)}
              className="p-2 border border-[var(--border)] disabled:opacity-35 hover:border-[var(--ink)] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              disabled={safePage === totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="p-2 border border-[var(--border)] disabled:opacity-35 hover:border-[var(--ink)] cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      )}

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/60"
            onClick={() => setModalOpen(false)}
          />
          <div className="relative z-10 w-full max-w-2xl bg-[var(--bg)] border border-[var(--border)] p-6 sm:p-8 max-h-[90vh] overflow-y-auto space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-[var(--border)]">
              <h2 className="font-display text-3xl">
                {editingId ? "Edit Garment" : "Add New Garment"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block uppercase tracking-wider text-[var(--muted)] mb-1">
                    Product Title
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)] focus:outline-none focus:border-[var(--ink)]"
                  />
                </div>
                <div>
                  <label className="block uppercase tracking-wider text-[var(--muted)] mb-1">
                    SKU
                  </label>
                  <input
                    type="text"
                    value={form.sku}
                    onChange={(e) => setForm({ ...form, sku: e.target.value })}
                    placeholder="KV-AW26-099"
                    className="w-full px-3 py-2 font-mono-num bg-[var(--bg)] border border-[var(--border)] focus:outline-none focus:border-[var(--ink)]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block uppercase tracking-wider text-[var(--muted)] mb-1">
                    Department
                  </label>
                  <select
                    value={form.gender}
                    onChange={(e) =>
                      setForm({ ...form, gender: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)]"
                  >
                    <option value="Men">Men</option>
                    <option value="Women">Women</option>
                  </select>
                </div>
                <div>
                  <label className="block uppercase tracking-wider text-[var(--muted)] mb-1">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)]"
                  >
                    <option value="Outerwear">Outerwear</option>
                    <option value="Top Wear">Top Wear</option>
                    <option value="Bottom Wear">Bottom Wear</option>
                    <option value="Knitwear">Knitwear</option>
                    <option value="Accessories">Accessories</option>
                  </select>
                </div>
                <div>
                  <label className="block uppercase tracking-wider text-[var(--muted)] mb-1">
                    Material
                  </label>
                  <input
                    type="text"
                    required
                    value={form.material}
                    onChange={(e) =>
                      setForm({ ...form, material: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block uppercase tracking-wider text-[var(--muted)] mb-1">
                    Price ($)
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={form.price}
                    onChange={(e) =>
                      setForm({ ...form, price: e.target.value })
                    }
                    className="w-full px-3 py-2 font-mono-num bg-[var(--bg)] border border-[var(--border)]"
                  />
                </div>
                <div>
                  <label className="block uppercase tracking-wider text-[var(--muted)] mb-1">
                    Sale Price (optional)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={form.discountPrice}
                    onChange={(e) =>
                      setForm({ ...form, discountPrice: e.target.value })
                    }
                    className="w-full px-3 py-2 font-mono-num bg-[var(--bg)] border border-[var(--border)]"
                  />
                </div>
                <div>
                  <label className="block uppercase tracking-wider text-[var(--muted)] mb-1">
                    Stock Count
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={form.countInStock}
                    onChange={(e) =>
                      setForm({ ...form, countInStock: e.target.value })
                    }
                    className="w-full px-3 py-2 font-mono-num bg-[var(--bg)] border border-[var(--border)]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block uppercase tracking-wider text-[var(--muted)] mb-1">
                    Sizes (comma-separated)
                  </label>
                  <input
                    type="text"
                    required
                    value={form.sizes}
                    onChange={(e) =>
                      setForm({ ...form, sizes: e.target.value })
                    }
                    className="w-full px-3 py-2 font-mono-num bg-[var(--bg)] border border-[var(--border)]"
                  />
                </div>
                <div>
                  <label className="block uppercase tracking-wider text-[var(--muted)] mb-1">
                    Colors (comma-separated)
                  </label>
                  <input
                    type="text"
                    required
                    value={form.colors}
                    onChange={(e) =>
                      setForm({ ...form, colors: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)]"
                  />
                </div>
              </div>

              <div>
                <label className="block uppercase tracking-wider text-[var(--muted)] mb-1">
                  Image URL
                </label>
                <input
                  type="url"
                  required
                  value={form.imageUrl}
                  onChange={(e) =>
                    setForm({ ...form, imageUrl: e.target.value })
                  }
                  className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)]"
                />
              </div>

              <div>
                <label className="block uppercase tracking-wider text-[var(--muted)] mb-1">
                  Editorial Description
                </label>
                <textarea
                  rows={3}
                  required
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)]"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-2.5 border border-[var(--border)] uppercase tracking-wider cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[var(--cta-bg)] text-[var(--cta-ink)] uppercase tracking-[0.16em] cursor-pointer hover:opacity-90"
                >
                  {editingId ? "Save Changes" : "Publish Piece"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProductsPage;
