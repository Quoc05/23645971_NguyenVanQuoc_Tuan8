import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const ProductContext = createContext(null)

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true)
      setError(null)
      try {
        const response = await fetch('https://dummyjson.com/products?limit=6')
        if (!response.ok) {
          throw new Error('Khong the lay danh sach san pham')
        }
        const data = await response.json()
        setProducts(data.products || [])
      } catch (fetchError) {
        setError(fetchError.message)
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  const value = useMemo(
    () => ({
      products,
      loading,
      error,
    }),
    [products, loading, error],
  )

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
}

export function useProductContext() {
  const context = useContext(ProductContext)
  if (!context) {
    throw new Error('useProductContext phai dung trong ProductProvider')
  }
  return context
}
