import {test, request} from '@playwright/test';

test("api testing", async({request}) => {

    let baseURL = "https://www.shoppersstack.com/shopping";
    let userId = 0;
    let jwtToken = "";
    let shopper_ID = 0;
    let Product_Id = 0;
    let item_Id = 0;

    let r1 = await request.post(`${baseURL}/users/login`, {
        data:{
            email: "vatanharika@gmail.com",
            password: "Vatan@123",
            role: "SHOPPER"
        }, ignoreHTTPSErrors:true
    })
    let logindata = await r1.json();
    
    userId = logindata.data.userId;
    console.log(userId);
    shopper_ID = userId;
    jwtToken = logindata.data.jwtToken;
    console.log(jwtToken);


    let r2 = await request.get(`${baseURL}/products/alpha`, {ignoreHTTPSErrors: true});
    let productData = await r2.json();
    Product_Id = await productData.data[2].productId;
    console.log(Product_Id);

    // let r3 = await request.post(`${baseURL}/shoppers/${shopper_ID}/wishlist`, {
    //     data: {
    //         "productId": Product_Id,
    //         "quantity": 1
    //     }, ignoreHTTPSErrors: true,
    //     headers:{
    //         Authorization: `Bearer ${jwtToken}`
    //     }
    // })
    // console.log(await r3.json());

    // let r4 = await request.get(`${baseURL}/shoppers/${shopper_ID}/wishlist`, 
    //   {
    //     headers: {
    //         Authorization: `Bearer ${jwtToken}`,
    //         "Content-Type": "application/json",
    //     }, ignoreHTTPSErrors: true});
    // let res = await r4.json();
    // console.log(res);

    // let r5 = await request.delete(`${baseURL}/shoppers/${shopper_ID}/wishlist/${Product_Id}`, {
    //     headers: {
    //         Authorization: `Bearer ${jwtToken}`,
    //         "Content-Type": "application/json",
    //     }, ignoreHTTPSErrors: true
    // });

    

    //cart

    // let addIteminCart = await request.post(`${baseURL}/shoppers/${shopper_ID}/carts`, {
    //     data: {
    //         "productId": Product_Id,
    //         "quantity": 1
    //     },
    //     headers: {
    //         Authorization: `Bearer ${jwtToken}`,
    //         "Content-Type": "application/json",
    //     }, ignoreHTTPSErrors: true
    // });

    // let addIteminCart = await addIteminCart.json();
    // console.log(addIteminCart);

    // let getItemFromCart = await request.get(`${baseURL}/shoppers/${shopper_ID}/carts`, {
    //     headers: {
    //         Authorization: `Bearer ${jwtToken}`,
    //         "Content-Type": "application/json",
    //     }, ignoreHTTPSErrors: true
    // });

    // getItemFromCart = await getItemFromCart.json();
    // item_Id = getItemFromCart.data[0].itemId;
    // console.log(getItemFromCart);

    // let cart3 = await request.put(`${baseURL}/shoppers/${shopper_ID}/carts/${item_Id}`, {
    //     data: {
    //         "productId": Product_Id,
    //         "quantity": 3
    //     },
    //     headers: {
    //         Authorization: `Bearer ${jwtToken}`,
    //         "Content-Type": "application/json",
    //     }, ignoreHTTPSErrors: true
    // });

    // let c3 = await cart3.json();
    // console.log(c3);


    // let cart4 = await request.delete(`${baseURL}/shoppers/${shopper_ID}/carts`, {
    //     headers: {
    //         Authorization: `Bearer ${jwtToken}`,
    //         "Content-Type": "application/json",
    //     }, ignoreHTTPSErrors: true
    // });


    // let addAddress = await request.post(`${baseURL}/shoppers/${shopper_ID}/address`, {
    //     data:{
    //         "address": {
    //             "addressId": 3,
    //             "buildingInfo": "Build No.4",
    //             "city": "Sangrur",
    //             "country": "India",
    //             "landmark": "Opp. DC Office",
    //             "name": "Visa Garden",
    //             "phone": "9876543210",
    //             "pincode": "148001",
    //             "state": "Punjab",
    //             "streetInfo": "Bus Stand Road",
    //             "type": "string"
    //         },
    //         "paymentMode": "COD"
    //     },
    //     headers: {
    //         Authorization: `Bearer ${jwtToken}`,
    //         "Content-Type": "application/json",
    //     }, ignoreHTTPSErrors: true
    // });

    // addAddress = await addAddress.json();
    // console.log(addAddress);

    
})

