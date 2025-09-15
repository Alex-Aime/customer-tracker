let customers = [
    { name: "Johhny", email: "johnistheman33@aol.com", purchases: ["Dog food", "Cholorine", "Watermelon"]},
    { name: "Selina", email: "reallover1995@gmail.com", purchases: ["Bananna Bread", "Motor Oil", "iPad Air", "Cat Food"]},
    { name: "Lisa", email:"thegreatoneslive64@yahoo.com", purchases: ["Lighter", "Newports 24ct"]
    }
];

console.log("-----Customer Records-----")
customers.forEach(cus => console.log(`${cus.name}:  ${cus.email}| ${cus.purchases} `))

// and and remove data using .push() and .shift()

const newCustomer = { name: "Donavan", email: "thedon@gmail.com", purchases:["Rice", "Fedora", "Cane", "Blazer"]};
customers.push(newCustomer);
console.log("\n Added Customer:",`${newCustomer.name}: ${newCustomer.email}| ${newCustomer.purchases}`);
const removedCus = customers.shift();
console.log("\n Removed Customer:",`${removedCus.name}: ${removedCus.email}| ${removedCus.purchases}`)

console.log("----Updated Customer Info----")
const updateCus = customers.find(e => e.email === "reallover1995@gmail.com")
if (updateCus) {
    updateCus.email = "lover1995@gmail.com"
    console.log(`\nUpdated Email\nWas reallover1995@gmail.com\nNow ${updateCus.email}`)
}
customers[1].purchases.push(" Gator Fur")
console.log(`Added Customer purchase: Gator Fur\nWas "Lighter, Newports"`)
console.log(customers[1].purchases)

// displays the finale customer information
console.log("-----Finale Information-----")
customers.forEach(cus => console.log(`${cus.name}:  ${cus.email}| Total Purchases ${cus.purchases.length} `))
