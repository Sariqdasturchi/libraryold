import React, { useState } from "react";
import Header from "./header";
import BookImage from '../images/books/book.jpg'
import styled from "styled-components";
import { FaArrowRight } from "react-icons/fa6";
import { IoCalendarOutline } from "react-icons/io5";
import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";



const OrderBooks = (props) => {
    const [like, setLike] = useState(true);
    console.log(like)


    const BookGrid = styled.div`
        padding-left: 20px;
        width: calc(100% - 300px);
        display: grid;
        grid-template-columns: repeat(${props.grid}, 1fr);
        grid-gap: 20px;
    `

    return (
        <>
            <div className="container mt-2 ml-2">
                <Header title={'Books'} />
            </div>
            <BooksBox>
                <BookGrid>
                    <BookItem data-aos="fade-down" data-aos-delay="0" style={{ backdropFilter: 'blur(0)' }}>
                        <BookImageBox>
                            <p>
                                {like ? <button onClick={() => setLike(false)}><FaRegHeart style={{ color: 'red' }} /></button> : <button onClick={() => setLike(true)}><FaHeart style={{ color: 'red' }} /></button>}
                            </p>
                            <img src={BookImage} alt="book_image" />
                        </BookImageBox>
                        <BookAbout>
                            <BookData>
                                <p><IoCalendarOutline /> 1992</p>
                            </BookData>
                            <BookTitle>
                                <h6>Book name</h6>
                            </BookTitle>
                            <BookLink>
                                <p>Batafsil <FaArrowRight /></p>
                            </BookLink>
                        </BookAbout>
                    </BookItem>
                    <BookItem data-aos="fade-down" data-aos-delay="100">
                        <BookImageBox>
                            <p>
                                {like ? <button onClick={() => setLike(false)}><FaRegHeart style={{ color: 'red' }} /></button> : <button onClick={() => setLike(true)}><FaHeart style={{ color: 'red' }} /></button>}
                            </p>
                            <img src={BookImage} alt="book_image" />
                        </BookImageBox>
                        <BookAbout>
                            <BookData>
                                <p><IoCalendarOutline /> 1992</p>
                            </BookData>
                            <BookTitle>
                                <h6>Book name</h6>
                            </BookTitle>
                            <BookLink>
                                <p>Batafsil <FaArrowRight /></p>
                            </BookLink>
                        </BookAbout>
                    </BookItem>
                    <BookItem data-aos="fade-down" data-aos-delay="200">
                        <BookImageBox>
                            <p>
                                {like ? <button onClick={() => setLike(false)}><FaRegHeart style={{ color: 'red' }} /></button> : <button onClick={() => setLike(true)}><FaHeart style={{ color: 'red' }} /></button>}
                            </p>
                            <img src={BookImage} alt="book_image" />
                        </BookImageBox>
                        <BookAbout>
                            <BookData>
                                <p><IoCalendarOutline /> 1992</p>
                            </BookData>
                            <BookTitle>
                                <h6>Book name</h6>
                            </BookTitle>
                            <BookLink>
                                <p>Batafsil <FaArrowRight /></p>
                            </BookLink>
                        </BookAbout>
                    </BookItem>
                    <BookItem data-aos="fade-down" data-aos-delay="300">
                        <BookImageBox>
                            <p>
                                {like ? <button onClick={() => setLike(false)}><FaRegHeart style={{ color: 'red' }} /></button> : <button onClick={() => setLike(true)}><FaHeart style={{ color: 'red' }} /></button>}
                            </p>
                            <img src={BookImage} alt="book_image" />
                        </BookImageBox>
                        <BookAbout>
                            <BookData>
                                <p><IoCalendarOutline /> 1992</p>
                            </BookData>
                            <BookTitle>
                                <h6>Book name</h6>
                            </BookTitle>
                            <BookLink>
                                <p>Batafsil <FaArrowRight /></p>
                            </BookLink>
                        </BookAbout>
                    </BookItem>
                    <BookItem data-aos="fade-down" data-aos-delay="400">
                        <BookImageBox>
                            <p>
                                {like ? <button onClick={() => setLike(false)}><FaRegHeart style={{ color: 'red' }} /></button> : <button onClick={() => setLike(true)}><FaHeart style={{ color: 'red' }} /></button>}
                            </p>
                            <img src={BookImage} alt="book_image" />
                        </BookImageBox>
                        <BookAbout>
                            <BookData>
                                <p><IoCalendarOutline /> 1992</p>
                            </BookData>
                            <BookTitle>
                                <h6>Book name</h6>
                            </BookTitle>
                            <BookLink>
                                <p>Batafsil <FaArrowRight /></p>
                            </BookLink>
                        </BookAbout>
                    </BookItem>
                    <BookItem data-aos="fade-down" data-aos-delay="500">
                        <BookImageBox>
                            <p>
                                {like ? <button onClick={() => setLike(false)}><FaRegHeart style={{ color: 'red' }} /></button> : <button onClick={() => setLike(true)}><FaHeart style={{ color: 'red' }} /></button>}
                            </p>
                            <img src={BookImage} alt="book_image" />
                        </BookImageBox>
                        <BookAbout>
                            <BookData>
                                <p><IoCalendarOutline /> 1992</p>
                            </BookData>
                            <BookTitle>
                                <h6>Book name</h6>
                            </BookTitle>
                            <BookLink>
                                <p>Batafsil <FaArrowRight /></p>
                            </BookLink>
                        </BookAbout>
                    </BookItem>
                    <BookItem data-aos="fade-down" data-aos-delay="600">
                        <BookImageBox>
                            <p>
                                {like ? <button onClick={() => setLike(false)}><FaRegHeart style={{ color: 'red' }} /></button> : <button onClick={() => setLike(true)}><FaHeart style={{ color: 'red' }} /></button>}
                            </p>
                            <img src={BookImage} alt="book_image" />
                        </BookImageBox>
                        <BookAbout>
                            <BookData>
                                <p><IoCalendarOutline /> 1992</p>
                            </BookData>
                            <BookTitle>
                                <h6>Book name</h6>
                            </BookTitle>
                            <BookLink>
                                <p>Batafsil <FaArrowRight /></p>
                            </BookLink>
                        </BookAbout>
                    </BookItem>
                </BookGrid>
            </BooksBox>
        </>
    )
}

