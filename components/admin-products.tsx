'use client'

import { useMemo, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Boxes, LayoutDashboard, Pencil, Plus, Search, ShieldAlert, Trash2, X } from 'lucide-react'
import { categories, starterProducts, type Product } from '@/lib/products'

type ProductDraft = Omit<Product, 'id'>
type AdminSection = 'overview' | 'products'

const emptyDraft: ProductDraft = {
  name: '',
  category: 'Sports Shoes',
  price: 0,
  color: '',
  image: '',
  sizes: '7–12',
  stock: 0,
  badge: '',
}

function Wordmark() {
  return <Link to="/" aria-label="Goodform home" className="inline-flex items-center gap-2.5 font-bold tracking-[-.06em] text-[#f4f7ff]"><span className="grid size-8 place-items-center rounded-full bg-[#3159e8] text-[15px] font-black text-white">g</span><span className="text-[22px]">goodform<span className="text-[#3159e8]">.</span></span></Link>
}

export function AdminProducts() {
  const [products, setProducts] = useState<Product[]>(() => starterProducts.map((product) => ({ ...product })))
  const [section, setSection] = useState<AdminSection>('overview')
  const [search, setSearch] = useState('')
  const [editingId, setEditingId] = useState<number | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const [draft, setDraft] = useState<ProductDraft>(emptyDraft)
  const [notice, setNotice] = useState('')

  const filteredProducts = useMemo(() => products.filter((product) => `${product.name} ${product.category} ${product.color}`.toLowerCase().includes(search.toLowerCase())), [products, search])
  const totalStock = products.reduce((sum, product) => sum + product.stock, 0)
  const lowStock = products.filter((product) => product.stock < 10).length

  function openNewProduct() {
    setEditingId(null)
    setDraft({ ...emptyDraft })
    setFormOpen(true)
    setNotice('')
  }

  function openEditProduct(product: Product) {
    setEditingId(product.id)
    setDraft({ ...product })
    setFormOpen(true)
    setNotice('')
  }

  function saveProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const product = { ...draft, price: Number(draft.price), stock: Number(draft.stock), badge: draft.badge || undefined }

    if (editingId === null) {
      setProducts((current) => [{ ...product, id: Date.now() }, ...current])
      setNotice('Product added to this demo catalog.')
    } else {
      setProducts((current) => current.map((item) => item.id === editingId ? { ...product, id: editingId } : item))
      setNotice('Product changes saved in this demo catalog.')
    }
    setFormOpen(false)
  }

  function deleteProduct(product: Product) {
    if (!window.confirm(`Remove ${product.name} from the demo catalog?`)) return
    setProducts((current) => current.filter((item) => item.id !== product.id))
    setNotice(`${product.name} removed from this demo catalog.`)
  }

  const inputClass = 'mt-1.5 w-full rounded-md border border-[#29364f] bg-[#111a2b] px-3 py-2.5 text-sm text-[#f4f7ff] outline-none transition focus:border-[#3159e8] focus:ring-2 focus:ring-[#3159e8]/20'

  return <div className="min-h-screen bg-[#080b12] text-[#f4f7ff]">
    <header className="flex h-[72px] items-center justify-between border-b border-[#29364f] px-5 sm:px-8">
      <Wordmark />
      <div className="flex items-center gap-4"><span className="hidden rounded-full border border-[#3159e8]/40 bg-[#152340] px-3 py-1.5 text-[10px] font-bold tracking-[.12em] text-[#cbd8ff] sm:inline-flex">ADMIN DEMO</span><Link to="/" className="inline-flex items-center gap-2 text-xs font-medium text-[#a7b4ca] transition hover:text-white"><ArrowLeft size={15} /> Back to shop</Link></div>
    </header>

    <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[230px_minmax(0,1fr)]">
      <aside className="border-b border-[#29364f] p-4 lg:min-h-[calc(100vh-72px)] lg:border-b-0 lg:border-r lg:p-6">
        <p className="mb-3 px-3 text-[10px] font-bold tracking-[.17em] text-[#8190aa]">WORKSPACE</p>
        <nav aria-label="Admin navigation" className="flex gap-2 lg:flex-col">
          <button type="button" onClick={() => { setSection('overview'); setFormOpen(false) }} aria-current={section === 'overview' ? 'page' : undefined} className={`inline-flex items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm transition ${section === 'overview' ? 'bg-[#152340] text-white' : 'text-[#a7b4ca] hover:bg-[#111a2b] hover:text-white'}`}><LayoutDashboard size={16} /> Overview</button>
          <button type="button" onClick={() => setSection('products')} aria-current={section === 'products' ? 'page' : undefined} className={`inline-flex items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm transition ${section === 'products' ? 'bg-[#152340] text-white' : 'text-[#a7b4ca] hover:bg-[#111a2b] hover:text-white'}`}><Boxes size={16} /> Products <span className="ml-auto text-xs text-[#8190aa]">{products.length}</span></button>
        </nav>
        <div className="mt-8 hidden rounded-lg border border-[#29364f] bg-[#111a2b] p-4 lg:block"><p className="text-[10px] font-bold tracking-[.13em] text-[#8190aa]">QUICK NOTE</p><p className="mt-2 text-xs leading-5 text-[#a7b4ca]">This interface is a front-end demo. Product edits reset when the page reloads.</p></div>
      </aside>

      <main className="min-w-0 px-5 py-8 sm:px-8 sm:py-10">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-[10px] font-bold tracking-[.18em] text-[#8190aa]">GOODFORM / ADMIN</p><h1 className="mt-2 text-3xl font-semibold tracking-[-.05em] sm:text-[38px]">{section === 'overview' ? 'A clear view of the store.' : 'Your product catalog.'}</h1><p className="mt-2 text-sm text-[#a7b4ca]">{section === 'overview' ? 'A quick look at the catalog and inventory.' : 'Add, edit, and remove products from the demo catalog.'}</p></div>
          {section === 'products' && <button type="button" onClick={openNewProduct} className="inline-flex items-center gap-2 rounded-md bg-[#3159e8] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2449cf]"><Plus size={16} /> Add product</button>}
        </div>

        <div role="note" className="mb-6 flex items-start gap-3 rounded-lg border border-amber-300/20 bg-amber-300/[.06] px-4 py-3.5 text-xs leading-5 text-[#d7c9a9]"><ShieldAlert size={16} className="mt-0.5 shrink-0 text-amber-200" /><p><strong className="font-semibold text-[#f0dfb8]">Front-end demo only.</strong> The storefront no longer links to this page, but anyone who knows <code className="rounded bg-black/20 px-1 py-0.5">/admin</code> can still open it. It has no real access control or saved data.</p></div>

        {notice && <p role="status" className="mb-5 rounded-md border border-[#3159e8]/40 bg-[#152340] px-4 py-3 text-sm text-[#d5deff]">{notice}</p>}

        <section aria-label="Catalog summary" className="grid gap-3 sm:grid-cols-3">
          <article className="rounded-lg border border-[#29364f] bg-[#111a2b] p-5"><p className="text-[10px] font-bold tracking-[.13em] text-[#8190aa]">ACTIVE STYLES</p><p className="mt-2 text-3xl font-semibold tracking-[-.05em]">{products.length}</p><p className="mt-1 text-xs text-[#a7b4ca]">Across the collection</p></article>
          <article className="rounded-lg border border-[#29364f] bg-[#111a2b] p-5"><p className="text-[10px] font-bold tracking-[.13em] text-[#8190aa]">PAIRS IN STOCK</p><p className="mt-2 text-3xl font-semibold tracking-[-.05em]">{totalStock}</p><p className="mt-1 text-xs text-[#a7b4ca]">Available inventory</p></article>
          <article className="rounded-lg border border-[#29364f] bg-[#111a2b] p-5"><p className="text-[10px] font-bold tracking-[.13em] text-[#8190aa]">LOW STOCK</p><p className="mt-2 text-3xl font-semibold tracking-[-.05em]">{lowStock}</p><p className="mt-1 text-xs text-[#a7b4ca]">Styles with fewer than 10 pairs</p></article>
        </section>

        {section === 'overview' ? <section className="mt-8 rounded-lg border border-[#29364f] bg-[#111a2b] p-5 sm:p-6"><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-lg font-semibold">A few to keep an eye on</h2><p className="mt-1 text-xs text-[#a7b4ca]">The styles with the least stock on hand.</p></div><button type="button" onClick={() => setSection('products')} className="text-xs font-semibold text-[#9aafff] hover:text-white">View products</button></div><div className="mt-5 divide-y divide-[#29364f]">{products.filter((product) => product.stock < 10).sort((a, b) => a.stock - b.stock).map((product) => <div key={product.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"><img src={product.image} alt="" className="size-11 rounded-md object-cover" /><div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{product.name}</p><p className="mt-0.5 text-xs text-[#a7b4ca]">{product.category}</p></div><span className="rounded-full bg-amber-300/10 px-2.5 py-1 text-xs font-semibold text-amber-100">{product.stock} left</span></div>)}</div></section> : <section className="mt-8 grid gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
          <div className="min-w-0 overflow-hidden rounded-lg border border-[#29364f] bg-[#111a2b]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#29364f] p-4 sm:p-5"><div><h2 className="font-semibold">Products</h2><p className="mt-1 text-xs text-[#a7b4ca]">{filteredProducts.length} of {products.length} styles</p></div><label className="relative block w-full sm:w-64"><span className="sr-only">Search products</span><Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8190aa]" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search catalog" className="w-full rounded-md border border-[#29364f] bg-[#080b12] py-2 pl-9 pr-3 text-xs text-white outline-none placeholder:text-[#8190aa] focus:border-[#3159e8]" /></label></div>
            <div className="overflow-x-auto"><table className="w-full min-w-[680px] text-left text-sm"><thead className="bg-[#0c1220] text-[10px] font-bold tracking-[.12em] text-[#8190aa]"><tr><th className="px-5 py-3">PRODUCT</th><th className="px-4 py-3">CATEGORY</th><th className="px-4 py-3">PRICE (AED)</th><th className="px-4 py-3">STOCK</th><th className="px-5 py-3 text-right">ACTIONS</th></tr></thead><tbody className="divide-y divide-[#29364f]">{filteredProducts.map((product) => <tr key={product.id} className="transition hover:bg-white/[.02]"><td className="px-5 py-3"><div className="flex items-center gap-3"><img src={product.image} alt="" className="size-10 rounded-md object-cover" /><div><p className="font-medium">{product.name}</p><p className="mt-0.5 text-xs text-[#8190aa]">{product.color}</p></div></div></td><td className="px-4 py-3 text-xs text-[#a7b4ca]">{product.category}</td><td className="px-4 py-3">{new Intl.NumberFormat('en-AE', { style: 'currency', currency: 'AED', maximumFractionDigits: 0 }).format(product.price)}</td><td className="px-4 py-3"><span className={product.stock < 10 ? 'text-amber-200' : 'text-[#dbe2f1]'}>{product.stock} pairs</span></td><td className="px-5 py-3"><div className="flex justify-end gap-1"><button type="button" onClick={() => openEditProduct(product)} aria-label={`Edit ${product.name}`} className="grid size-9 place-items-center rounded-md text-[#a7b4ca] hover:bg-[#192844] hover:text-white"><Pencil size={15} /></button><button type="button" onClick={() => deleteProduct(product)} aria-label={`Delete ${product.name}`} className="grid size-9 place-items-center rounded-md text-[#a7b4ca] hover:bg-red-500/10 hover:text-red-200"><Trash2 size={15} /></button></div></td></tr>)}</tbody></table>{filteredProducts.length === 0 && <p className="px-5 py-10 text-center text-sm text-[#a7b4ca]">No products match that search.</p>}</div>
          </div>

          {formOpen && <aside aria-labelledby="product-form-title" className="h-fit rounded-lg border border-[#29364f] bg-[#111a2b] p-5"><div className="mb-5 flex items-start justify-between gap-3"><div><p className="text-[10px] font-bold tracking-[.14em] text-[#8190aa]">CATALOG EDITOR</p><h2 id="product-form-title" className="mt-1 text-lg font-semibold">{editingId === null ? 'Add a product' : 'Edit product'}</h2></div><button type="button" onClick={() => setFormOpen(false)} aria-label="Close product editor" className="grid size-8 place-items-center rounded-md text-[#a7b4ca] hover:bg-[#192844] hover:text-white"><X size={16} /></button></div><form onSubmit={saveProduct} className="flex flex-col gap-3"><label className="text-xs font-medium">Product name<input required maxLength={80} value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} className={inputClass} /></label><div className="grid grid-cols-2 gap-3"><label className="text-xs font-medium">Category<select value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value })} className={inputClass}>{categories.slice(1).map((category) => <option key={category}>{category}</option>)}</select></label><label className="text-xs font-medium">Price (AED)<input required min="1" type="number" value={draft.price || ''} onChange={(event) => setDraft({ ...draft, price: Number(event.target.value) })} className={inputClass} /></label></div><label className="text-xs font-medium">Colorway<input required value={draft.color} onChange={(event) => setDraft({ ...draft, color: event.target.value })} className={inputClass} /></label><div className="grid grid-cols-2 gap-3"><label className="text-xs font-medium">Sizes<input required value={draft.sizes} onChange={(event) => setDraft({ ...draft, sizes: event.target.value })} className={inputClass} /></label><label className="text-xs font-medium">Stock<input required min="0" type="number" value={draft.stock} onChange={(event) => setDraft({ ...draft, stock: Number(event.target.value) })} className={inputClass} /></label></div><label className="text-xs font-medium">Image URL<input required type="url" value={draft.image} onChange={(event) => setDraft({ ...draft, image: event.target.value })} className={inputClass} /></label><label className="text-xs font-medium">Badge <span className="font-normal text-[#8190aa]">(optional)</span><input value={draft.badge ?? ''} onChange={(event) => setDraft({ ...draft, badge: event.target.value })} className={inputClass} /></label><div className="mt-2 flex gap-2"><button type="submit" className="flex-1 rounded-md bg-[#3159e8] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#2449cf]">Save product</button><button type="button" onClick={() => setFormOpen(false)} className="rounded-md border border-[#29364f] px-4 py-2.5 text-sm font-medium text-[#c3ccdc] hover:bg-[#192844]">Cancel</button></div></form></aside>}
        </section>}
      </main>
    </div>
  </div>
}
