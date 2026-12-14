import React from "react";
import {createRoot} from "react-dom/client";
import "bootstrap/dist/css/bootstrap.rtl.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./base.css";
import Doctor from "./Doctor.jsx";
createRoot(document.getElementById("root")).render(<Doctor/>);
