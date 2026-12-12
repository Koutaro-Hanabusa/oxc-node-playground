import { renderToStaticMarkup } from "react-dom/server";

const App = ({ name }: { name: string }) => <p>hello, {name}</p>;
console.log(renderToStaticMarkup(<App name="buri" />));
