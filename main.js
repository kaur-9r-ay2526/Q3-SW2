// function for Discount Button
function getDiscount() {
    // declare variables
    let budgetValue = document.getElementById("budgerprice").value;
    // compute for the 20% discount
    let discountValue = Number (budgetValue * .2).toFixed(2);

    // display output using JS Method
    document.getElementById("brands").innerHTML = '
    <div class="container text-center bg- p-4 m-3 rounded" style="width: 30%;">
            <h2 >Reccomended Brands:</h2>
            <button type="button" class="btn btn-primary mt-3">Acer</button>
            <button type="button" class="btn btn-primary mt-3">Asus</button>
            <button type="button" class="btn btn-primary mt-3">Lenovo</button><br><br>
            <h2> Eligible Discount: <span class="badge bg-secondary">${Discounted Price}</span></h2>
        </div> ';
        
}
