import { HashRouter as Router, Routes, Route } from "react-router";
import Home from "../pages/Home";
import Counter from "../pages/Counter";
import Navigation from "./Navigation";
import Comment from "../pages/Comments";
import Products from "../pages/Products";
import Profile from "../pages/Profile";
import Todo from "../pages/Todo";
import Weather from "../pages/Weather";
import Buttons from "../pages/Buttons";

function AppRoutes() {
    return (
        <Router>
            <Navigation />
            <Routes>
                <Route index element={<Home />}/>
                <Route path="/counter" element={<Counter />}/>
                <Route path="/comment" element={<Comment />}/>
                <Route path="/products" element={<Products />}/>
                <Route path="/profile" element={<Profile />}/>
                <Route path="/todo" element={<Todo />}/>
                <Route path="/weather" element={<Weather />}/>
                <Route path="/buttons" element={<Buttons />}/>
            </Routes>
        </Router>
    )
}

export default AppRoutes;