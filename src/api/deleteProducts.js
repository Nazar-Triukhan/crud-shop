export default async function deleteProducts(id) {
    const res = await fetch(`http://localhost:3001/products/${id}`,{ method: 'DELETE'})
    return res.json()
}   