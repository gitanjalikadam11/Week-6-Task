
/*
import ControlledInputs from "./ControlledInputs";

function App() {
  return (
    <div>
      <ControlledInputs />
    </div>
  );
}

export default App;
*/


/*
import UseEffectExample from "./UseEffectExample";
import "./index.css";

function App() {
  return <UseEffectExample />;
}

export default App;
*/

/*
import JsonServer from "./JsonServer";
import "./index.css";

function App() {
  return <JsonServer />;
}

export default App;
*/

/*
import FetchApiData from "./FetchApiData";
import "./index.css";

function App() {
  return <FetchApiData />;
}

export default App;
*/

/*
import CrudApp from "./CrudApp";
import "./index.css";

function App() {
  return <CrudApp />;
}

export default App;
*/

/*
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router";

import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import "./index.css";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
*/


/*
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router";

import Home from "./Home";
import Users from "./Users";
import UserDetails from "./UserDetails";
import "./index.css";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/users">Users</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<Users />} />
        <Route path="/users/:id" element={<UserDetails />} />
        <Route
          path="*"
          element={<h2 className="page">404 - Page Not Found</h2>}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
*/

/*
import FlexboxExample from "./FlexboxExample";
import "./index.css";

function App() {
  return <FlexboxExample />;
}

export default App;
*/

/*
import AxiosExample from "./AxiosExample";
import "./index.css";

function App() {
  return <AxiosExample />;
}

export default App;
*/

/*
import useWindowSize from "./useWindowSize";

function App() {
  const { width, height } = useWindowSize();

  return (
    <div className="container">
      <h1>useWindowSize Hook</h1>

      <div className="card">
        <h2>Browser Window Size</h2>
        <p>Width: {width}px</p>
        <p>Height: {height}px</p>
      </div>

      <p>Resize your browser to see the changes!</p>
    </div>
  );
}

export default App;
*/

/*
import useAxiosFetch from "./useAxiosFetch";

function App() {
  const {
    data: users,
    loading,
    error,
  } = useAxiosFetch("https://jsonplaceholder.typicode.com/users");

  return (
    <div className="container">
      <h1>useAxiosFetch Hook</h1>

      {loading && <p>Loading users...</p>}

      {error && <p className="error">Error: {error}</p>}

      {!loading && !error && (
        <div className="user-list">
          {users.map((user) => (
            <div className="user-card" key={user.id}>
              <h2>{user.name}</h2>
              <p>{user.email}</p>
              <p>{user.address.city}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
*/

/*
import { useState } from "react";
import ThemeContext from "./ThemeContext";
import ThemeButton from "./ThemeButton";

function App() {
  const [theme, setTheme] = useState("light");

  function toggleTheme() {
    setTheme((currentTheme) =>
      currentTheme === "light" ? "dark" : "light"
    );
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className={`app ${theme}`}>
        <h1>Context API Example</h1>
        <p>Current Theme: {theme}</p>
        <ThemeButton />
      </div>
    </ThemeContext.Provider>
  );
}

export default App;
*/

import { useStoreState, useStoreActions } from "easy-peasy";

function App() {
  const count = useStoreState((state) => state.count);

  const { increment, decrement, reset } = useStoreActions(
    (actions) => actions
  );

  return (
    <div className="container">
      <h1>Easy Peasy Redux</h1>

      <h2>Counter: {count}</h2>

      <div className="buttons">
        <button onClick={increment}>Increment +</button>
        <button onClick={decrement}>Decrement -</button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
}

export default App;