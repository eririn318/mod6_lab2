import {
    fetchProductCatalog,
    fetchProductReviews,
    fetchSalesReport,
    NetworkError,
    DataError
}
from "./apiSimulator"

fetchProductCatalog()
    .then((catalog) => {
        console.log("Product catalog: ", catalog);
        return fetchProductReviews(1)      
        // return fetchProductReviews(2)  
    })
    .then((review) => {
        console.log("Product Review: ", review);
        return fetchSalesReport()
      
    })
    .then((final) => {
        console.log("Final report:", final)    
    })
    .catch((error) => {
        if(error instanceof NetworkError){
            //console.error(error.message)
            console.error(`\n[NETWORK ERROR] ... (${error.message})`)
        }else if(error instanceof DataError){
            //console.error(error.message)
            console.error(`\n[DATA ERROR] ... (${error.message})`)
        }else{
        console.error("Error:", error)}
    })
    .finally(() => console.log("All API calls have been attempted."))
