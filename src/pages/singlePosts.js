import React from "react";
import Navbar from '../components/navbar';
import Footer from '../components/footer';
import styled from "styled-components";




const SinglePosts = () => {
    return (
        <div>
            <div>
                <Navbar />
            </div>
            <div className="container">
                <SinglePostsBox>
                    <div>
                        <h1>Single Posts</h1>
                    </div>
                    <div>
                        <p>Content</p>
                    </div>
                </SinglePostsBox>
            </div>
            <div>
                <Footer />
            </div>
        </div>
    )
}

const SinglePostsBox = styled.div`
    width: 100%;
    margin-top: 75px;
    padding: 20px;
`

export default SinglePosts;