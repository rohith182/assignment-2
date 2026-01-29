//Hands-On 1: Shallow Copy (Controlled Mutation Use Case)
// ------------------------------------------------------ 
//Given Data:
      const user = {
                id: 101,
                name: "Ravi",
                preferences: {
                  theme: "dark",
                  language: "en"
                }
              };
 
  
//🎯 Task
     //1.Create a shallow copy of user

        const userCopy = { ...user };

    //2.Change:
         // i. name in the copied object
    

              userCopy.name = "Rahul";


          //ii. preferences.theme in the copied object

                userCopy.preferences.theme = "light";


          //iii .Log both original and copied objects

              console.log("Original User:", user);
console.log("Copied User:", userCopy);

          //iv. Observe what changes and what doesn’t


                // The name in the copied object changes, but the preferences.theme change affects both objects due to shallow copy.












//Hands-On 2: Deep Copy (Isolation & Safety Use Case)
//---------------------------------------------------

//   Given Data:
             const order = {
                  orderId: "ORD1001",
                 customer: {
                    name: "Anita",
                    address: {
                      city: "Hyderabad",
                      pincode: 500085
                    }
                  },
                  items: [
                    { product: "Laptop", price: 70000 }
                  ]
               };
//🎯 Task:
      //1. Create a deep copy of order


    const orderCopy = JSON.parse(JSON.stringify(order));

      //2. Modify in copied object:
           // i. customer.address.city
           // ii. items[0].price
           // iii. Verify original object remains unchanged


        orderCopy.customer.address.city = "Bangalore";
orderCopy.items[0].price = 65000;
console.log("Original Order:", order);
console.log("Copied Order:", orderCopy);   