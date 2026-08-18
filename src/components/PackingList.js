import { useState } from "react";
import Item from "./Item";

export default function PackingList({
  items,
  onDelete,
  onToggle,
  OnClearItems,
}) {
  const [orderBy, setOrder] = useState("input");
  let sortedItems;
  if (orderBy === "input") sortedItems = items;
  if (orderBy === "description")
    sortedItems = items
      .slice()
      .sort((a, b) => a.description.localeCompare(b.description));
  if (orderBy === "packed")
    sortedItems = items
      .slice()
      .sort((a, b) => Number(a.packed) - Number(b.packed));
  return (
    <div className="list">
      <ul>
        {sortedItems.map((item) => (
          <Item
            item={item}
            key={item.id}
            onDelete={onDelete}
            onToggle={onToggle}
          />
        ))}
      </ul>
      <div className="actions">
        <select value={orderBy} onChange={(e) => setOrder(e.target.value)}>
          <option value={"input"}>sort by input order</option>
          <option value={"description"}>sort by description order</option>
          <option value={"packed"}>sort by packed order</option>
        </select>
        <button onClick={OnClearItems}>Clear All </button>
      </div>
    </div>
  );
}
