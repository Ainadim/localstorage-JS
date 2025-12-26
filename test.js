const item_Name = document.querySelector('#item-name')
const quantity_Name = document.querySelector('#quantity')
const add_To_Cart_Button = document.querySelector('#add-to-cart')

add_To_Cart_Button.addEventListener('click', function () {
    const item_Value = item_Name.value
    const quantity_value = quantity_Name.value

    add_On_Local_Storage(item_Value, quantity_value)
    display_Data(item_Value, quantity_value);
    item_Name.value = "";
    quantity_Name.value = "";

})

const display_Data = (item, quantity) => {
    const newElement = document.createElement('li')
    newElement.innerText = `
        ${item} : ${quantity}
    `
    document.querySelector('#item-list').appendChild(newElement)
}

const check_Previous_Data = () => {
    let cart = {}
    const cartItem = localStorage.getItem('cart')
    if (cartItem) {
        cart = JSON.parse(cartItem)
    }
    return cart
}

const add_On_Local_Storage = (item, quantity) => {
    const cart = check_Previous_Data()
    cart[item] = quantity;

    const cart_Stringify = JSON.stringify(cart)

    localStorage.setItem('cart', cart_Stringify)
}

const display_Cart_Data = () => {
    const cart_Data = localStorage.getItem('cart')
    const cart_Data_Parse = JSON.parse(cart_Data)

    for (const item in cart_Data_Parse) {
        display_Data(item, cart_Data_Parse[item])
    }
}
display_Cart_Data()