 
 
//  interface Product {
//     id: number;
//     name: string;
//     price: number;
// }

//  interface Sales {
//     totalSales: number;
//     unitsSold:number;
//     averagePrice:number;
// }

// export class NetworkError extends Error{
//     constructor(message: string) {
//         super(message);
//         this.name = "NetworkError....."
//     }
// }

// export class DataError extends Error{
//     constructor(message: string) {
//         super(message);
//             this.name = "DataError...missing fields in the API response";
//         }
//     }



// const productCatalog: Product[]
//     =[
//     {id: 1, name: "Laptop", price: 1200},  
//     {id: 2, name: "Headphones", price: 200 }
//     ];

// const salesReport: Sales[]
//     =[
//         {totalSales: 10000, unitsSold: 100, averagePrice: 100}
//     ];

// export function fetchProductCatalog() {
//     return new Promise<Product[]> ((resolve, reject) => {
//         setTimeout(() => {
//             if (Math.random() < 0.8) {
//                 resolve(productCatalog)
//             }else{
//                 reject(("Failed to fetch product catalog"));
//                  // reject((new NetworkError("Failed to fetch product catalog")))
//             }
//         }, 1000);
//     });
// };
// // fetchProductCatalog().then(catalog=>console.log(catalog))

// export function fetchProductReviews(productId: number) {
//     return new Promise<string[]> ((resolve, reject) => {
//         const reviews: string[] = ['good product','I love this product'];
//         setTimeout(() => {
//             if(Math.random() < 0.3){
//                 resolve(reviews)
//             }else{
//                 reject((`Failed to fetch reviews for product ID ${productId}`))
//                 // reject((new NetworkError(`Failed to fetch reviews for product ID ${productId}`)))
//             }
//             }, 1500)
//     })
// }
// // fetchProductReviews(1).then(review=>console.log(review))

// export function fetchSalesReport() {
//     return new Promise<Sales[]>((resolve, reject) =>{
//         setTimeout(() => {
//             if(Math.random() < 0.8) {
//                 resolve(salesReport)
//             }else{
//                 reject(("Failed to fetch sales report"))
//                 // reject((new NetworkError("Failed to fetch sales report")))
//             }
//         })
//     })
// }
// // fetchSalesReport().then(final => console.log(final))

 
 
interface Product {
    id: number;
    name: string;
    price: number;
}

 interface Sales {
    totalSales: number;
    unitsSold:number;
    averagePrice:number;
}

export class NetworkError extends Error{
    constructor(message: string) {
        super(message);
        this.name = "network error";
    }
}

export class DataError extends Error{
    constructor(message: string) {
        super(message);
        this.name = "data error";
        }
    }



const productCatalog: Product[]
    =[
    {id: 1, name: "Laptop", price: 1200},  
    {id: 2, name: "Headphones", price: 200 }
    ];

 const review: {[id: number]:string[]} = {
    1:['I love this producct'],
    2:['I will defenately get this again']
 }
  

const salesReport: Sales[]
    =[
        {totalSales: 10000, unitsSold: 100, averagePrice: 100}
    ];

export function fetchProductCatalog() {
    return new Promise<Product[]> ((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.2) {
                resolve(productCatalog)
            }else{
                //reject(("Failed to fetch product catalog"));
                 reject((new NetworkError("Failed to fetch product catalog")))
            }
        }, 1000);
    });
};
// fetchProductCatalog().then(catalog=>console.log(catalog))

export function fetchProductReviews(productId: number) {
    return new Promise<string[]> ((resolve, reject) => {
        const dataReview = review[1]
        setTimeout(() => {
            if(Math.random() < 0.3){
                resolve(dataReview)
            }else{
                //reject((`Failed to fetch reviews for product ID ${productId}`))
                reject((new DataError(`Failed to fetch reviews for product ID ${productId}`)))
            }
            }, 1500)
    })
}
// fetchProductReviews(1).then(review=>console.log(review))

export function fetchSalesReport() {
    return new Promise<Sales[]>((resolve, reject) =>{
        setTimeout(() => {
            if(Math.random() < 0.8) {
                resolve(salesReport)
            }else{
                //reject(("Failed to fetch sales report"))
                reject((new NetworkError("Failed to fetch sales report")))
            }
        })
    })
}
// fetchSalesReport().then(final => console.log(final))