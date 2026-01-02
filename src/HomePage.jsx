import { createContext, useState } from "react";
import Infopage from "./Infopage.jsx";
import Details from "./Details.jsx";

const UserContext = createContext();

function HomePage() {

    const [info, setInfo] = useState({
        name: "Galaxy Apartment",
        description: "safe place, tallest tower in north India",
        price: 1500,
        location: "Noida",
    });

    return (
        <>
            <UserContext.Provider value={{ info, setInfo }}>
                <Infopage />
            </UserContext.Provider>
        </>
    )
}
export default HomePage;
export { UserContext };