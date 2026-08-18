import { useState } from "react";
import Logo from "./Logo";
import Form from "./Form";
import PackingList from "./PackingList";
import Stats from "./Stats";

function App() {
  const [items, setitems] = useState([]);
  function handleItems(item) {
    setitems((items) => [...items, item]);
  }
  function handleDelete(id) {
    setitems((items) => items.filter((item) => item.id !== id));
  }
  function handleToogleitems(id) {
    setitems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item,
      ),
    );
  }
  function handleClearedItems() {
    const confirmed = window.confirm("Are u Sure?");
    confirmed && setitems([]);
  }
  return (
    <div className="app">
      <Logo />
      <Form onAddItems={handleItems} />
      <PackingList
        items={items}
        onDelete={handleDelete}
        onToggle={handleToogleitems}
        OnClearItems={handleClearedItems}
      />
      <Stats items={items} />
    </div>
  );
}

export default App;
