export type Product = {
  id: number
  name: string
  category: string
  price: number
  color: string
  image: string
  badge?: string
  sizes: string
  stock: number
}

export const starterProducts: Product[] = [
  { id: 1, name: 'Everyday Runner', category: 'Sports Shoes', price: 128, color: 'Cloud / Cobalt', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85', badge: 'BESTSELLER', sizes: '7–13', stock: 24 },
  { id: 2, name: 'Sunday Court', category: 'Sneakers', price: 112, color: 'Chalk / Moss', image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=85', sizes: '6–12', stock: 18 },
  { id: 3, name: 'Trail Form 02', category: 'Hiking Shoes', price: 146, color: 'Stone / Ember', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85', badge: 'JUST IN', sizes: '7–14', stock: 9 },
  { id: 4, name: 'Soft Step Slide', category: 'Slides & Clogs', price: 78, color: 'Sand / Clay', image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=85', sizes: '5–12', stock: 32 },
  { id: 5, name: 'Weekend Pace', category: 'Sports Shoes', price: 134, color: 'Fog / Tangerine', image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=85', badge: 'NEW COLOR', sizes: '6–13', stock: 16 },
  { id: 6, name: 'The Easy Miles', category: 'Sports Shoes', price: 138, color: 'Midnight / Lime', image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=85', sizes: '7–14', stock: 21 },
  { id: 7, name: 'Day Off Low', category: 'Sneakers', price: 104, color: 'Oat / Gum', image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=85', badge: 'EASY FAVORITE', sizes: '5–12', stock: 27 },
  { id: 8, name: 'City Walk 01', category: 'Walking Shoes', price: 118, color: 'White / Forest', image: 'https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=900&q=85', sizes: '6–13', stock: 14 },
  { id: 9, name: 'Ridgeline Hiker', category: 'Hiking Shoes', price: 158, color: 'Moss / Granite', image: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=900&q=85', badge: 'MADE FOR OUT THERE', sizes: '7–14', stock: 11 },
  { id: 10, name: 'Switchback Low', category: 'Hiking Shoes', price: 152, color: 'Clay / Ink', image: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=85', sizes: '6–13', stock: 8 },
  { id: 11, name: 'After Hours Mule', category: 'Everyday', price: 92, color: 'Espresso / Bone', image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=85', sizes: '5–12', stock: 19 },
  { id: 12, name: 'Sunday Errand', category: 'Walking Shoes', price: 86, color: 'Lilac / Chalk', image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=85', sizes: '5–11', stock: 23 },
  { id: 13, name: 'First Light Knit', category: 'Sports Shoes', price: 142, color: 'Cloud / Persimmon', image: '/products/first-light-knit.png', badge: 'NEW ARRIVAL', sizes: '6–13', stock: 17 },
  { id: 14, name: 'Park Bench Classic', category: 'Sneakers', price: 108, color: 'Navy / Chalk', image: '/products/park-bench-classic.png', sizes: '5–12', stock: 20 },
  { id: 15, name: 'Overlook Trail', category: 'Hiking Shoes', price: 164, color: 'Pine / Ochre', image: '/products/overlook-trail.png', badge: 'TRAIL FAVORITE', sizes: '7–14', stock: 12 },
  { id: 16, name: 'Cloud Nine Clog', category: 'Slides & Clogs', price: 88, color: 'Mushroom / Cream', image: '/products/cloud-nine-clog.png', sizes: '5–12', stock: 26 },
]

export const categories = ['Everything', 'Sports Shoes', 'Sneakers', 'Walking Shoes', 'Hiking Shoes', 'Slides & Clogs', 'Everyday']
