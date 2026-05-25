import { useEffect, useState } from "react";
import axios from "axios";

interface Product {
  id?: number;
  product_name: string;
  model_no: string;
  category: string;
  brand: string;
  product_code: string;
  color: string;
  units: string;
  dimensions: string;
  price: string;
  description: string;
  quantity: string;
  product_images?: string;
}

const ProductForm = () => {
  const [products, setProducts] = useState<Product[]>([]);

  const [formData, setFormData] = useState<Product>({
    product_name: "",
    model_no: "",
    category: "",
    brand: "",
    product_code: "",
    color: "",
    units: "",
    dimensions: "",
    price: "",
    description: "",
    quantity: "",
  });

  const [image, setImage] = useState<File | null>(null);

  // ====================================
  // HANDLE INPUT
  // ====================================

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ====================================
  // FETCH PRODUCTS
  // ====================================

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");

      setProducts(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ====================================
  // SUBMIT FORM
  // ====================================

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const data = new FormData();

      Object.entries(formData).forEach(([key, value]) => {
        data.append(key, value);
      });

      if (image) {
        data.append("product_images", image);
      }

      await axios.post(
        "http://localhost:5000/api/products",
        data
      );

      alert("Product Added Successfully");

      setFormData({
        product_name: "",
        model_no: "",
        category: "",
        brand: "",
        product_code: "",
        color: "",
        units: "",
        dimensions: "",
        price: "",
        description: "",
        quantity: "",
      });

      setImage(null);

      fetchProducts();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">

      <div className="max-w-7xl mx-auto">

        {/* TITLE */}

        <h1 className="text-3xl font-bold mb-6 text-center">
          Product Management
        </h1>

        {/* FORM */}

        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-2xl shadow-lg grid grid-cols-1 md:grid-cols-2 gap-4"
        >

          <input
            type="text"
            name="product_name"
            placeholder="Product Name"
            value={formData.product_name}
            onChange={handleChange}
            className="border p-3 rounded-lg"
            required
          />

          <input
            type="text"
            name="model_no"
            placeholder="Model Number"
            value={formData.model_no}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            name="category"
            placeholder="Category"
            value={formData.category}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            name="brand"
            placeholder="Brand"
            value={formData.brand}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            name="product_code"
            placeholder="Product Code"
            value={formData.product_code}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            name="color"
            placeholder="Color"
            value={formData.color}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            name="units"
            placeholder="Units"
            value={formData.units}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            name="dimensions"
            placeholder="Dimensions"
            value={formData.dimensions}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <input
            type="number"
            name="quantity"
            placeholder="Quantity"
            value={formData.quantity}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          {/* IMAGE */}

          <input
            type="file"
            onChange={(e) =>
              setImage(
                e.target.files ? e.target.files[0] : null
              )
            }
            className="border p-3 rounded-lg"
          />

          {/* DESCRIPTION */}

          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            className="border p-3 rounded-lg md:col-span-2"
            rows={4}
          />

          {/* BUTTON */}

          <button
            type="submit"
            className="bg-black text-white p-3 rounded-lg hover:bg-gray-800 transition md:col-span-2"
          >
            Add Product
          </button>
        </form>

        {/* TABLE */}

        <div className="mt-10 bg-white rounded-2xl shadow-lg overflow-x-auto">

          <table className="w-full min-w-[1000px]">

            <thead className="bg-black text-white">

              <tr>
                <th className="p-4 text-left">Image</th>
                <th className="p-4 text-left">Product</th>
                <th className="p-4 text-left">Model</th>
                <th className="p-4 text-left">Category</th>
                <th className="p-4 text-left">Brand</th>
                <th className="p-4 text-left">Code</th>
                <th className="p-4 text-left">Color</th>
                <th className="p-4 text-left">Units</th>
                <th className="p-4 text-left">Dimensions</th>
                <th className="p-4 text-left">Price</th>
                <th className="p-4 text-left">Qty</th>
              </tr>

            </thead>

            <tbody>

              {products.map((product) => (

                <tr
                  key={product.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-4">
                    {product.product_images && (
                      <img
                        src={`http://localhost:5000/${product.product_images}`}
                        alt=""
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                    )}
                  </td>

                  <td className="p-4">{product.product_name}</td>
                  <td className="p-4">{product.model_no}</td>
                  <td className="p-4">{product.category}</td>
                  <td className="p-4">{product.brand}</td>
                  <td className="p-4">{product.product_code}</td>
                  <td className="p-4">{product.color}</td>
                  <td className="p-4">{product.units}</td>
                  <td className="p-4">{product.dimensions}</td>
                  <td className="p-4">₹{product.price}</td>
                  <td className="p-4">{product.quantity}</td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default ProductForm;