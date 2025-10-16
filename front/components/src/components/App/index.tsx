import Main from '../Main/index.tsx';
import Header from '../Header/index.tsx';
import Footer from '../Footer/index.tsx';
import pizza from '../../assets/images/pizza-svgrepo-com.svg';



const App = () => {
  const customers = [{ name: "Alice", age: 25 }, { name: "Bob", age: 30 }, { name: "Charlie", age: 35 }];
 


  return (
    <div>
      <Header title="Welcome to My App" children={<img src={pizza} alt="JS Logo" />} />
      <div>
        <Main name={customers[0].name} age={customers[0].age} />
        <p>
        </p>
      </div>
      <div>
        <Main name={customers[1].name} age={customers[1].age} />
      </div>
      <div>
        <Main name={customers[2].name} age={customers[2].age} />
       
      </div>

      <Footer text="2023 My App" children={undefined} />
    </div>
  );
};

export default App;