import { useState } from 'react';

export const useQueue = (Type) => {
  const [queue, setQueue] = useState([]);

  // Helper function to ensure item is of the correct type
  // const ensureType = (item) => {
  //   return item instanceof Type ? item : new Type(item);
  // };

  const enqueue = (item) => {
    // Ensure the item is of the correct type before adding to the queue
    // const typedItem = ensureType(item);
    setQueue((prev) => [...prev, item]);
  };

  const dequeue = () => setQueue((prev) => prev.slice(1));

  const peek = () => queue[0];

  const clear = () => setQueue([]);

  const edit = (id, updatedItem) => {
    // Ensure the updated item is of the correct type
    // const typedItem = ensureType(updatedItem);
    setQueue((prev) =>
      prev.map(
        (item) => (item.id === id ? { ...item, ...updatedItem } : item), // Update the item with the new properties
      ),
    );
  };

  const remove = (predicate) =>
    setQueue((prev) => prev.filter((item) => !predicate(item)));

  const size = queue.length;

  return { queue, enqueue, dequeue, peek, clear, remove, size, edit };
};
