import React, { useState } from "react";
import './AddProduct.css';
import upload_area from './../../assets/upload_area.svg';
import {toast} from "react-toastify";

const AddProduct = () => {

    const backend_url = process.env.REACT_APP_API_URL;
    const token = localStorage.getItem("token");
    const [image,setImage] = useState(false);
    const [productDetails, setProductDetails] = useState({
        name: "",
        category:"Sarees",
        new_price:"",
        old_price:""
    });

    console.log("Backend URL:", backend_url);


    const imageHandler = (e) =>{
        setImage(e.target.files[0]);
    }

    const changeHandler = (e)=>{
        setProductDetails({...productDetails,[e.target.name]:e.target.value})
        // console.log(productDetails);
    }

    const addProduct = async () =>{

        const formData = new FormData();
        formData.append("name",productDetails.name);
        formData.append("image",image);
        formData.append("category",productDetails.category);
        formData.append("new_price",productDetails.new_price);
        formData.append("old_price",productDetails.old_price);
    
        const response = await fetch(`${backend_url}/api/products`,{
            method:'POST',
            headers:{
                'Authorization': `Bearer ${token}`
            },
            body:formData,
        });
        if(response.ok){
            setProductDetails({
                name: "",
                category:"Sarees",
                new_price:"",
                old_price:""
            });
            setImage(false);
            toast.success('product added');
        }
        else toast.error("failed");
    }

    return ( 
        <div className="add-product">
            <div className="addproduct-itemfield">
                <p>Product Title</p>
                <input value={productDetails.name} onChange={changeHandler} type="text" name="name" placeholder="Type here"/>
                <div className="addproduct-price">
                    <div className="addproduct-itemfield">
                        <p>Price</p>
                        <input value={productDetails.old_price} onChange={changeHandler} type="text" name="old_price" placeholder="Type here"/>
                    </div>
                    <div className="addproduct-itemfield">
                        <p>Offer Price</p>
                        <input value={productDetails.new_price} onChange={changeHandler} type="text" name="new_price" placeholder="Type here"/>
                    </div>
                </div>
                <div className="addproduct-itemfield">
                    <p>Product Category</p>
                    <select value={productDetails.category} onChange={changeHandler} name="category" className="add-product-selector">
                        <option value="Sarees">Sarees</option>
                        <option value="Night wear">Night wear</option>
                        <option value="Bed Sheets">Bed Sheets</option>
                    </select>
                </div>
                <div className="addproduct-itemfield">
                    <label htmlFor="file-input">
                        <img src={image?URL.createObjectURL(image):upload_area} alt="" className="addproduct-thumbnail-img"/>
                    </label>
                    <input onChange={imageHandler} type="file" name='image' id='file-input' hidden/>
                </div>
                <button onClick={addProduct} className="addproduct-btn">ADD</button>
            </div>
        </div>
     );
}
 
export default AddProduct;


