using EcommerceBackend.Models;
using EcommerceBackend.Services;

var service = new ProductService();

// Add a product
service.AddProduct(new Product
{
    Name = "Test2",
    Price = 499.99m,
    Stock = 20
});

// Fetch and display all products
var products = service.GetAllProducts();
foreach (var p in products)
{
    Console.WriteLine($"{p.Id}: {p.Name} - ₹{p.Price} ({p.Stock} in stock)");
}