import "./App.css";

function App() {
  return (
    <div className="container">
      <div className="receipt">
        <h2>Receipt</h2>

        <hr />

        <div className="heading">
          <span>Item</span>
          <span>Price</span>
        </div>

        <div className="row">
          <span>Item 1</span>
          <span>______ $</span>
        </div>

        <div className="row">
          <span>Item 2</span>
          <span>______ $</span>
        </div>

        <div className="row">
          <span>Item 3</span>
          <span>______ $</span>
        </div>

        <div className="row">
          <strong>Tax (10%)</strong>
        </div>

        <div className="row total">
          <strong>Total</strong>
          <strong>_________ $</strong>
        </div>

        <hr />

        <p className="footer">
          Thank You for Your Buying!<br />
          Please Visit Us Again
        </p>
      </div>
    </div>
  );
}

export default App;