/*import React, { useState } from "react";
import './AddProduct.css';
import upload_area from './../../assets/upload_area.svg';
import {toast} from "react-toastify";

const AddProduct = () => {

    const backend_url = process.env.REACT_APP_API_URL;
    console.log("Backend URL:", backend_url);

    const token = localStorage.getItem("token");
    const [image,setImage] = useState(false);
    const [productDetails, setProductDetails] = useState({
        name: "",
        category:"Sarees",
        new_price:"",
        old_price:""
    });

    const imageHandler = (e) =>{
        setImage(e.target.files[0]);
    }

    const changeHandler = (e)=>{
        setProductDetails({...productDetails,[e.target.name]:e.target.value})
        // console.log(productDetails);
    }

    const addProduct = async () =>{

        const formData = new FormData();
        formData.append("name",productDetails.name);
        formData.append("image",image);
        formData.append("category",productDetails.category);
        formData.append("new_price",productDetails.new_price);
        formData.append("old_price",productDetails.old_price);

    if (!image) {
        toast.error("Please upload an image.");
        return;
    }

    
        const response = await fetch(`${backend_url}/api/products`,{
            method:'POST',
            headers:{
                'Authorization': `Bearer ${token}`
            },
            body:formData,
        });
        if(response.ok){
            setProductDetails({
                name: "",
                category:"Sarees",
                new_price:"",
                old_price:""
            });
            setImage(false);
            toast.success('product added');
        }
        //else toast.error("failed");
        else {
  const errText = await response.text(); // show the actual backend error
  toast.error("Failed to add product: " + errText);
}
    }

    return ( 
        <div className="add-product">
            <div className="addproduct-itemfield">
                <p>Product Title</p>
                <input value={productDetails.name} onChange={changeHandler} type="text" name="name" placeholder="Type here"/>
                <div className="addproduct-price">
                    <div className="addproduct-itemfield">
                        <p>Price</p>
                        <input value={productDetails.old_price} onChange={changeHandler} type="text" name="old_price" placeholder="Type here"/>
                    </div>
                    <div className="addproduct-itemfield">
                        <p>Offer Price</p>
                        <input value={productDetails.new_price} onChange={changeHandler} type="text" name="new_price" placeholder="Type here"/>
                    </div>
                </div>
                <div className="addproduct-itemfield">
                    <p>Product Category</p>
                    <select value={productDetails.category} onChange={changeHandler} name="category" className="add-product-selector">
                        <option value="Sarees">Sarees</option>
                        <option value="Night wear">Night wear</option>
                        <option value="Bed Sheets">Bed Sheets</option>
                    </select>
                </div>
                <div className="addproduct-itemfield">
                    <label htmlFor="file-input">
                        <img src={image?URL.createObjectURL(image):upload_area} alt="" className="addproduct-thumbnail-img"/>
                    </label>
                    <input onChange={imageHandler} type="file" name='image' id='file-input' hidden/>
                </div>
                <button onClick={addProduct} className="addproduct-btn">ADD</button>
            </div>
        </div>
     );
}
 
export default AddProduct;*/

/*import React, { useState } from "react";
import './AddProduct.css';
import upload_area from './../../assets/upload_area.svg';
import { toast } from "react-toastify";

const AddProduct = () => {
  const backend_url = process.env.REACT_APP_API_URL;
  const token = localStorage.getItem("token");

  const [image, setImage] = useState(false);
  const [productDetails, setProductDetails] = useState({
    name: "",
    category: "Sarees",
    new_price: "",
    old_price: ""
  });

  const imageHandler = (e) => {
    setImage(e.target.files[0]);
  };

  const changeHandler = (e) => {
    setProductDetails({ ...productDetails, [e.target.name]: e.target.value });
  };

  const addProduct = async () => {
    if (!image) {
      toast.error("Please upload a product image.");
      return;
    }

    const formData = new FormData();
    formData.append("name", productDetails.name);
    formData.append("category", productDetails.category);
    formData.append("new_price", productDetails.new_price);
    formData.append("old_price", productDetails.old_price);
    formData.append("image", image);

    console.log("🚀 Submitting with:", {
  image,
  name: productDetails.name,
  category: productDetails.category,
  new_price: productDetails.new_price,
  old_price: productDetails.old_price
});

console.log("🚀 Uploading Product:");
console.log("🖼️ Image File:", image);
console.log("📦 Form Data:", productDetails);



    try {
      const response = await fetch(`${backend_url}/api/products`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (response.ok) {
        toast.success("Product added successfully!");
        // Reset form
        setProductDetails({
          name: "",
          category: "Sarees",
          new_price: "",
          old_price: "",
        });
        setImage(false);
      } else {
        const errText = await response.text();
        toast.error("Failed to add product: " + errText);
      }

    } catch (err) {
      console.error("❌ Fetch error:", err);
      toast.error("Fetch failed: " + err.message);
    }
  };

  return (
    <div className="add-product">
      <div className="addproduct-itemfield">
        <p>Product Title</p>
        <input
          value={productDetails.name}
          onChange={changeHandler}
          type="text"
          name="name"
          placeholder="Type here"
        />

        <div className="addproduct-price">
          <div className="addproduct-itemfield">
            <p>Price</p>
            <input
              value={productDetails.old_price}
              onChange={changeHandler}
              type="number"
              name="old_price"
              placeholder="Type here"
            />
          </div>
          <div className="addproduct-itemfield">
            <p>Offer Price</p>
            <input
              value={productDetails.new_price}
              onChange={changeHandler}
              type="number"
              name="new_price"
              placeholder="Type here"
            />
          </div>
        </div>

        <div className="addproduct-itemfield">
          <p>Product Category</p>
          <select
            value={productDetails.category}
            onChange={changeHandler}
            name="category"
            className="add-product-selector"
          >
            <option value="Sarees">Sarees</option>
            <option value="Night wear">Night wear</option>
            <option value="Bed Sheets">Bed Sheets</option>
          </select>
        </div>

        <div className="addproduct-itemfield">
          <label htmlFor="file-input">
            <img
              src={image ? URL.createObjectURL(image) : upload_area}
              alt="thumbnail"
              className="addproduct-thumbnail-img"
            />
          </label>
          <input
            onChange={imageHandler}
            type="file"
            name="image"
            id="file-input"
            hidden
          />
        </div>

        <button onClick={addProduct} className="addproduct-btn">
          ADD
        </button>
      </div>
    </div>
  );
};

export default AddProduct;*/

