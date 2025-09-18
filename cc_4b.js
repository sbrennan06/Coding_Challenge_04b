// in class coding project 4b

//step 2: define an array of 5 products

let products = [
    {sku: "E-9000", productName: "Wireless Router", category: "electronics", price: "15.99", inventory: "11"},
    {sku: "P-4250", productName: "Broccoli", category: "groceries", price: "3.99", inventory: "18"},
    {sku: "G-6816", productName: "Oatmeal", category: "groceries", price: "1.99", inventory: "48"},
    {sku: "C-6382", productName: "Lysol Wipes", category: "household", price: "5.97", inventory: "68"},
    {sku: "H-6268", productName: "Sandals", category: "apparel", price: "46.99", inventory: "7"},
]

products.forEach(products => console.log(`Sku: ${products.sku}, Product Name: ${products.productName}, Category: ${products.category}, Price: ${products.price}, Inventory ${products.inventory}`))


    // step 3 - category discounts
for (const product of products) {
    let discount = 0;
    switch (product.category) {
        case "electronics":
            discount = .2 // 20%
            break;
            case "groceries":
                discount = .17
                break;
                case "household":
                    discount = .1
                    break;
    }
    //place promoPrice integration here

let promoPrice = product.price * (1-discount);

}

//step 4 = customer type adjustment (if / else if)

let customerType = ("regular","student","senior")

const customers = [
{ id: 1, customerType: "regular", couponCode: "SAVE10", taxRate: 0.1,
    cart: [{ sku: "E-9000", qty: 2}, {sku: "P-4250", qty: 3}] },
{ id: 2, customerType: "student", couponCode: "STUDENT4LIFE", taxRate: 0.05,
    cart: [{ sku: "E-9000", qty: 4}, {sku: "G-6816", qty: 2}]},
{ id: 3, customerType: "senior", couponCode: "SKIPPINGSENIORS", taxRate: 0.15,
    cart: [{sku: "C-6382", qty: 1}, {sku: "H-6268", qty: 3}]
}

]

if (customerType === "student")
{
    extraDiscount = 0.05; // 5%
} else if (customerType === "senior")
    extraDiscount = 0.07; // 7%
