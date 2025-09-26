import React from "react";

// forwardRef ke saath child component
const FancyInput = React.forwardRef((props, ref) => {
  return <input ref={ref} placeholder="Fancy Input" {...props} />;
});

export default FancyInput;
