import {imageCss, Title, Description,CardCSS} from "../../styles/typography.js";
import {Link} from"react-router" 
function CategoryCard({title,description,image}) {
    return(
    <div className={CardCSS}>
        <div className="h-[65%] w-full shrink-0">   
        <img className={imageCss} src={image} alt="category image"/>
        </div>
        <div className="h-[35%] p-3 flex flex-col ">
       <p className={Title}>{title}</p>
        <p className={Description}>{description}</p>
        </div>
        <Link className = "text-secondary font-semibold text-[0.8rem] px-2 mb-2 " to = "#">Explore more</Link>
    </div>
    )
}
export default CategoryCard;