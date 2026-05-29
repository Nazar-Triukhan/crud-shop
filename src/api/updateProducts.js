export default async function updateProducts(data, id) {
    const options = {

method: "PATCH",

body: JSON.stringify(data),

headers: {

"Content-Type": "application/json; charset=UTF-8",

},

};

const res = await fetch(`http://localhost:3001/products/${id}`, options)
    return res.json()

}