import { Statistics } from './components/Statistics/Statistics';
import data from './data/data.json';

export const App = () => {
  return (
    <div>
      <Statistics title="Upload stats" stats={data} />
      <Statistics stats={data} />
    </div>
  );
};

export default App;
