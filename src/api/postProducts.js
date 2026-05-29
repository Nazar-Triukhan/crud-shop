export default async function postProducts(data) {
  const options = {
    method: "POST",
    body: JSON.stringify(data),

    headers: {
      "Content-Type": "application/json; charset=UTF-8",
    },
  }

    const res = await fetch(`http://localhost:3001/products`, options)
    return res.json()

  }

