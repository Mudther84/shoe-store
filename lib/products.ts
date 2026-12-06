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
  { id: 1, name: 'Everyday Runner', category: 'Sports Shoes', price: 128, color: 'Cloud / Cobalt', image: '/images/products/everyday-runner.jpg', badge: 'BESTSELLER', sizes: '7–13', stock: 24 },
  { id: 2, name: 'Sunday Court', category: 'Sneakers', price: 112, color: 'Chalk / Moss', image: '/images/products/sunday-court.jpg', sizes: '6–12', stock: 18 },
  { id: 3, name: 'Trail Form 02', category: 'Hiking Shoes', price: 146, color: 'Stone / Ember', image: '/images/products/everyday-runner.jpg', badge: 'JUST IN', sizes: '7–14', stock: 9 },
  { id: 4, name: 'Soft Step Slide', category: 'Slides & Clogs', price: 78, color: 'Sand / Clay', image: '/images/products/soft-step-slide.jpg', sizes: '5–12', stock: 32 },
  { id: 5, name: 'Weekend Pace', category: 'Sports Shoes', price: 134, color: 'Fog / Tangerine', image: '/images/products/weekend-pace.jpg', badge: 'NEW COLOR', sizes: '6–13', stock: 16 },
  { id: 6, name: 'The Easy Miles', category: 'Sports Shoes', price: 138, color: 'Midnight / Lime', image: '/images/products/the-easy-miles.jpg', sizes: '7–14', stock: 21 },
  { id: 7, name: 'Day Off Low', category: 'Sneakers', price: 104, color: 'Oat / Gum', image: '/images/products/day-off-low.jpg', badge: 'EASY FAVORITE', sizes: '5–12', stock: 27 },
  { id: 8, name: 'City Walk 01', category: 'Walking Shoes', price: 118, color: 'White / Forest', image: '/images/products/city-walk-01.jpg', sizes: '6–13', stock: 14 },
  { id: 9, name: 'Ridgeline Hiker', category: 'Hiking Shoes', price: 158, color: 'Moss / Granite', image: '/images/products/ridgeline-hiker.jpg', badge: 'MADE FOR OUT THERE', sizes: '7–14', stock: 11 },
  { id: 10, name: 'Switchback Low', category: 'Hiking Shoes', price: 152, color: 'Clay / Ink', image: '/images/products/switchback-low.jpg', sizes: '6–13', stock: 8 },
  { id: 11, name: 'After Hours Mule', category: 'Everyday', price: 92, color: 'Espresso / Bone', image: '/images/products/sunday-court.jpg', sizes: '5–12', stock: 19 },
  { id: 12, name: 'Sunday Errand', category: 'Walking Shoes', price: 86, color: 'Lilac / Chalk', image: '/images/products/weekend-pace.jpg', sizes: '5–11', stock: 23 },
  { id: 13, name: 'First Light Knit', category: 'Sports Shoes', price: 142, color: 'Cloud / Persimmon', image: '/images/products/first-light-knit.png', badge: 'NEW ARRIVAL', sizes: '6–13', stock: 17 },
  { id: 14, name: 'Park Bench Classic', category: 'Sneakers', price: 108, color: 'Navy / Chalk', image: '/images/products/park-bench-classic.png', sizes: '5–12', stock: 20 },
  { id: 15, name: 'Overlook Trail', category: 'Hiking Shoes', price: 164, color: 'Pine / Ochre', image: '/images/products/overlook-trail.png', badge: 'TRAIL FAVORITE', sizes: '7–14', stock: 12 },
  { id: 16, name: 'Cloud Nine Clog', category: 'Slides & Clogs', price: 88, color: 'Mushroom / Cream', image: '/images/products/cloud-nine-clog.png', sizes: '5–12', stock: 26 },
]

export const categories = ['Everything', 'Sports Shoes', 'Sneakers', 'Walking Shoes', 'Hiking Shoes', 'Slides & Clogs', 'Everyday']
