import viteLogo from "./assets/vite.svg";
import "./App.css";
import Home from "./pages/Home";
import Header from "./layout/Header";

const App = () => {
  return (
    <>
      <h1>Proyecto SuperKompra</h1>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa adipisci
        deserunt ut nisi neque! Placeat delectus eaque optio. Non sapiente quo
        ab facilis reprehenderit vero nesciunt modi recusandae voluptates
        provident. Reprehenderit reiciendis facere dicta quas magnam alias ea
        consequatur velit, autem quaerat officiis incidunt adipisci cum maxime
        praesentium quidem, minus nihil sunt doloribus eligendi expedita,
        voluptatem iure saepe? Molestiae, dolor. Numquam enim tempore esse
        repellat, asperiores maiores, quam consectetur corrupti ex cupiditate
        illum dignissimos suscipit voluptas. Quos labore dicta, eos aperiam,
        itaque omnis ea, enim cum tempora soluta nobis? Eveniet? Quam harum
        error maiores rem unde, sunt aspernatur et officia ipsam magni. Natus
        accusantium, saepe ex optio minima nihil rem, in facilis et adipisci quo
        quam, error inventore vero ducimus!
      </p>

      <Header />
      <Home />
    </>
  );
};

export default App;
