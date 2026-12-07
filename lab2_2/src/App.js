import React from "react";
import Header from "./components/Header";
import Banner from "./components/Banner"
import MovieList from "./components/MovieList"
import Footer from "./components/Footer"
function App() {
  return (
    <div>
      <Header/>
      <Banner/>
      <MovieList/>
      <Footer/>
    </div>
  );
}

export default App;
