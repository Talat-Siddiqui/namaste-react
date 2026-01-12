const heading = React.createElement("h1", {id:'heading'}, "hello world from React!")// if console heading it is a object not html
    const root = ReactDOM.createRoot(document.getElementById('root'));// way of creating root in
    root.render(heading);// when it is rendering to dom then it will convert it to html not before