import Header from './header';
import Content from './content';


function Home(data){
    return (
        <div>
            <Header data={data}/>
            <Content data={data}/>
        </div>
    )
}
export default Home;