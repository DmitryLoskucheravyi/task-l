// obj
// arr
// logic
// bank - user -> balance
// shop - items, price, balance

// obj

const x = 10

const curr = 44.5

const users = [
    { name: 'Liza', balance: 245, itemsCount: 0 },
    { name: 'Anna', balance: 87, itemsCount: 0 },
    { name: 'Ivan', balance: 312, itemsCount: 0 },
    { name: 'Petro', balance: 5, itemsCount: 0 },
    { name: 'Oksana', balance: 198, itemsCount: 0 },
    { name: 'Dmytro', balance: 430, itemsCount: 0 },
    { name: 'Sofia', balance: 62, itemsCount: 0 },
    { name: 'Maksym', balance: 500, itemsCount: 0 },
    { name: 'Kateryna', balance: 15, itemsCount: 0 },
];

const shop = {
    name: 'Rozetka',
    itemsCount: 4000,
    pricePerItem: 3,
    balance: 0
}

function buyIn(index, count = 1) {
    console.log('---------------------------------------------------')
    console.log('user ', users[index])
    console.log('shop ', shop)

    const price = shop.pricePerItem * count

    console.log('-----------')

    console.log('price ', price)
    console.log('-----------')

    users[index].balance -= price;
    shop.balance += price;

    shop.itemsCount -= count
    users[index].itemsCount += count

    console.log('user ', users[index])
    console.log('shop ', shop)
    console.log('---------------------------------------------------')
}



buyIn(0, 32)
buyIn(2, 102)
buyIn(5, 152)
buyIn(7, 180)