const BooksBox = styled.div`
    width: 100%;
    padding-top: 10px;
    padding-bottom: 20px;
`

const BookItem = styled.div`
    width: 100%;
    box-shadow: rgba(149, 157, 165, 0.2) 0px 8px 24px;
    border-radius: 10px;
    position: relative;
    background-color: #fff;
    margin-top: 20px;
    z-index: 10;

    &::before {
        content: '';
        position: absolute;
        inset: 0;
        left: -5px;
        margin: auto;
        width: 110%;
        border-radius: 10px;
        transform: translateX(-5%);
        background: linear-gradient(-45deg, #e81cff 0%, #40c9ff 100% );
        opacity: 0;
        z-index: -10;
        pointer-events: none;
        transition: all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    }

    &::after {
        content: "";
        z-index: -1;
        position: absolute;
        inset: 0;
        transform: translate3d(0, 0, 0) scale(0.95);
        filter: blur(20px);
    }

    &:hover::after {
        filter: blur(30px);
    }

    &:hover::before {
        transform: rotate(-180deg) scaleX(0.95) scaleY(1.05) translateY(+1%) translateX(+3%);
        opacity: 1;
    }
`

const BookImageBox = styled.div`
    width: 100%;
    height: 300px;
    overflow: hidden;
    transition: all 0.1s;
    position: relative;

    img {
        width: 100%;
        transition: all 0.5s;
        border-radius: 10px;
    }

    p {
        position: absolute;
        z-index: 101;
        font-size: 32px;
        top: 0px;
        right: 10px;

        button {
            background-color: transparent;
            border: none;
        }
    }

    &:hover {
        border-radius: 10px;
        img {
            transform: scale(1.1);
            border-radius: 10px;
        }
    }
`

const BookAbout = styled.div`
    width: 100%;
    overflow: hidden;
`

const BookData = styled.div`
    width: 100%;
    height: 20px;
    padding-left: 8px;
    overflow: hidden;
`

const BookTitle = styled.div`
    width: 100%;
    height: 80px;
    padding-left: 8px;
    padding-top: 5px;
    overflow: hidden;
`

const BookLink = styled.div`
    width: 100%;
    height: 30px;
    line-height: 30px;
    padding-left: 8px;
    overflow: hidden;
`

export default OrderBooks;