import React, { useEffect, useState } from "react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import styled from "styled-components";
import Header from "../components/header";
import { Link } from "react-router-dom";
import axios from "axios";
import { IoCalendarOutline } from "react-icons/io5";
import Loader from "./loader";
import Pagination from '@mui/material/Pagination';
import { useTranslation } from "react-i18next";
import axiosInstance from "../api/axios";


const News = () => {
    const [news, setNews] = useState([]);
    const [loader, setLoader] = useState(false);
    const [pagSize, setPagSize] = useState(1);
    const [pag, setPag] = useState(0);
    const { t } = useTranslation();
    const [language, setLanguage] = useState(0);
    const [langs, setLangs] = useState(localStorage.getItem('lang'));


    useEffect(() => {
        if(langs === 'uzb') {
            setLanguage(0);
        }
        if(langs === 'rus') {
            setLanguage(2);
        }
        if(langs === 'en') {
            setLanguage(1);
        }
    }, [langs])



    useEffect(() => {
        axiosInstance.get(`/api/News?pageNumber=${pag}&pageSize=${10}`)
            .then(res => {
                setNews(res?.data?.result?.items)
                setPagSize(res?.data?.result)
                setLoader(true);
            })
            .catch(err => {
                console.log(err);
                setLoader(false);
            })
    }, [pag])

    function paginationFunc(e, p) {
        setPag(p - 1);
    }


    return (
        <div>
            <div>
                <Navbar />
            </div>
            <div className="container">
                <NewsBox>
                    <Header title={t('NEWS')} />
                    {loader ? 
                        <NewsItems>
                            {news && news.map((item) => {
                                return (
                                    <Link to={`/single-news/${item?.id}`} style={{color: '#000'}}>
                                        <NewsItem>
                                            <NewsItemImage>
                                                <img src={`${process.env.REACT_APP_BACKEND_URL}api/file/downloadimagefile/${item?.coverImage?.id}/middle`} alt="news_image" />
                                            </NewsItemImage>
                                            <NewsInformationBox>
                                                <p><IoCalendarOutline /> {new Date(item?.createdAt).toLocaleDateString()}</p>
                                                <h5>{JSON.parse(item?.title)[language]?.title}</h5>
                                                <Link to={`/single-news/${item?.id}`}>
                                                    {t('BAT')}
                                                </Link>
                                            </NewsInformationBox>
                                        </NewsItem>
                                    </Link>
                                )
                            })}
                        </NewsItems>
                        :
                        <Loader />
                    }
                    <PaginationBox>
                        <Pagination
                            onChange={paginationFunc}
                            count={pagSize?.totalPages}
                            variant="outlined"
                            shape="rounded"
                        />
                    </PaginationBox>
                </NewsBox>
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

    @media (max-width: 576px) {
        grid-template-columns: repeat(2, 1fr);
        padding: 10px;
    }
`

const NewsItem = styled.div`
    width: 100%;
    box-shadow: 1px 1px 4px 3px rgba(0, 0, 0, 0.1);
    border-radius: 10px;
    overflow: hidden;
    position: relative;
    min-height: 350px;
`

const NewsItemImage = styled.div`
    width: 100%;
    height: 150px;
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
        font-size: 14px;
    }

    a {
        position: absolute;
        bottom: 5px;
        text-decoration: none;
        color: #000;
        font-size: 12px;
    }
`

const PaginationBox = styled.div`
    margin-top: 20px;
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-bottom: 20px;
`


export default News;