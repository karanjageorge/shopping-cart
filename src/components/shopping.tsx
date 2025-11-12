import { useState } from "react";

interface ShoppingItem {
  name: string;
  quantity: number;
  price: number;
}

const ShoppingCart = () => {
  const [items, setItems] = useState<ShoppingItem[]>([]);
  const [newItem, setNewItem] = useState<ShoppingItem>({
    name: "",
    quantity: 0,
    price: 0,
  });

  // Calculate total
  const total = items.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0,
  );

  // Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNewItem({
      ...newItem,
      [name]: name === "name" ? value : Number(value),
    });
  };

  // Add new item
  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();

    //add validation that If the item has no name OR the quantity is 0 or less OR the price is 0 or less —stop adding it.
    if (!newItem.name || newItem.quantity <= 0 || newItem.price <= 0) return;

    setItems([...items, newItem]);
    setNewItem({ name: "", quantity: 0, price: 0 });
  };

  return (
    <div className="shopping-box">
      <form onSubmit={handleAddItem} className="form-section">
        <div className="header-row">
          <div className="box">Item</div>
          <div className="box">Quantity</div>
          <div className="box">Price Per Quantity</div>
        </div>

        <div className="input-row">
          <input
            type="text"
            name="name"
            value={newItem.name}
            onChange={handleChange}
            placeholder="e.g. Sugar"
            required
          />
          <input
            type="number"
            name="quantity"
            value={newItem.quantity}
            onChange={handleChange}
            placeholder="e.g. 2"
            required
          />
          <input
            type="number"
            name="price"
            value={newItem.price}
            onChange={handleChange}
            placeholder="e.g. 150"
            required
          />
        
          <button type="submit" className="add-btn">
            Add Item
          </button>
        </div>
      </form>

      <div className="item-list">
        {items.map((item, index) => (
          <div key={index} className="item-row">
            <span>{item.name}</span>
            <span>{item.quantity}</span>
            <span>{item.price}</span>
            <span>{item.quantity * item.price}</span>
          </div>
        ))}
      </div>

      <h3 className="grand-total">Grand Total: {total}</h3>
    </div>
  );
};

export default ShoppingCart;
