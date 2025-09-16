const cart = ["dates", "chasews", "raisins"];
const promise = createOrder(cart);

promise.then(function (orderId) {
    console.log(orderId);
});
function validateCart(cart)
{
    return false;
}

function createOrder(cart){
    const pr = new Promise(function(resolve, reject) {
        if(!validateCart(cart))
        {
            const err = new Error("cart in not valid");
            reject(err);
            return;
            
        }
        const orderId= "2498";
        if(orderId)
        {
             setTimeout(function()
             { resolve(orderId)}
             , 5000)
        }

    })  ;
    return pr;
}