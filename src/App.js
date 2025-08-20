import './App.css';
import Header from './components/Header';
import Cartao from './components/Cartao';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <Cartao
      foto="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPoJVl3Dwen_nnKqizhjarajqhD6xasKy5JQ&s"
      nome="lorena"
      profi="Stremear"
      descricao=" faz live"/>
      <Footer/>


    </div>
  );
}

export default App;