/*import React, { useState } from "react";
import "./AddProduct.css";
import { toast } from "react-toastify";

const AddProduct = () => {
  const backend_url = process.env.REACT_APP_API_URL || "http://localhost:4001";

  const [image, setImage] = useState(null);
  const [productDetails, setProductDetails] = useState({
    name: "",
    category: "saree",
    new_price: "",
    old_price: "",
  });

  const imageHandler = (e) => {
    setImage(e.target.files[0]);
  };

  const changeHandler = (e) => {
    setProductDetails({
      ...productDetails,
      [e.target.name]: e.target.value,
    });
  };

  const addProduct = async () => {
    if (!image) {
      toast.error("Please select an image");
      return;
    }

    const formData = new FormData();
    formData.append("name", productDetails.name);
    formData.append("category", productDetails.category);
    formData.append("new_price", productDetails.new_price);
    formData.append("old_price", productDetails.old_price);
    formData.append("image", image); // 🔥 CRUCIAL: MUST be named "image"

    try {
      const token = localStorage.getItem("token");

const response = await fetch(`${backend_url}/api/products`, {
  method: "POST",
  headers: {
    Authorization: `Bearer ${token}`,
  },
  body: formData,
});


      const result = await response.json();
      if (response.ok) {
        toast.success("✅ Product added successfully");
      } else {
        toast.error(`❌ Failed to add product: ${JSON.stringify(result)}`);
      }
    } catch (err) {
      toast.error("❌ Error: " + err.message);
      console.error(err);
    }
  };

  return (
    <div className="add-product">
      <h1>Add Product</h1>
      <input
        type="text"
        name="name"
        value={productDetails.name}
        onChange={changeHandler}
        placeholder="Product Title"
      />
      <div className="prices">
        <input
          type="number"
          name="old_price"
          value={productDetails.old_price}
          onChange={changeHandler}
          placeholder="Price"
        />
        <input
          type="number"
          name="new_price"
          value={productDetails.new_price}
          onChange={changeHandler}
          placeholder="Offer Price"
        />
      </div>
      <select name="category" onChange={changeHandler}>
        <option value="saree">Saree</option>
        <option value="nightwear">Nightwear</option>
        <option value="bedsheet">Bed Sheet</option>
      </select>

      <div className="image-upload">
        <label htmlFor="file-input">
          <img
            src={image ? URL.createObjectURL(image) : "/placeholder.png"}
            alt="Product Preview"
          />
        </label>
        <input
          onChange={imageHandler}
          type="file"
          name="image" // ✅ required
          id="file-input"
          accept="image/*"
          hidden
        />
      </div>

      <button onClick={addProduct}>ADD</button>
    </div>
  );
};

export default AddProduct;

*/