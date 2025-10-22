import { useParams } from 'react-router-dom';
import './detail.css';
import Header from './header';
import { EyeOutlined, HeartOutlined, HeartFilled, ShoppingOutlined, ShoppingFilled, ShoppingCartOutlined } from '@ant-design/icons';
import { FloatButton } from 'antd';

function Detail(data){
    const params = useParams();
    const id = params['id'];
    const products = data['products'];
    let product = products.find((p)=> {
        return p.id == id
    })
    const language = data["language"]
    const languages = data["languages"]
    return(
        <>
            {!(product === undefined) ? (
             <>   
            <Header data={data}/>
            <div className="body">
                <img src={product['image']} className='product-image' alt="product image" />
                <h2>{product.translations[language].title}</h2>
                <h4>{product.price}</h4>
                <p>{product.translations[language].description}</p>
                <FloatButton icon={<EyeOutlined />} description='3' shape='square' />
                <FloatButton icon={<HeartOutlined />} shape='square'style={{ marginRight: '50px'}} />
                <FloatButton icon={<ShoppingCartOutlined/>} shape='square'style={{ marginRight: '100px'}} />
            </div>
            </>
            ) : (
                <h1 style={{textAlign: "center"}}>{languages[language]['404']}</h1>
            )}
        </>
    )
}
export default Detail;