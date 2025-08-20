
import ColorList from "./ColorList";
const ParentComponent = () => {
  const colors = ['Red', 'Green', 'Blue', 'Yellow'];

  return (
    <div>
      <h1>Color List</h1>
      <ColorList colors={colors} />
    </div>
  );
};

export default ParentComponent;