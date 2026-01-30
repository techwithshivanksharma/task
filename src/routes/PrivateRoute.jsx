import { Routes, Route } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("token");
    return token ? children : <Routes><Route path="/login" /></Routes>;\\