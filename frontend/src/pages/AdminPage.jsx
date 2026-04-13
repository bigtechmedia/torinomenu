import { useState, useEffect, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { categories as staticCategories, menuItems as staticBeverages } from "@/data/menuData";
import { foodItems as staticFood } from "@/data/foodData";
import dietaryTagsMap from "@/data/dietaryTags";
import { Switch } from "@/components/ui/switch";
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy, useSortable, arrayMove } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  ArrowLeft, Save, Plus, Trash2, Pencil, X, Search, Loader2, CheckCircle2, AlertCircle,
  GripVertical, ImagePlus, LogOut, Upload, Download, FileUp, Eye, EyeOff, CheckSquare, Square,
} from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const getAuthHeaders = () => {
  const token = localStorage.getItem("admin_token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const authAxios = axios.create();
authAxios.interceptors.request.use((config) => {
  const token = localStorage.getItem("admin_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Seed payload builder
const buildSeedPayload = () => {
  const allStatic = [...staticBeverages, ...staticFood].map((item, i) => ({
    ...item, dietaryTags: dietaryTagsMap[item.id] || [], visible: true, order: i, image_url: "",
  }));
  const cats = staticCategories.map((c, i) => ({ ...c, order: i }));
  const settings = {
    logo_text: "TORINO", logo_subtitle: "Social", tagline: "Eat Fresh \u2022 Sip Better \u2022 Stay Social",
    hero_description: "More than just a caf\u00e9 \u2014 a space for mindful indulgence, balanced taste, wellness, and experience. A curated experience for every mood.",
    footer_address: "Khanpur, Vadodara, Gujarat 391101, India",
  };
  return { items: allStatic, categories: cats, settings };
};

// ─── Toast ───
const Toast = ({ message, type, onClose }) => {
  useEffect(() => { const t = setTimeout(onClose, 2500); return () => clearTimeout(t); }, [onClose]);
  return (
    <div className={`fixed top-4 right-4 z-[100] flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg font-outfit text-sm
      ${type === "success" ? "bg-green-600 text-white" : "bg-red-500 text-white"}`}>
      {type === "success" ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
      {message}
    </div>
  );
};

// ─── Sortable Item ───
const SortableItem = ({ item, onEdit, onDelete, onToggle }) => {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: item.id });
  const style = { transform: CSS.Transform.toString(transform), transition };

  return (
    <div ref={setNodeRef} style={style} className="flex items-center gap-3 bg-white border rounded-xl p-3 mb-2" data-testid={`sortable-item-${item.id}`}>
      <button {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing p-1 text-gray-400 hover:text-gray-600 touch-none" data-testid={`drag-handle-${item.id}`}>
        <GripVertical className="w-4 h-4" />
      </button>
      {item.image_url && <img src={item.image_url} alt="" className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />}
      <div className="flex-1 min-w-0">
        <p className="font-outfit font-medium text-sm truncate">{item.name}</p>
        <p className="font-outfit text-xs text-gray-400">{item.price}/-</p>
      </div>
      <div className="flex items-center gap-2 flex-shrink-0">
        <Switch checked={item.visible !== false} onCheckedChange={() => onToggle(item)} className="scale-75" />
        <button onClick={() => onEdit(item)} className="p-1 text-[#D4AF37] hover:bg-[#D4AF37]/10 rounded-lg"><Pencil className="w-3.5 h-3.5" /></button>
        <button onClick={() => onDelete(item)} className="p-1 text-red-400 hover:bg-red-50 rounded-lg"><Trash2 className="w-3.5 h-3.5" /></button>
      </div>
    </div>
  );
};

// ─── Item Form Modal ───
const ItemModal = ({ item, categories, onSave, onClose }) => {
  const isNew = !item?.id;
  const [form, setForm] = useState({
    name: "", description: "", price: 0, category: categories[1]?.id || "",
    categoryLabel: "", categorySectionTitle: "", ingredients: "", calories: 0,
    healthAdvantages: "", dietaryTags: [], visible: true, image_url: "",
    ...(item || {}),
    ingredients: (item?.ingredients || []).join("\n"),
    dietaryTags: item?.dietaryTags || [],
  });
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const catObj = categories.find((c) => c.id === form.category);
  useEffect(() => {
    if (catObj) setForm((f) => ({ ...f, categoryLabel: catObj.name, categorySectionTitle: catObj.subtitle || "" }));
  }, [form.category, catObj]);

  const handleSave = async () => {
    setSaving(true);
    const payload = { ...form, price: Number(form.price), calories: Number(form.calories),
      ingredients: form.ingredients.split("\n").map((s) => s.trim()).filter(Boolean) };
    await onSave(payload, isNew);
    setSaving(false);
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const { data } = await authAxios.post(`${API}/admin/upload`, fd);
      setForm((f) => ({ ...f, image_url: data.url }));
    } catch {
      alert("Upload failed");
    }
    setUploading(false);
  };

  const toggleTag = (tag) => {
    setForm((f) => ({ ...f, dietaryTags: f.dietaryTags.includes(tag) ? f.dietaryTags.filter((t) => t !== tag) : [...f.dietaryTags, tag] }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4 overflow-y-auto" data-testid="item-modal">
      <div className="bg-white rounded-2xl w-full max-w-2xl my-8 shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h3 className="font-playfair text-lg font-bold text-[#1A3A3A]">{isNew ? "Add New Item" : `Edit: ${item.name}`}</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-lg" data-testid="modal-close-btn"><X className="w-5 h-5 text-gray-500" /></button>
        </div>
        <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
          {/* Image Upload */}
          <div>
            <label className="block text-xs font-outfit font-medium text-gray-600 mb-1.5">Item Image</label>
            <div className="flex items-center gap-4">
              {form.image_url ? (
                <div className="relative w-20 h-20 rounded-xl overflow-hidden border">
                  <img src={form.image_url} alt="Preview" className="w-full h-full object-cover" />
                  <button onClick={() => setForm({ ...form, image_url: "" })}
                    className="absolute top-0.5 right-0.5 bg-red-500 text-white rounded-full p-0.5"><X className="w-3 h-3" /></button>
                </div>
              ) : (
                <div className="w-20 h-20 rounded-xl border-2 border-dashed border-gray-200 flex items-center justify-center">
                  <ImagePlus className="w-6 h-6 text-gray-300" />
                </div>
              )}
              <div className="flex-1 space-y-2">
                <label className="flex items-center gap-2 px-3 py-2 border rounded-lg cursor-pointer hover:border-[#D4AF37] transition-colors" data-testid="image-upload-btn">
                  {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4 text-gray-500" />}
                  <span className="text-xs font-outfit text-gray-600">{uploading ? "Uploading..." : "Upload Image"}</span>
                  <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} disabled={uploading} />
                </label>
                <input data-testid="image-url-input" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                  placeholder="Or paste image URL" className="w-full px-3 py-1.5 border rounded-lg text-xs font-outfit focus:border-[#D4AF37] focus:outline-none" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-outfit font-medium text-gray-600 mb-1">Name *</label>
              <input data-testid="item-name-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg text-sm font-outfit focus:border-[#D4AF37] focus:outline-none" />
            </div>
            <div>
              <label className="block text-xs font-outfit font-medium text-gray-600 mb-1">Price (/-) *</label>
              <input data-testid="item-price-input" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg text-sm font-outfit focus:border-[#D4AF37] focus:outline-none" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-outfit font-medium text-gray-600 mb-1">Description</label>
            <input data-testid="item-desc-input" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg text-sm font-outfit focus:border-[#D4AF37] focus:outline-none" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-outfit font-medium text-gray-600 mb-1">Category</label>
              <select data-testid="item-category-select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg text-sm font-outfit focus:border-[#D4AF37] focus:outline-none bg-white">
                {categories.filter((c) => c.id !== "all").map((c) => (<option key={c.id} value={c.id}>{c.name}</option>))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-outfit font-medium text-gray-600 mb-1">Calories</label>
              <input data-testid="item-calories-input" type="number" value={form.calories} onChange={(e) => setForm({ ...form, calories: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg text-sm font-outfit focus:border-[#D4AF37] focus:outline-none" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-outfit font-medium text-gray-600 mb-1">Ingredients (one per line)</label>
            <textarea data-testid="item-ingredients-input" rows={4} value={form.ingredients} onChange={(e) => setForm({ ...form, ingredients: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg text-sm font-outfit focus:border-[#D4AF37] focus:outline-none resize-none" />
          </div>
          <div>
            <label className="block text-xs font-outfit font-medium text-gray-600 mb-1">Health Advantages</label>
            <textarea data-testid="item-health-input" rows={3} value={form.healthAdvantages} onChange={(e) => setForm({ ...form, healthAdvantages: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg text-sm font-outfit focus:border-[#D4AF37] focus:outline-none resize-none" />
          </div>
          <div>
            <label className="block text-xs font-outfit font-medium text-gray-600 mb-1.5">Dietary Tags</label>
            <div className="flex flex-wrap gap-2">
              {["vegan", "gluten-free", "nut-free"].map((tag) => (
                <button key={tag} onClick={() => toggleTag(tag)} data-testid={`item-tag-${tag}`}
                  className={`px-3 py-1.5 rounded-full text-xs font-outfit font-medium border transition-all ${
                    form.dietaryTags.includes(tag) ? "bg-[#1A3A3A] text-white border-[#1A3A3A]" : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"}`}>
                  {tag === "vegan" ? "Vegan" : tag === "gluten-free" ? "Gluten-Free" : "Nut-Free"}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Switch checked={form.visible} onCheckedChange={(v) => setForm({ ...form, visible: v })} data-testid="item-visible-switch" />
            <span className="text-sm font-outfit text-gray-600">Visible on menu</span>
          </div>
        </div>
        <div className="flex justify-end gap-3 px-6 py-4 border-t border-gray-100">
          <button onClick={onClose} className="px-4 py-2 text-sm font-outfit text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button>
          <button onClick={handleSave} disabled={saving || !form.name} data-testid="item-save-btn"
            className="flex items-center gap-2 px-5 py-2 bg-[#1A3A3A] text-[#FDFBF7] text-sm font-outfit rounded-lg hover:bg-[#1A3A3A]/90 disabled:opacity-50">
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            {isNew ? "Add Item" : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── Delete Confirm ───
const DeleteConfirm = ({ itemName, onConfirm, onCancel }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" data-testid="delete-confirm">
    <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-2xl text-center">
      <Trash2 className="w-10 h-10 text-red-500 mx-auto mb-3" />
      <h3 className="font-playfair text-lg font-bold text-[#1A3A3A] mb-2">Delete Item</h3>
      <p className="font-outfit text-sm text-gray-600 mb-6">Are you sure you want to delete <strong>{itemName}</strong>?</p>
      <div className="flex gap-3 justify-center">
        <button onClick={onCancel} className="px-4 py-2 text-sm font-outfit text-gray-600 border rounded-lg hover:bg-gray-50">Cancel</button>
        <button onClick={onConfirm} data-testid="confirm-delete-btn" className="px-5 py-2 bg-red-500 text-white text-sm font-outfit rounded-lg hover:bg-red-600">Delete</button>
      </div>
    </div>
  </div>
);

// ═══════════════ MAIN ADMIN PAGE ═══════════════
export default function AdminPage() {
  const navigate = useNavigate();
  const [tab, setTab] = useState("items");
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [settings, setSettings] = useState({});
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);
  const [toast, setToast] = useState(null);
  const [editItem, setEditItem] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [filterCat, setFilterCat] = useState("all");
  const [search, setSearch] = useState("");
  const [settingsForm, setSettingsForm] = useState({});
  const [catEdits, setCatEdits] = useState({});
  const [savingSettings, setSavingSettings] = useState(false);
  const [reorderMode, setReorderMode] = useState(false);
  const [savingOrder, setSavingOrder] = useState(false);
  const [selectedItems, setSelectedItems] = useState(new Set());
  const [bulkLoading, setBulkLoading] = useState(false);
  const [importing, setImporting] = useState(false);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));
  const showToast = useCallback((message, type = "success") => setToast({ message, type }), []);

  // Auth check
  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    if (!token) { navigate("/login"); return; }
    authAxios.get(`${API}/auth/me`).catch(() => {
      localStorage.removeItem("admin_token");
      navigate("/login");
    });
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_name");
    navigate("/login");
  };

  // Load data
  const loadData = useCallback(async () => {
    try {
      const statusRes = await axios.get(`${API}/admin/db-status`);
      if (statusRes.data.items === 0) {
        setSeeding(true);
        await authAxios.post(`${API}/admin/seed`, buildSeedPayload());
        setSeeding(false);
        showToast("Database seeded with 160 menu items!");
      }
      const [iRes, cRes, sRes] = await Promise.all([
        authAxios.get(`${API}/admin/menu`),
        axios.get(`${API}/categories`),
        axios.get(`${API}/settings`),
      ]);
      setItems(iRes.data);
      setCategories(cRes.data);
      setSettings(sRes.data);
      setSettingsForm(sRes.data);
    } catch (e) {
      if (e.response?.status === 401) { navigate("/login"); return; }
      showToast("Failed to load data", "error");
    }
    setLoading(false);
  }, [showToast, navigate]);

  useEffect(() => { loadData(); }, [loadData]);

  // ─── Item Actions ───
  const handleSaveItem = async (payload, isNew) => {
    try {
      if (isNew) {
        const res = await authAxios.post(`${API}/admin/menu`, payload);
        setItems((prev) => [...prev, res.data]);
        showToast(`"${payload.name}" added!`);
      } else {
        const res = await authAxios.put(`${API}/admin/menu/${editItem.id}`, payload);
        setItems((prev) => prev.map((i) => (i.id === editItem.id ? res.data : i)));
        showToast(`"${payload.name}" updated!`);
      }
      setEditItem(null);
      setShowAddModal(false);
    } catch { showToast("Failed to save item", "error"); }
  };

  const handleToggleVisibility = async (item) => {
    try {
      const res = await authAxios.patch(`${API}/admin/menu/${item.id}/visibility`);
      setItems((prev) => prev.map((i) => (i.id === item.id ? { ...i, visible: res.data.visible } : i)));
    } catch { showToast("Failed to toggle visibility", "error"); }
  };

  const handleDelete = async () => {
    try {
      await authAxios.delete(`${API}/admin/menu/${deleteItem.id}`);
      setItems((prev) => prev.filter((i) => i.id !== deleteItem.id));
      showToast(`"${deleteItem.name}" deleted`);
      setDeleteItem(null);
    } catch { showToast("Failed to delete", "error"); }
  };

  // ─── Reorder ───
  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    setItems((prev) => {
      const catItems = prev.filter((i) => i.category === filterCat);
      const otherItems = prev.filter((i) => i.category !== filterCat);
      const oldIndex = catItems.findIndex((i) => i.id === active.id);
      const newIndex = catItems.findIndex((i) => i.id === over.id);
      const reordered = arrayMove(catItems, oldIndex, newIndex);
      return [...otherItems, ...reordered];
    });
  };

  const handleSaveOrder = async () => {
    setSavingOrder(true);
    try {
      const catItems = items.filter((i) => i.category === filterCat);
      await authAxios.put(`${API}/admin/menu/reorder`, { item_ids: catItems.map((i) => i.id) });
      showToast("Order saved!");
      setReorderMode(false);
    } catch { showToast("Failed to save order", "error"); }
    setSavingOrder(false);
  };

  // ─── Settings ───
  const handleSaveSettings = async () => {
    setSavingSettings(true);
    try {
      const res = await authAxios.put(`${API}/admin/settings`, settingsForm);
      setSettings(res.data);
      showToast("Site settings saved!");
    } catch { showToast("Failed to save settings", "error"); }
    setSavingSettings(false);
  };

  // ─── Categories ───
  const handleSaveCategory = async (catId) => {
    const edits = catEdits[catId];
    if (!edits) return;
    try {
      await authAxios.put(`${API}/admin/categories/${catId}`, edits);
      setCategories((prev) => prev.map((c) => (c.id === catId ? { ...c, ...edits } : c)));
      setCatEdits((prev) => { const n = { ...prev }; delete n[catId]; return n; });
      showToast("Category updated!");
    } catch { showToast("Failed to update category", "error"); }
  };

  // ─── Filtered items ───
  const filtered = items.filter((item) => {
    if (filterCat !== "all" && item.category !== filterCat) return false;
    if (search) { const q = search.toLowerCase(); return item.name.toLowerCase().includes(q) || item.description?.toLowerCase().includes(q); }
    return true;
  });

  // ─── Bulk Selection ───
  const toggleSelect = (id) => {
    setSelectedItems((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const selectAllFiltered = () => {
    setSelectedItems(new Set(filtered.map((i) => i.id)));
  };

  const deselectAll = () => setSelectedItems(new Set());

  const handleBulkVisibility = async (visible) => {
    const ids = [...selectedItems];
    if (!ids.length) return;
    setBulkLoading(true);
    try {
      await authAxios.patch(`${API}/admin/menu/bulk-visibility`, { item_ids: ids, visible });
      setItems((prev) => prev.map((i) => (ids.includes(i.id) ? { ...i, visible } : i)));
      showToast(`${ids.length} item${ids.length > 1 ? "s" : ""} ${visible ? "shown" : "hidden"}!`);
      setSelectedItems(new Set());
    } catch { showToast("Bulk action failed", "error"); }
    setBulkLoading(false);
  };

  // ─── CSV Export ───
  const handleExportCSV = () => {
    const escapeCSV = (val) => {
      const s = String(val ?? "");
      if (s.includes(",") || s.includes('"') || s.includes("\n")) return `"${s.replace(/"/g, '""')}"`;
      return s;
    };
    const headers = ["id", "name", "description", "price", "category", "categoryLabel", "categorySectionTitle", "ingredients", "calories", "healthAdvantages", "dietaryTags", "visible", "image_url"];
    const rows = items.map((item) =>
      headers.map((h) => {
        if (h === "ingredients") return escapeCSV((item.ingredients || []).join("; "));
        if (h === "dietaryTags") return escapeCSV((item.dietaryTags || []).join("; "));
        return escapeCSV(item[h]);
      }).join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `torino-menu-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Exported ${items.length} items as CSV`);
  };

  // ─── CSV Import ───
  const handleImportCSV = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImporting(true);
    try {
      const text = await file.text();
      const lines = text.split("\n").filter((l) => l.trim());
      if (lines.length < 2) { showToast("CSV file is empty", "error"); setImporting(false); return; }
      const headers = lines[0].split(",").map((h) => h.trim().replace(/^"|"$/g, ""));
      const parsedItems = [];
      for (let i = 1; i < lines.length; i++) {
        const vals = [];
        let current = "";
        let inQuotes = false;
        for (const char of lines[i]) {
          if (char === '"') { inQuotes = !inQuotes; continue; }
          if (char === "," && !inQuotes) { vals.push(current.trim()); current = ""; continue; }
          current += char;
        }
        vals.push(current.trim());
        const row = {};
        headers.forEach((h, idx) => {
          const val = vals[idx] || "";
          if (h === "ingredients") { row[h] = val ? val.split(";").map((s) => s.trim()).filter(Boolean) : []; }
          else if (h === "dietaryTags") { row[h] = val ? val.split(";").map((s) => s.trim()).filter(Boolean) : []; }
          else if (h === "price" || h === "calories") { row[h] = parseInt(val) || 0; }
          else if (h === "visible") { row[h] = val.toLowerCase() !== "false" && val !== "0"; }
          else { row[h] = val; }
        });
        if (row.name) parsedItems.push(row);
      }
      if (!parsedItems.length) { showToast("No valid items found in CSV", "error"); setImporting(false); return; }
      const res = await authAxios.post(`${API}/admin/menu/import-csv`, { items: parsedItems });
      showToast(`Imported: ${res.data.created} created, ${res.data.updated} updated`);
      await loadData();
    } catch (err) {
      showToast("Import failed: " + (err.response?.data?.detail || err.message), "error");
    }
    setImporting(false);
    e.target.value = "";
  };

  if (loading || seeding) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center"><Loader2 className="w-8 h-8 animate-spin text-[#D4AF37] mx-auto mb-3" />
          <p className="font-outfit text-sm text-gray-500">{seeding ? "Setting up your menu..." : "Loading..."}</p></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50" data-testid="admin-page">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      {editItem && <ItemModal item={editItem} categories={categories} onSave={handleSaveItem} onClose={() => setEditItem(null)} />}
      {showAddModal && <ItemModal item={null} categories={categories} onSave={handleSaveItem} onClose={() => setShowAddModal(false)} />}
      {deleteItem && <DeleteConfirm itemName={deleteItem.name} onConfirm={handleDelete} onCancel={() => setDeleteItem(null)} />}

      {/* Header */}
      <header className="bg-[#1A3A3A] text-white sticky top-0 z-40" data-testid="admin-header">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2 text-[#D4AF37] hover:text-[#D4AF37]/80 text-sm font-outfit" data-testid="back-to-site">
              <ArrowLeft className="w-4 h-4" /> Live Site
            </Link>
            <span className="text-white/30">|</span>
            <h1 className="font-playfair text-lg font-bold">Admin Panel</h1>
          </div>
          <div className="flex items-center gap-4">
            <p className="font-outfit text-xs text-white/50 hidden sm:block">{items.length} items</p>
            <button onClick={handleLogout} data-testid="logout-btn"
              className="flex items-center gap-1.5 text-xs font-outfit text-white/60 hover:text-white transition-colors">
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-white border-b sticky top-[52px] z-30">
        <div className="max-w-7xl mx-auto px-4 flex gap-1">
          {[{ id: "items", label: "Menu Items" }, { id: "branding", label: "Site Branding" }, { id: "categories", label: "Categories" }].map((t) => (
            <button key={t.id} data-testid={`admin-tab-${t.id}`} onClick={() => { setTab(t.id); setReorderMode(false); }}
              className={`px-4 py-3 text-sm font-outfit border-b-2 transition-colors ${
                tab === t.id ? "border-[#D4AF37] text-[#1A3A3A] font-medium" : "border-transparent text-gray-400 hover:text-gray-600"}`}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* ═══ MENU ITEMS TAB ═══ */}
        {tab === "items" && (
          <div>
            {/* Toolbar Row 1: Search + Filter + Actions */}
            <div className="flex flex-col sm:flex-row gap-3 mb-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input data-testid="admin-search" value={search} onChange={(e) => setSearch(e.target.value)} disabled={reorderMode}
                  placeholder="Search items..." className="w-full pl-10 pr-4 py-2.5 border rounded-xl text-sm font-outfit focus:border-[#D4AF37] focus:outline-none disabled:opacity-50" />
              </div>
              <select data-testid="admin-cat-filter" value={filterCat} onChange={(e) => { setFilterCat(e.target.value); setReorderMode(false); setSelectedItems(new Set()); }}
                className="px-3 py-2.5 border rounded-xl text-sm font-outfit bg-white focus:border-[#D4AF37] focus:outline-none min-w-[140px]">
                <option value="all">All Categories</option>
                {categories.filter((c) => c.id !== "all").map((c) => (<option key={c.id} value={c.id}>{c.name}</option>))}
              </select>
              {filterCat !== "all" && !reorderMode && (
                <button onClick={() => setReorderMode(true)} data-testid="reorder-btn"
                  className="flex items-center gap-2 px-4 py-2.5 border-2 border-[#D4AF37] text-[#D4AF37] text-sm font-outfit font-medium rounded-xl hover:bg-[#D4AF37]/5 transition-colors whitespace-nowrap">
                  <GripVertical className="w-4 h-4" /> Reorder
                </button>
              )}
              {reorderMode && (
                <button onClick={handleSaveOrder} disabled={savingOrder} data-testid="save-order-btn"
                  className="flex items-center gap-2 px-4 py-2.5 bg-green-600 text-white text-sm font-outfit font-medium rounded-xl hover:bg-green-700 whitespace-nowrap disabled:opacity-50">
                  {savingOrder ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save Order
                </button>
              )}
              {!reorderMode && (
                <button onClick={() => setShowAddModal(true)} data-testid="add-item-btn"
                  className="flex items-center gap-2 px-4 py-2.5 bg-[#D4AF37] text-[#1A3A3A] text-sm font-outfit font-medium rounded-xl hover:bg-[#D4AF37]/90 transition-colors whitespace-nowrap">
                  <Plus className="w-4 h-4" /> Add Item
                </button>
              )}
            </div>

            {/* Toolbar Row 2: CSV + Select controls */}
            {!reorderMode && (
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <button onClick={handleExportCSV} data-testid="export-csv-btn"
                  className="flex items-center gap-1.5 px-3 py-1.5 border rounded-lg text-xs font-outfit text-gray-600 hover:border-[#D4AF37] hover:text-[#1A3A3A] transition-colors">
                  <Download className="w-3.5 h-3.5" /> Export CSV
                </button>
                <label className="flex items-center gap-1.5 px-3 py-1.5 border rounded-lg text-xs font-outfit text-gray-600 hover:border-[#D4AF37] hover:text-[#1A3A3A] transition-colors cursor-pointer" data-testid="import-csv-btn">
                  {importing ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <FileUp className="w-3.5 h-3.5" />}
                  {importing ? "Importing..." : "Import CSV"}
                  <input type="file" accept=".csv" className="hidden" onChange={handleImportCSV} disabled={importing} />
                </label>
                <span className="text-gray-300 mx-1">|</span>
                <button onClick={selectAllFiltered} data-testid="select-all-btn"
                  className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-outfit text-gray-500 hover:text-[#1A3A3A] transition-colors">
                  <CheckSquare className="w-3.5 h-3.5" /> Select All
                </button>
                {selectedItems.size > 0 && (
                  <button onClick={deselectAll} data-testid="deselect-all-btn"
                    className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-outfit text-gray-500 hover:text-[#1A3A3A] transition-colors">
                    <Square className="w-3.5 h-3.5" /> Deselect
                  </button>
                )}
              </div>
            )}

            {/* Bulk Action Bar */}
            {selectedItems.size > 0 && !reorderMode && (
              <div className="bg-[#1A3A3A] rounded-xl px-4 py-3 mb-4 flex flex-wrap items-center gap-3" data-testid="bulk-action-bar">
                <span className="font-outfit text-sm text-white font-medium">{selectedItems.size} selected</span>
                <div className="flex items-center gap-2 ml-auto">
                  <button onClick={() => handleBulkVisibility(true)} disabled={bulkLoading} data-testid="bulk-show-btn"
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-green-600 text-white text-xs font-outfit rounded-lg hover:bg-green-700 disabled:opacity-50">
                    {bulkLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Eye className="w-3.5 h-3.5" />} Show
                  </button>
                  <button onClick={() => handleBulkVisibility(false)} disabled={bulkLoading} data-testid="bulk-hide-btn"
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-600 text-white text-xs font-outfit rounded-lg hover:bg-gray-700 disabled:opacity-50">
                    {bulkLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : <EyeOff className="w-3.5 h-3.5" />} Hide
                  </button>
                  <button onClick={deselectAll} className="text-white/60 hover:text-white text-xs font-outfit ml-2">Cancel</button>
                </div>
              </div>
            )}

            {reorderMode && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5 mb-4 flex items-center gap-2">
                <GripVertical className="w-4 h-4 text-amber-600" />
                <p className="font-outfit text-sm text-amber-700">Drag items to reorder. Click "Save Order" when done.</p>
                <button onClick={() => setReorderMode(false)} className="ml-auto text-xs font-outfit text-amber-600 hover:underline">Cancel</button>
              </div>
            )}

            <p className="text-xs text-gray-400 font-outfit mb-3">{filtered.length} items shown</p>

            {/* DnD Reorder View */}
            {reorderMode ? (
              <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                <SortableContext items={filtered.map((i) => i.id)} strategy={verticalListSortingStrategy}>
                  {filtered.map((item) => (
                    <SortableItem key={item.id} item={item} onEdit={setEditItem} onDelete={setDeleteItem} onToggle={handleToggleVisibility} />
                  ))}
                </SortableContext>
              </DndContext>
            ) : (
              /* Grid View with checkboxes */
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {filtered.map((item) => {
                  const isSelected = selectedItems.has(item.id);
                  return (
                  <div key={item.id} data-testid={`admin-item-${item.id}`}
                    className={`bg-white border rounded-xl p-4 transition-all relative ${!item.visible ? "opacity-60 border-dashed" : "border-gray-200"} ${isSelected ? "ring-2 ring-[#D4AF37] border-[#D4AF37]" : ""}`}>
                    {/* Checkbox */}
                    <button onClick={() => toggleSelect(item.id)} data-testid={`select-item-${item.id}`}
                      className={`absolute top-3 left-3 w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                        isSelected ? "bg-[#D4AF37] border-[#D4AF37]" : "border-gray-300 hover:border-[#D4AF37]"}`}>
                      {isSelected && <svg className="w-3 h-3 text-white" viewBox="0 0 12 12"><path d="M10 3L4.5 8.5 2 6" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                    </button>
                    <div className="flex items-start gap-3 mb-2 pl-7">
                      {item.image_url && <img src={item.image_url} alt="" className="w-12 h-12 rounded-lg object-cover flex-shrink-0" />}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-outfit font-medium text-sm text-[#1A3A3A] truncate">{item.name}</h4>
                          <span className="font-outfit font-semibold text-sm text-[#1A3A3A] whitespace-nowrap">{item.price}/-</span>
                        </div>
                        <p className="font-outfit text-xs text-gray-400 truncate">{item.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 mb-3 flex-wrap">
                      <span className="px-2 py-0.5 bg-[#1A3A3A]/5 text-[#1A3A3A] text-[10px] font-outfit rounded-md">{item.categoryLabel || item.category}</span>
                      {(item.dietaryTags || []).map((tag) => (
                        <span key={tag} className={`px-1.5 py-0.5 text-[10px] font-outfit rounded-md ${
                          tag === "vegan" ? "bg-green-50 text-green-700" : tag === "gluten-free" ? "bg-amber-50 text-amber-700" : "bg-purple-50 text-purple-700"}`}>
                          {tag === "vegan" ? "V" : tag === "gluten-free" ? "GF" : "NF"}
                        </span>
                      ))}
                      {!item.visible && <span className="px-1.5 py-0.5 bg-red-50 text-red-500 text-[10px] font-outfit rounded-md">Hidden</span>}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <Switch checked={item.visible !== false} onCheckedChange={() => handleToggleVisibility(item)} data-testid={`visibility-toggle-${item.id}`} className="scale-90" />
                        <span className="text-[10px] font-outfit text-gray-400">{item.visible !== false ? "Visible" : "Hidden"}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <button onClick={() => setEditItem(item)} data-testid={`edit-btn-${item.id}`} className="p-1.5 hover:bg-[#D4AF37]/10 rounded-lg text-[#D4AF37]"><Pencil className="w-3.5 h-3.5" /></button>
                        <button onClick={() => setDeleteItem(item)} data-testid={`delete-btn-${item.id}`} className="p-1.5 hover:bg-red-50 rounded-lg text-red-400"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </div>
                  </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ═══ SITE BRANDING TAB ═══ */}
        {tab === "branding" && (
          <div className="max-w-xl">
            <h2 className="font-playfair text-xl font-bold text-[#1A3A3A] mb-6">Site Branding</h2>
            <div className="bg-white rounded-2xl border p-6 space-y-5">
              {[
                { key: "logo_text", label: "Logo Text (Main)", placeholder: "TORINO" },
                { key: "logo_subtitle", label: "Logo Subtitle", placeholder: "Social" },
                { key: "tagline", label: "Tagline", placeholder: "Eat Fresh..." },
                { key: "hero_description", label: "Hero Description", placeholder: "More than just a cafe...", multiline: true },
                { key: "footer_address", label: "Footer Address", placeholder: "Khanpur, Vadodara..." },
              ].map((field) => (
                <div key={field.key}>
                  <label className="block text-xs font-outfit font-medium text-gray-600 mb-1.5">{field.label}</label>
                  {field.multiline ? (
                    <textarea data-testid={`settings-${field.key}`} rows={3} value={settingsForm[field.key] || ""} onChange={(e) => setSettingsForm({ ...settingsForm, [field.key]: e.target.value })}
                      placeholder={field.placeholder} className="w-full px-3 py-2 border rounded-lg text-sm font-outfit focus:border-[#D4AF37] focus:outline-none resize-none" />
                  ) : (
                    <input data-testid={`settings-${field.key}`} value={settingsForm[field.key] || ""} onChange={(e) => setSettingsForm({ ...settingsForm, [field.key]: e.target.value })}
                      placeholder={field.placeholder} className="w-full px-3 py-2 border rounded-lg text-sm font-outfit focus:border-[#D4AF37] focus:outline-none" />
                  )}
                </div>
              ))}
              <button onClick={handleSaveSettings} disabled={savingSettings} data-testid="save-settings-btn"
                className="flex items-center gap-2 px-5 py-2.5 bg-[#1A3A3A] text-white text-sm font-outfit rounded-lg hover:bg-[#1A3A3A]/90 disabled:opacity-50">
                {savingSettings ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save Branding
              </button>
            </div>
          </div>
        )}

        {/* ═══ CATEGORIES TAB ═══ */}
        {tab === "categories" && (
          <div className="max-w-xl">
            <h2 className="font-playfair text-xl font-bold text-[#1A3A3A] mb-6">Menu Categories</h2>
            <div className="space-y-3">
              {categories.filter((c) => c.id !== "all").map((cat) => {
                const edited = catEdits[cat.id] || {};
                return (
                  <div key={cat.id} className="bg-white rounded-xl border p-4" data-testid={`admin-cat-${cat.id}`}>
                    <div className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-3 items-end">
                      <div>
                        <label className="block text-[10px] font-outfit text-gray-400 mb-1">Name</label>
                        <input value={edited.name ?? cat.name} onChange={(e) => setCatEdits({ ...catEdits, [cat.id]: { ...(catEdits[cat.id] || {}), name: e.target.value } })}
                          data-testid={`cat-name-${cat.id}`} className="w-full px-3 py-2 border rounded-lg text-sm font-outfit focus:border-[#D4AF37] focus:outline-none" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-outfit text-gray-400 mb-1">Subtitle</label>
                        <input value={edited.subtitle ?? cat.subtitle ?? ""} onChange={(e) => setCatEdits({ ...catEdits, [cat.id]: { ...(catEdits[cat.id] || {}), subtitle: e.target.value } })}
                          data-testid={`cat-subtitle-${cat.id}`} className="w-full px-3 py-2 border rounded-lg text-sm font-outfit focus:border-[#D4AF37] focus:outline-none" />
                      </div>
                      <button onClick={() => handleSaveCategory(cat.id)} disabled={!catEdits[cat.id]} data-testid={`cat-save-${cat.id}`}
                        className="flex items-center gap-1.5 px-3 py-2 bg-[#1A3A3A] text-white text-xs font-outfit rounded-lg hover:bg-[#1A3A3A]/90 disabled:opacity-30 whitespace-nowrap h-[38px]">
                        <Save className="w-3 h-3" /> Save
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
