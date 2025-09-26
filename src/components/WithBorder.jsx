function withBorder(WrappedComponent) {
  return function EnhancedComponent(props) {
    return (
      <div
        style={{
          border: "2px solid purple",
          borderRadius: "10px",
          padding: "10px",
          margin: "10px",
          backgroundColor: "#f9f1ff",
        }}
      >
        <h3 style={{ color: "purple" }}> This is Wrapped by HOC </h3>
        <WrappedComponent {...props} />
      </div>
    );
  };
}

export default withBorder;
