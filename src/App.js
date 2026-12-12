import AppRouter from "components/AppRouter";
import Footer from "components/Footer/Footer";
import Header from "components/Header/Header";
import React from "react";
import 'styles/App.scss';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function App() {
    return (
        <div className="App">
            <Header />

            <AppRouter />

            <Footer />
        </div>
    );
}

export default App;
