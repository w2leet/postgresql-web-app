document.addEventListener('DOMContentLoaded', () => {
  const productTableBody = document.getElementById('product-table-body');

  // This is the URL of the API endpoint we created in our server.js
  fetch('http://localhost:3000/api/products')
    .then(response => response.json()) // Convert the response to JSON
    .then(products => {
      // Loop through each product and create a table row for it
      products.forEach(product => {
        const row = document.createElement('tr');

        row.innerHTML = `
          <td>${product.id}</td>
          <td>${product.name}</td>
          <td>${product.price}</td>
        `;

        productTableBody.appendChild(row);
      });
    })
    .catch(error => {
      console.error('Error fetching products:', error);
      productTableBody.innerHTML = '<tr><td colspan="3">Error loading data</td></tr>';
    });
});