import React from "react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import styled from "styled-components";
import Header from "../components/header";
import { Link } from "react-router-dom";
import PostImage from '../images/books/book.jpg';



const News = () => {
    return (
        <div>
            <div>
                <Navbar />
            </div>
            <div className="container">
                <Link style={{color: '#000'}} to='/single-post'>
                    <NewsBox>
                        <Header title={"Posts"} />
                        <NewsItems>
                            <NewsItem>
                                <NewsItemImage>
                                    <img src={PostImage} alt="news_image" />
                                </NewsItemImage>
                                <NewsInformationBox>
                                    <p>News data</p>
                                    <h5>News title</h5>
                                    <Link to='/'>
                                        Batafsil...
                                    </Link>
                                </NewsInformationBox>
                            </NewsItem>
                        </NewsItems>
                    </NewsBox>
                </Link>
            </div>
            <div>
                <Footer />
            </div>
        </div>
    )
}


const NewsBox = styled.div`
    margin-top: 85px;
`

const NewsItems = styled.div`
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    grid-gap: 10px;
`

const NewsItem = styled.div`
    width: 100%;
    box-shadow: 1px 1px 4px 3px rgba(0, 0, 0, 0.1);
    border-radius: 10px;
    overflow: hidden;
`

const NewsItemImage = styled.div`
    width: 100%;
    height: 250px;
    overflow: hidden;
    transition: all 0.5s;

    img {
        width: 100%;
        transition: all 0.5s;

        &:hover {
            transform: scale(1.1);
        }
    }
`

const NewsInformationBox = styled.div`
    padding: 0px 10px;

    p {
        margin: 0;
        margin-bottom: 2px;
        font-size: 12px;
    }

    h5 {
        font-size: 16px;
    }

    a {
        text-decoration: none;
        color: #000;
        font-size: 12px;
    }
`



export default News;