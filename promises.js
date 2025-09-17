const cart = ["dates", "chasews", "raisins"];
const promise = createOrder(cart);

promise.then(function (orderId) {
    console.log(orderId);
    return orderId;
})
    .then((data) => { return ProceedToPayment(data) })
    .then((data) => {
        console.log(data());
    })
    .catch((err) => console.log(err.message));
function validateCart(cart) {
    return true;
}

function createOrder(cart) {
    const pr = new Promise(function (resolve, reject) {
        if (!validateCart(cart)) {
            const err = new Error("cart in not valid");
            reject(err);
            return;

        }
        const orderId = "2498";
        if (orderId) {
            setTimeout(function () { resolve(orderId) }
                , 5000)
        }

    });
    return pr;
}
function ProceedToPayment(OrderId) {
    return new Promise((resolve, reject) => {
        resolve(()=>{console.log("i am the last")});
    })
}