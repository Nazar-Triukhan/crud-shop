const listRef = document.querySelector('.list')
import getProducts from "./api/getProducts"
import postProducts from "./api/postProducts"
import deleteProducts from "./api/deleteProducts"
import updateProducts from "./api/updateProducts"
const btnAddRef = document.querySelector('.btnAdd')
const backRef = document.querySelector('.back')
const closeBtnRef = document.querySelector('.close-modal')
const formRef = document.querySelector('.form')

let curentID = null


// getProducts().then((res) => createItem(res))
async function init(){
    const res = await getProducts()
    createItem(res)
}

init()



function createItem(products) {
    const item = products.map(({title, price,image, id, category, inStock}) => {
        return `<li id="${id}">
            <img src="${image}" alt="${title}">
            <h3>${title}</h3>
            <p>${price}</p>
            <p>${category}</p>
            <p class="${inStock? 'yes': 'no'}">${inStock? 'є в наявності': 'нема в наявності'}</p>
                    <button type="button" class="btn_remove" data-action="remove">видалити</button>
    <button type="button" class="btn_edit" data-action="edit">редагувати</button></td>
        </li>`
    }).join('')
    listRef.innerHTML = item

}

btnAddRef.addEventListener('click',openModal )

closeBtnRef.addEventListener('click', closeModal)




function openModal(){
        backRef.style.opacity = '1'
    backRef.style.pointerEvents = 'auto'
}

function closeModal(){
        backRef.style.opacity = '0'
    backRef.style.pointerEvents = 'none'
}


formRef.addEventListener('submit',async (e) => {
    e.preventDefault()
    // console.log(e.currentTarget.elements[0].value)
    const data = {
        image: e.currentTarget.elements[0].value,
        title: e.currentTarget.elements[1].value,
        price: e.currentTarget.elements[2].value,
        category: e.currentTarget.elements[3].value,
        inStock: e.currentTarget.elements[4].checked,
    }
    // console.log(data)
    if(curentID === null){
        await postProducts(data)
        const res = await getProducts()
        createItem(res)
        closeModal()
    formRef.reset()
    } else {
        await updateProducts(data, curentID)
        const res = await getProducts()
        createItem(res)
        closeModal()

    formRef.reset()
    }

})

listRef.addEventListener('click',async(e) => {
const action = e.target.dataset.action
const li = e.target.closest('li')
const id = li.id

  if(action === 'remove'){
    await deleteProducts(id)
    const res = await getProducts()
    createItem(res)  
  }

  if(action === 'edit'){
        openModal()
    curentID = id

  formRef.querySelectorAll('input')[0].value = li.querySelector('img').getAttribute('src')
  formRef.querySelectorAll('input')[1].value = li.querySelector('h3').textContent
  formRef.querySelectorAll('input')[2].value = Number(li.querySelectorAll('p')[0].textContent)
  formRef.querySelectorAll('input')[3].value = li.querySelectorAll('p')[1].textContent
  formRef.querySelectorAll('input')[4].checked = !li.querySelectorAll('p')[2].classList.contains('no')

  }
})
