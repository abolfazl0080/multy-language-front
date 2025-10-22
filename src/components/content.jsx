import { Carousel } from "antd";
import './content.css';
import { Link } from "react-router-dom";
function Content (data) {
    
    const products = data['data']['products']
    const banners = data['data']['banners']
    const language = data['data']['language']
    const languages = data['data']['languages']
    console.log(data)
    return(
        <div>
            <Carousel autoplay >
            {banners.map((banner)=>{
            return <div className="carousel-container">
                <a href={banner.link}>
                    <img src={banner.image} className="carousel-image" alt="carousel-3"/>
                </a>
            </div>
            })}
            </Carousel>
            <h2 className="title-last">{languages[language]["latestProduct"]}</h2>
            <div className="slider-product">
                {products.map((product)=>{
                    return <div className="product">
                        <img src={product.image} alt="product-1" />
                        <Link to={`/${product.id}`}>
                            <h3>{product.translations[language].title}</h3>
                        </Link>
                    </div>
                })}
                
            </div>
        </div>
    )
}

export default Content;