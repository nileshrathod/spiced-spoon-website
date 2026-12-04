import {useMemo, useState} from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Plus,
  Save,
  Trash2,
  Upload,
} from 'lucide-react';
import {ResilientImage} from '../../components/SocialIcons';
import {useSiteContent} from '../../context/SiteContentContext';
import type {CmsMenuCategory, CmsMenuItem, DietaryIndicator} from '../../types/cms';
import {saveLocalMediaFile, validateImageFile} from '../../utils/localMediaStore';

export function AdminMenuSection() {
  const {draftConfig, updateDraft, saveDraftAndPublishLocally} = useSiteContent();
  const [newCatName, setNewCatName] = useState('');
  const [newCatSummary, setNewCatSummary] = useState('');
  const [editingCatId, setEditingCatId] = useState<string | null>(null);
  const [editingCatLabel, setEditingCatLabel] = useState('');
  const [editingCatSummary, setEditingCatSummary] = useState('');
  const [filterCatId, setFilterCatId] = useState<string>('all');
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmDeleteItemId, setConfirmDeleteItemId] = useState<string | null>(null);

  // New / Editing Item Form State
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [itemName, setItemName] = useState('');
  const [itemDesc, setItemDesc] = useState('');
  const [itemPrice, setItemPrice] = useState('');
  const [itemCatId, setItemCatId] = useState(
    draftConfig.menuCategories[0]?.id ?? 'mains',
  );
  const [itemDietary, setItemDietary] = useState<DietaryIndicator>('unspecified');
  const [itemAvailable, setItemAvailable] = useState(true);
  const [itemFeatured, setItemFeatured] = useState(false);
  const [itemImagePath, setItemImagePath] = useState<string | null>(null);
  const [itemImageAlt, setItemImageAlt] = useState('');
  const [itemLocalMediaId, setItemLocalMediaId] = useState<string | null>(null);

  const sortedCategories = useMemo(
    () => [...draftConfig.menuCategories].sort((a, b) => a.displayOrder - b.displayOrder),
    [draftConfig.menuCategories],
  );

  const sortedItems = useMemo(
    () =>
      [...draftConfig.menuItems]
        .filter((i) => filterCatId === 'all' || i.categoryId === filterCatId)
        .sort((a, b) => a.displayOrder - b.displayOrder),
    [draftConfig.menuItems, filterCatId],
  );

  const resetItemForm = () => {
    setEditingItemId(null);
    setItemName('');
    setItemDesc('');
    setItemPrice('');
    setItemCatId(sortedCategories[0]?.id ?? 'mains');
    setItemDietary('unspecified');
    setItemAvailable(true);
    setItemFeatured(false);
    setItemImagePath(null);
    setItemImageAlt('');
    setItemLocalMediaId(null);
  };

  const handleAddCategory = () => {
    const label = newCatName.trim();
    if (!label) {
      setErrorMsg('Please enter a category name.');
      return;
    }
    setErrorMsg(null);
    const id = `${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString(36).slice(-4)}`;
    const nextOrder = sortedCategories.length + 1;
    const newCat: CmsMenuCategory = {
      id,
      label,
      summary: newCatSummary.trim() || `${label} selections.`,
      displayOrder: nextOrder,
    };
    updateDraft((prev) => ({
      ...prev,
      menuCategories: [...prev.menuCategories, newCat],
    }));
    setNewCatName('');
    setNewCatSummary('');
    setSavedMsg(`Category "${label}" added to draft.`);
  };

  const handleMoveCategory = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= sortedCategories.length) return;
    const copy = [...sortedCategories];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    const reindexed = copy.map((c, idx) => ({...c, displayOrder: idx + 1}));
    updateDraft((prev) => ({...prev, menuCategories: reindexed}));
  };

  const handleSaveCategoryEdit = (catId: string) => {
    if (!editingCatLabel.trim()) return;
    updateDraft((prev) => ({
      ...prev,
      menuCategories: prev.menuCategories.map((c) =>
        c.id === catId
          ? {...c, label: editingCatLabel.trim(), summary: editingCatSummary.trim()}
          : c,
      ),
    }));
    setEditingCatId(null);
  };

  const handleDeleteCategory = (catId: string) => {
    if (sortedCategories.length <= 1) {
      setErrorMsg('At least one menu category must remain.');
      return;
    }
    const fallbackCatId = sortedCategories.find((c) => c.id !== catId)!.id;
    updateDraft((prev) => ({
      ...prev,
      menuCategories: prev.menuCategories
        .filter((c) => c.id !== catId)
        .map((c, idx) => ({...c, displayOrder: idx + 1})),
      menuItems: prev.menuItems.map((item) =>
        item.categoryId === catId ? {...item, categoryId: fallbackCatId} : item,
      ),
    }));
  };

  const handleItemImageUpload = async (file: File | undefined) => {
    if (!file) return;
    const err = validateImageFile(file);
    if (err) {
      setErrorMsg(err);
      return;
    }
    setErrorMsg(null);
    const saved = await saveLocalMediaFile(file, 'images/food');
    setItemImagePath(saved.repoRelativePath);
    setItemLocalMediaId(saved.id);
    if (!itemImageAlt) setItemImageAlt(itemName || file.name);
  };

  const handleSaveItem = () => {
    if (!itemName.trim()) {
      setErrorMsg('Menu item name is required.');
      return;
    }
    setErrorMsg(null);

    if (editingItemId) {
      updateDraft((prev) => ({
        ...prev,
        menuItems: prev.menuItems.map((it) =>
          it.id === editingItemId
            ? {
                ...it,
                name: itemName.trim(),
                description: itemDesc.trim(),
                price: itemPrice.trim() ? itemPrice.trim() : null,
                categoryId: itemCatId,
                dietary: itemDietary,
                available: itemAvailable,
                featured: itemFeatured,
                imagePath: itemImagePath,
                imageAlt: itemImageAlt.trim() || itemName.trim(),
                localMediaId: itemLocalMediaId,
              }
            : it,
        ),
      }));
      setSavedMsg(`Updated "${itemName.trim()}" in draft.`);
    } else {
      const newItem: CmsMenuItem = {
        id: `dish-${Date.now().toString(36)}`,
        name: itemName.trim(),
        categoryId: itemCatId,
        description: itemDesc.trim(),
        price: itemPrice.trim() ? itemPrice.trim() : null,
        imagePath: itemImagePath,
        imageAlt: itemImageAlt.trim() || itemName.trim(),
        localMediaId: itemLocalMediaId,
        dietary: itemDietary,
        available: itemAvailable,
        featured: itemFeatured,
        displayOrder: draftConfig.menuItems.length + 1,
      };
      updateDraft((prev) => ({
        ...prev,
        menuItems: [...prev.menuItems, newItem],
      }));
      setSavedMsg(`Added "${newItem.name}" to menu draft.`);
    }

    resetItemForm();
  };

  const handleEditItem = (item: CmsMenuItem) => {
    setEditingItemId(item.id);
    setItemName(item.name);
    setItemDesc(item.description);
    setItemPrice(item.price ?? '');
    setItemCatId(item.categoryId);
    setItemDietary(item.dietary);
    setItemAvailable(item.available);
    setItemFeatured(item.featured);
    setItemImagePath(item.imagePath);
    setItemImageAlt(item.imageAlt);
    setItemLocalMediaId(item.localMediaId ?? null);
  };

  const handleMoveItem = (itemId: string, dir: -1 | 1) => {
    const allSorted = [...draftConfig.menuItems].sort(
      (a, b) => a.displayOrder - b.displayOrder,
    );
    const idx = allSorted.findIndex((i) => i.id === itemId);
    const target = idx + dir;
    if (idx < 0 || target < 0 || target >= allSorted.length) return;
    [allSorted[idx], allSorted[target]] = [allSorted[target], allSorted[idx]];
    const reindexed = allSorted.map((i, order) => ({...i, displayOrder: order + 1}));
    updateDraft((prev) => ({...prev, menuItems: reindexed}));
  };

  const handleDeleteItem = (itemId: string) => {
    updateDraft((prev) => ({
      ...prev,
      menuItems: prev.menuItems
        .filter((i) => i.id !== itemId)
        .map((i, idx) => ({...i, displayOrder: idx + 1})),
    }));
    setConfirmDeleteItemId(null);
    if (editingItemId === itemId) resetItemForm();
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Menu Management</h2>
          <p className="text-sm text-slate-600 mt-1">
            Create and organize categories, add verified dishes and prices, set
            availability, and choose featured menu items.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            saveDraftAndPublishLocally();
            setSavedMsg('Menu changes saved to local public preview.');
          }}
          className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-[#6B1D2F] hover:bg-[#531523] text-white text-sm font-semibold cursor-pointer shrink-0"
        >
          <Save className="w-4 h-4" aria-hidden="true" />
          <span>Save &amp; Publish Locally</span>
        </button>
      </div>

      {savedMsg && (
        <div role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900 flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-700 shrink-0" />
          <span>{savedMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900">
          {errorMsg}
        </div>
      )}

      {/* Categories Panel */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <h3 className="text-base font-semibold text-slate-900">
          Menu Categories ({sortedCategories.length})
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input
            type="text"
            placeholder="New category name (e.g., Chef Specials)"
            value={newCatName}
            onChange={(e) => setNewCatName(e.target.value)}
            className="min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
          />
          <input
            type="text"
            placeholder="Short category description"
            value={newCatSummary}
            onChange={(e) => setNewCatSummary(e.target.value)}
            className="min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
          />
          <button
            type="button"
            onClick={handleAddCategory}
            className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-sm font-semibold text-slate-800 cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Add Category</span>
          </button>
        </div>

        <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
          {sortedCategories.map((cat, idx) => (
            <div key={cat.id} className="p-3.5 flex flex-wrap items-center justify-between gap-3">
              {editingCatId === cat.id ? (
                <div className="flex-1 flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={editingCatLabel}
                    onChange={(e) => setEditingCatLabel(e.target.value)}
                    className="min-h-[36px] px-2.5 rounded border border-slate-300 text-sm"
                  />
                  <input
                    type="text"
                    value={editingCatSummary}
                    onChange={(e) => setEditingCatSummary(e.target.value)}
                    className="flex-1 min-w-[200px] min-h-[36px] px-2.5 rounded border border-slate-300 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => handleSaveCategoryEdit(cat.id)}
                    className="px-3 py-1.5 rounded bg-[#6B1D2F] text-white text-xs font-semibold cursor-pointer"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingCatId(null)}
                    className="px-3 py-1.5 rounded border border-slate-300 text-xs cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      <span className="tabular-nums text-slate-400 mr-2">
                        {idx + 1}.
                      </span>
                      {cat.label}
                    </p>
                    <p className="text-xs text-slate-500">{cat.summary}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleMoveCategory(idx, -1)}
                      disabled={idx === 0}
                      aria-label={`Move ${cat.label} up`}
                      className="p-1.5 rounded border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMoveCategory(idx, 1)}
                      disabled={idx === sortedCategories.length - 1}
                      aria-label={`Move ${cat.label} down`}
                      className="p-1.5 rounded border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingCatId(cat.id);
                        setEditingCatLabel(cat.label);
                        setEditingCatSummary(cat.summary);
                      }}
                      className="px-2.5 py-1 rounded border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      Rename
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteCategory(cat.id)}
                      aria-label={`Delete ${cat.label}`}
                      className="p-1.5 rounded border border-slate-200 text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Add / Edit Dish Form */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-slate-900">
            {editingItemId ? 'Edit Menu Item' : 'Add Menu Item'}
          </h3>
          {editingItemId && (
            <button
              type="button"
              onClick={resetItemForm}
              className="text-xs font-medium text-slate-600 hover:text-slate-900 underline cursor-pointer"
            >
              Cancel editing
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label htmlFor="dish-name" className="block text-xs font-medium text-slate-700 mb-1">
              Item Name *
            </label>
            <input
              id="dish-name"
              type="text"
              placeholder="Confirmed dish name"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
            />
          </div>

          <div>
            <label htmlFor="dish-cat" className="block text-xs font-medium text-slate-700 mb-1">
              Category
            </label>
            <select
              id="dish-cat"
              value={itemCatId}
              onChange={(e) => setItemCatId(e.target.value)}
              className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-900"
            >
              {sortedCategories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="dish-price" className="block text-xs font-medium text-slate-700 mb-1">
              Price (leave blank if unpublished)
            </label>
            <input
              id="dish-price"
              type="text"
              placeholder="e.g., $14.50"
              value={itemPrice}
              onChange={(e) => setItemPrice(e.target.value)}
              className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900"
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="dish-desc" className="block text-xs font-medium text-slate-700 mb-1">
              Description
            </label>
            <textarea
              id="dish-desc"
              rows={2}
              placeholder="Verified dish description..."
              value={itemDesc}
              onChange={(e) => setItemDesc(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
            />
          </div>

          <div>
            <label htmlFor="dish-diet" className="block text-xs font-medium text-slate-700 mb-1">
              Dietary Indicator
            </label>
            <select
              id="dish-diet"
              value={itemDietary}
              onChange={(e) => setItemDietary(e.target.value as DietaryIndicator)}
              className="w-full min-h-[40px] px-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-900"
            >
              <option value="unspecified">Unspecified</option>
              <option value="veg">Vegetarian</option>
              <option value="non-veg">Non-Vegetarian</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 pt-1">
          <label className="flex items-center gap-2 text-sm text-slate-800">
            <input
              type="checkbox"
              checked={itemAvailable}
              onChange={(e) => setItemAvailable(e.target.checked)}
              className="w-4 h-4 accent-[#6B1D2F]"
            />
            <span>Available</span>
          </label>
          <label className="flex items-center gap-2 text-sm text-slate-800">
            <input
              type="checkbox"
              checked={itemFeatured}
              onChange={(e) => setItemFeatured(e.target.checked)}
              className="w-4 h-4 accent-[#6B1D2F]"
            />
            <span>Featured on Homepage</span>
          </label>

          <label className="inline-flex items-center gap-2 min-h-[38px] px-3.5 py-2 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-800 cursor-pointer">
            <Upload className="w-4 h-4" aria-hidden="true" />
            <span>{itemImagePath ? 'Change Dish Photo' : 'Upload Dish Photo'}</span>
            <input
              type="file"
              accept=".jpg,.jpeg,.png,.webp"
              onChange={(e) => void handleItemImageUpload(e.target.files?.[0])}
              className="sr-only"
            />
          </label>

          {itemImagePath && (
            <button
              type="button"
              onClick={() => {
                setItemImagePath(null);
                setItemLocalMediaId(null);
              }}
              className="text-xs text-red-600 hover:underline cursor-pointer"
            >
              Remove photo
            </button>
          )}
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={handleSaveItem}
            className="inline-flex items-center gap-2 min-h-[40px] px-5 py-2 rounded-lg bg-[#6B1D2F] hover:bg-[#531523] text-white text-sm font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>{editingItemId ? 'Update Dish' : 'Add Dish to Menu'}</span>
          </button>
        </div>
      </div>

      {/* Menu Items List */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-base font-semibold text-slate-900">
            Menu Items ({draftConfig.menuItems.length})
          </h3>
          <select
            aria-label="Filter items by category"
            value={filterCatId}
            onChange={(e) => setFilterCatId(e.target.value)}
            className="min-h-[38px] px-3 rounded-lg border border-slate-300 bg-white text-xs text-slate-800"
          >
            <option value="all">All Categories</option>
            {sortedCategories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        {sortedItems.length === 0 ? (
          <p className="text-sm text-slate-500 py-4">
            No menu items added yet. Use the form above once Spiced Spoon&apos;s
            verified dishes and prices are ready.
          </p>
        ) : (
          <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
            {sortedItems.map((item, idx) => {
              const catLabel =
                sortedCategories.find((c) => c.id === item.categoryId)?.label ??
                item.categoryId;
              return (
                <div
                  key={item.id}
                  className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    {(item.imagePath || item.localMediaId) && (
                      <div className="w-16 h-12 rounded-md overflow-hidden border border-slate-200 shrink-0">
                        <ResilientImage
                          src={item.imagePath}
                          localMediaId={item.localMediaId}
                          alt={item.imageAlt || item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-sm text-slate-900">
                          {item.name}
                        </span>
                        {item.price && (
                          <span className="text-xs font-semibold text-[#6B1D2F] tabular-nums">
                            {item.price}
                          </span>
                        )}
                        <span className="text-xs text-slate-500">
                          · {catLabel}
                          {item.featured ? ' · Featured' : ''}
                          {!item.available ? ' · Unavailable' : ''}
                        </span>
                      </div>
                      {item.description && (
                        <p className="text-xs text-slate-600 line-clamp-1 mt-0.5">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        updateDraft((prev) => ({
                          ...prev,
                          menuItems: prev.menuItems.map((m) =>
                            m.id === item.id ? {...m, available: !m.available} : m,
                          ),
                        }))
                      }
                      className={`px-2.5 py-1 rounded border text-xs font-medium cursor-pointer ${
                        item.available
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                          : 'border-slate-200 bg-slate-100 text-slate-600'
                      }`}
                    >
                      {item.available ? 'Available' : 'Unavailable'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMoveItem(item.id, -1)}
                      disabled={idx === 0}
                      aria-label={`Move ${item.name} up`}
                      className="p-1.5 rounded border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMoveItem(item.id, 1)}
                      disabled={idx === sortedItems.length - 1}
                      aria-label={`Move ${item.name} down`}
                      className="p-1.5 rounded border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleEditItem(item)}
                      className="px-2.5 py-1 rounded border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      Edit
                    </button>
                    {confirmDeleteItemId === item.id ? (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleDeleteItem(item.id)}
                          className="px-2.5 py-1 rounded bg-red-600 text-white text-xs font-semibold cursor-pointer"
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteItemId(null)}
                          className="px-2 py-1 rounded border border-slate-200 text-xs cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteItemId(item.id)}
                        aria-label={`Delete ${item.name}`}
                        className="p-1.5 rounded border border-slate-200 text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
