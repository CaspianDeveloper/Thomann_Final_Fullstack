import { useState } from "react";
import { IoFilterOutline } from "react-icons/io5";

function FilterSideBar({ brands, categories, activeCategory, value , onChange, onCategoryChange, onClear }) {
    
    const [open , setOpen] = useState(false);

    const activeCount = 
        (value.name ? 1 : 0) +
        (value.brand ? 1 : 0) +
        (value.minPrice !== "" ? 1 : 0) +
        (value.maxPrice !== "" ? 1 : 0) +
        (activeCategory ? 1 : 0);
        
        const invalidRange = 
            value.minPrice !== "" && value.maxPrice !== "" && Number(value.minPrice) > Number(value.maxPrice);
        
        const field = "w-full min-h-12 rounded-xl border border-gray-300 bg-white px-4 py-2 text-lg text-gray-900 outline-0 focus:ring-2 focus:ring-[#7E00F3] dark:border-[#01b4bc] dark:bg-gray-800 dark:text-[#01b4bc] dark:focus:ring-[#01b4bc]";
        const label = "block mb-2 font-semibold text-lg";

        return (
            <aside className="lg:w-64 lg:shrink-0">

                {/* Mobil: açılıb-bağlanan düymə */}
                <button 
                    onClick={() => setOpen(!open)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-2 rounded-xl bg-black px-5 py-3 text-lg font-bold text-white cursor-pointer transition-colors hover:bg-[#7E00F3] lg:hidden dark:bg-gray-800 dark:text-[#01b4bc] dark:hover:bg-[#01b4bc] dark:hover:text-gray-800"
                >
                 <span className="flex items-center gap-2">
                    <IoFilterOutline  /> Filters {activeCount > 0 && `(${activeCount})`}
                 </span>
                 <span>{open ? "-" : "+"}</span>
                </button>
                <div className={`${open ? "block" : "hidden"} mt-3 rounded-2xl border border-gray-200 p-5 lg:mt-0 lg:block lg:sticky lg:top-44 dark:border-gray-700 dark:text-[#01b4bc]`}>
                    
                    <div className="mb-5 flex items-center justify-between">
                        <h3 className="text-xl font-bold">Filters</h3>
                        {activeCount > 0 && (
                            <button onClick={onClear} className="text-base underline cursor-pointer hover:text-[#7E00F3] dark:hover:text-white">
                                Clear all
                            </button>
                        )}
                    </div>

                    <div className="mb-5">
                        <label htmlFor="f-name" className={label}>Product name</label>
                        <input 
                            id="f-name"
                            type="search"
                            value={value.name}
                            onChange={(e) => onChange({ name: e.target.value })}
                            placeholder="e.g. Stratocaster"
                            className={field}
                         />
                    </div>
                        
                    <div className="mb-5">
                        <label htmlFor="f-category" className={label}>Category</label>
                        <select 
                        id="f-category"
                        value={activeCategory ?? ""}
                        onChange={(e) => onCategoryChange(e.target.value) }
                        className={field}>
                        <option value="">All categories</option>
                        {categories.map((c) => (
                            <option key={c.id} value={c.name}>{c.name}</option>
                        ))}
                        </select>
                    </div>
                        
                    <div className="mb-5">
                        <label htmlFor="f-brand" className={label}>Brand</label>
                        <select
                         id="f-brand"
                         value={value.brand}
                         onChange={(e) => onChange({ brand: e.target.value })}
                         className={field}>
                            <option value="">All brands</option>
                            {brands.map((b) => (
                                <option key={b} value={b}>{b}</option>
                            ))}
                         </select>
                    </div>

                    <div>
                        <span className={label}>Price range ($)</span>
                        <div className="flex items-center gap-2">
                            <input 
                            type="number"
                            value={value.minPrice}
                            onChange={(e) => onChange({ minPrice: e.target.value })}
                            placeholder="Min"
                            className={field}
                            />
                            <span aria-hidden="true">-</span>
                            <input 
                            type="number" min="0" inputMode="numeric" aria-label="Maximum price"
                            value={value.maxPrice}
                            onChange={(e) => onChange({ maxPrice: e.target.value })}
                            placeholder="Max"
                            className={field}
                            />
                        </div>
                        {invalidRange && (
                            <p className="mt-2 text-base text-red-600 dark:text-red-400">
                                Minimum is higher than maximum.
                            </p>
                        )}
                    </div>
                    </div>
            </aside>
        )
};

export default FilterSideBar