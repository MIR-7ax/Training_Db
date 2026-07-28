use('E_Commerce');

//Delete one product
// db.Orders.deleteMany(
//     {
//         status: "Delivered"
//     }

// );

//delete any item which has price less than 20
db.Products.deleteMany(
    {
        price: {$lt: 20}
    }
);