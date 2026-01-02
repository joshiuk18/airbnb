import { useContext } from 'react';
import { UserContext } from "./HomePage.jsx";
import Details from "./Details.jsx";

function Infopage() {

    const info = useContext(UserContext);

    let updateAll = () => {
        setInfo(Details);
    }

    return (
        <div>
            <p>Name: {info.name}</p>
            <p>Description: {info.description}</p>
            <p>Price: {info.price}</p>
            <p>Location: {info.location}</p>

            <button onClick={updateAll}>Show Info</button>
            <div>
                {Details.map((item, index) => (
                    <div key={index}>
                        <p className='border border-black'>Name: {item.name}</p>
                        <p>Description: {item.description}</p>
                        <p>Price: {item.price}</p>
                        <p>Location: {item.location}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}
export default Infopage;