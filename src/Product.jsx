import React from 'react';

const Product = () => {
    function wel(){
        alert("Welcome to Product List")
        let a = 10
        let b = 20
        let result = a + b
        return result
    }

    return (
        <div>
            <h1>Product-List</h1>
            <button type="button" onClick={wel}></button>
        </div>
    );
};

export default Product;