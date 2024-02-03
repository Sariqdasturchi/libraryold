import React from "react";
import Navbar from '../components/navbar';
import Footer from '../components/footer';
import styled from "styled-components";


const Menuscripts = () => {
    return (
        <div>
            <Navbar />
            <div className="container">
                <MenuscriptsBox>
                    <h3>Menuscripts</h3>
                </MenuscriptsBox>
            </div>
            <Footer />
        </div>
    )
}


const MenuscriptsBox = styled.div`
    margin-top: 75px;
`



export default Menuscripts;