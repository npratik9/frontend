import { useState } from "react"
import { NavLink } from "react-router"

const ProductListPage = () => {
  const [productDetail] = useState({
    _id: 234, 
    name: "Product One",
    slug: "product-one"
  })
  return (<>
    <NavLink to={'/test/'+productDetail.slug}>
      {productDetail.name}
    </NavLink>
  </>)
}
export default ProductListPage