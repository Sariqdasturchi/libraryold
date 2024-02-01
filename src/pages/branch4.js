import React from "react";
import Navbar from '../components/navbar';
import Footer from '../components/footer';
import styled from "styled-components";




const Branch1 = () => {
    return (
        <div className="branch">
            <Navbar />
            <div className="container">
                <BranchBox>
                    <h1>Hello</h1>
                </BranchBox>
            </div>
            <Footer />
        </div>
    )
}


const BranchBox = styled.div`
    margin-top: 75px;
`


export default Branch1;