let modalQt = 1;
let cart = [];
let modalKey = 0;


//LISTAGEM DAS PIZZAS

pizzaJson.map((item, index) => {
    let pizzaItem = document.querySelector('.models .pizza-item').cloneNode(true);

    pizzaItem.querySelector('.pizza-item--img img').src = item.img;

    pizzaItem.setAttribute('data-key', index);
    pizzaItem.querySelector('.pizza-item--price').innerHTML = `R$ ${item.price.toFixed(2)}`;
    pizzaItem.querySelector('.pizza-item--name').innerHTML = item.name; 
    pizzaItem.querySelector('.pizza-item--desc').innerHTML = item.description; 
    pizzaItem.querySelector('a').addEventListener('click', (evento)=> {
        
        evento.preventDefault();

        let key = evento.target.closest('.pizza-item').getAttribute('data-key');

        modalQt = 1;
        modalKey = key;

        document.querySelector('.pizzaBig img').src = pizzaJson[key].img;
        document.querySelector('.pizzaInfo h1').innerHTML = pizzaJson[key].name;
        document.querySelector('.pizzaInfo--desc').innerHTML = pizzaJson[key].description;
        document.querySelector('.pizzaInfo--actualPrice').innerHTML = `R$ ${pizzaJson[key].price.toFixed(2)}`
        document.querySelector('.pizzaInfo--size.selected').classList.remove('selected');
        document.querySelectorAll('.pizzaInfo--size').forEach((TAMANHO, index_tamanho) => {

            if (index_tamanho == 2) {
                TAMANHO.classList.add('selected');
            }
            TAMANHO.querySelector('span').innerHTML =pizzaJson[key].sizes[index_tamanho];
        });

        document.querySelector('.pizzaInfo--qt').innerHTML = modalQt;

        document.querySelector('.pizzaWindowArea').style.opacity = 0;
        document.querySelector('.pizzaWindowArea').style.display = 'flex';
        setTimeout(() => {
            document.querySelector('.pizzaWindowArea').style.opacity = 1;
        },200)
    })

    document.querySelector('.pizza-area').append(pizzaItem);

});

// EVENTOS DO MODAL

function closeModal() {
    document.querySelector('.pizzaWindowArea').style.opacity = 0;
    setTimeout(() => {
        document.querySelector('.pizzaWindowArea').style.display = 'none';
    }, 500);
}

document.querySelectorAll('.pizzaInfo--cancelButton, .pizzaInfo--cancelMobileButton').forEach((item) => {
    item.addEventListener('click', closeModal);
});

document.querySelector('.pizzaInfo--qtmais').addEventListener('click', () => {
    modalQt++;
    document.querySelector('.pizzaInfo--qt').innerHTML = modalQt;
});

document.querySelector('.pizzaInfo--qtmenos').addEventListener('click', () => {
    if(modalQt > 1){
        modalQt--;
        document.querySelector('.pizzaInfo--qt').innerHTML = modalQt;
    } 
});

document.querySelectorAll('.pizzaInfo--size').forEach((TAMANHO, index_tamanho) => {
        TAMANHO.addEventListener('click', (e) => {
        document.querySelector('.pizzaInfo--size.selected').classList.remove('selected');
        TAMANHO.classList.add('selected');
        document.querySelector('.pizzaInfo--actualPrice').innerHTML = `R$ ${pizzaJson[modalKey].price.toFixed(2)}`

    }); 
});

document.querySelector('.pizzaInfo--addButton').addEventListener('click', () => {
    let size = parseInt(document.querySelector('.pizzaInfo--size.selected').getAttribute('data-key'));
    let identifier = pizzaJson[modalKey].id+'@'+size;
    let key = cart.findIndex((item) => item.identifier == identifier);

    if (key > -1) {
        cart[key].qt += modalQt;
    } else {
        cart.push({
            identifier,
            id: pizzaJson[modalKey].id,
            size,
            qt: modalQt,
        })
    }

    updateCart();
    closeModal();

});

document.querySelector('.menu-openner').addEventListener('click', (e) => {
    if(cart.length > 0) {
        document.querySelector('aside').style.left = '0';
    }
});

document.querySelector('.menu-closer').addEventListener('click', (e) => {
    document.querySelector('aside').style.left = '100vw';
});

function updateCart() {

    document.querySelector('.menu-openner span').innerHTML = cart.length;

    if (cart.length > 0) {
        document.querySelector('aside').classList.add('show');

        document.querySelector('.cart').innerHTML = '';

        let subtotal = 0;
        let desconto = 0;
        let total = 0;

        for (let i in cart) {

            let pizzaItem = pizzaJson.find((item) => item.id == cart[i].id);

            subtotal+= pizzaItem.price * cart[i].qt;
            

            let cartItem = document.querySelector('.cart--item').cloneNode(true);

            let pizzaSizeName = pizzaItem.sizes[cart[i].size].replace('cm', 'cm');

            let pizzaName = `${pizzaItem.name} (${pizzaSizeName})`;

            cartItem.querySelector('img').src = pizzaItem.img;
            cartItem.querySelector('.cart--item-nome').innerHTML = pizzaName;
            cartItem.querySelector('.cart--item--qt').innerHTML = cart[i].qt;
            cartItem.querySelector('.cart--item-qtmais').addEventListener('click', () => {

                cart[i].qt++;
                updateCart();
            });
            cartItem.querySelector('.cart--item-qtmenos').addEventListener('click', () => {

                if (cart[i].qt > 1) {
                    cart[i].qt--;
                } else {
                    cart.splice(i, 1);
                }
                updateCart();
            });

            document.querySelector('.cart').append(cartItem);
  
        }
        
        desconto = subtotal * 0.1;
        total = subtotal - desconto;

        document.querySelector('.subtotal span:last-child').innerHTML = `R$ ${subtotal.toFixed(2)}`;
        document.querySelector('.desconto span:last-child').innerHTML = `R$ ${desconto.toFixed(2)}`;
        document.querySelector('.total span:last-child').innerHTML = `R$ ${total.toFixed(2)}`;


    } else {
        document.querySelector('aside').classList.remove('show');
        document.querySelector('aside').style.left = '100vw'
    }

}