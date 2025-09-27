
      const el = React.createElement("h1", {id:"heading"},"Namaste React from React");

      const jsxEl = <h1 id="heading">Namaste React from JSX</h1>;

      const root = ReactDOM.createRoot(document.getElementById("root"));

      root.render(el);
      root.render(jsxEl);